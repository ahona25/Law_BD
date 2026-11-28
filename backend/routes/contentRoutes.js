import express from 'express';
import { db } from '../db/database.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import {
  AWARENESS_CATEGORIES,
  AWARENESS_DICTIONARY,
  AWARENESS_ARTICLES,
  AWARENESS_GUIDES
} from '../data/awarenessHubData.js';

const router = express.Router();

// Ensure rich Legal Awareness Hub collections are synchronized into database.json
function ensureAwarenessDataSeeded() {
  const currentDict = db.getCollection('dictionary');
  const needsDictUpgrade =
    currentDict.length < AWARENESS_DICTIONARY.length ||
    !currentDict.some((t) => t.simpleExplanation && t.example);

  if (needsDictUpgrade) {
    db.data.dictionary = AWARENESS_DICTIONARY.map((item) => ({
      ...item,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
  }

  const currentArticles = db.getCollection('articles');
  const needsArticlesUpgrade =
    currentArticles.length < AWARENESS_ARTICLES.length ||
    !currentArticles.some((a) => Array.isArray(a.sections) && a.sections.length > 0);

  if (needsArticlesUpgrade) {
    db.data.articles = AWARENESS_ARTICLES.map((item) => ({
      ...item,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
  }

  const currentGuides = db.getCollection('guides');
  const needsGuidesUpgrade =
    currentGuides.length < AWARENESS_GUIDES.length ||
    !currentGuides.some((g) => Array.isArray(g.steps) && g.steps.length > 0);

  if (needsGuidesUpgrade) {
    db.data.guides = AWARENESS_GUIDES.map((item) => ({
      ...item,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
  }

  if (needsDictUpgrade || needsArticlesUpgrade || needsGuidesUpgrade) {
    db.saveSync();
  }
}

ensureAwarenessDataSeeded();

// Helper for bilingual text matching
function matchesQuery(fields, query) {
  if (!query || !query.trim()) return true;
  const q = query.trim().toLowerCase();
  const raw = query.trim();
  return fields.some((val) => {
    if (!val) return false;
    if (Array.isArray(val)) {
      return val.some((item) => {
        if (typeof item === 'string') return item.toLowerCase().includes(q) || item.includes(raw);
        if (item && typeof item === 'object') {
          return Object.values(item).some(
            (v) => typeof v === 'string' && (v.toLowerCase().includes(q) || v.includes(raw))
          );
        }
        return false;
      });
    }
    const str = String(val);
    return str.toLowerCase().includes(q) || str.includes(raw);
  });
}

// GET /api/content/categories — All 10 awareness categories with live item counts
router.get('/categories', (req, res) => {
  const terms = db.find('dictionary');
  const articles = db.find('articles');
  const guides = db.find('guides');

  const categories = AWARENESS_CATEGORIES.map((cat) => {
    const termsCount = terms.filter((t) => t.category === cat.id).length;
    const articlesCount = articles.filter((a) => a.category === cat.id).length;
    const guidesCount = guides.filter((g) => g.category === cat.id).length;
    return {
      ...cat,
      termsCount,
      articlesCount,
      guidesCount,
      totalCount: termsCount + articlesCount + guidesCount
    };
  });

  res.json({
    success: true,
    totalTerms: terms.length,
    totalArticles: articles.length,
    totalGuides: guides.length,
    categories
  });
});

// GET /api/content/dictionary — Bilingual dictionary with search & category filter
router.get('/dictionary', optionalAuth, (req, res) => {
  const { q, category } = req.query;
  let terms = db.find('dictionary');

  if (category && category !== 'All' && category !== 'All Terms' && category !== 'All Categories') {
    terms = terms.filter((t) => t.category === category);
  }

  if (q && q.trim()) {
    terms = terms.filter((t) =>
      matchesQuery(
        [t.term, t.bangla, t.category, t.citation, t.definition, t.definitionBn, t.simpleExplanation, t.simpleExplanationBn, t.example, t.exampleBn],
        q
      )
    );
  }

  res.json({
    success: true,
    count: terms.length,
    terms
  });
});

// GET /api/content/dictionary/:id — Detailed single legal term
router.get('/dictionary/:id', optionalAuth, (req, res) => {
  const term = db.findById('dictionary', req.params.id);
  if (!term) {
    return res.status(404).json({ success: false, error: 'Legal term not found' });
  }

  const relatedArticles = db.find('articles', (a) => a.category === term.category).slice(0, 2);
  const relatedGuides = db.find('guides', (g) => g.category === term.category).slice(0, 2);

  res.json({
    success: true,
    term,
    relatedArticles,
    relatedGuides
  });
});

// GET /api/content/articles — Citizen Rights & Educational Articles
router.get('/articles', optionalAuth, (req, res) => {
  const { q, category } = req.query;
  let articles = db.find('articles');

  if (category && category !== 'All' && category !== 'All Categories') {
    articles = articles.filter((a) => a.category === category);
  }

  if (q && q.trim()) {
    articles = articles.filter((a) =>
      matchesQuery(
        [a.title, a.bangla_title, a.category, a.excerpt, a.excerptBn, a.summary, a.summaryBn, a.practicalExample, a.practicalExampleBn, a.sections],
        q
      )
    );
  }

  res.json({
    success: true,
    count: articles.length,
    articles
  });
});

// GET /api/content/articles/:id — Detailed single article
router.get('/articles/:id', optionalAuth, (req, res) => {
  const article = db.findById('articles', req.params.id);
  if (!article) {
    return res.status(404).json({ success: false, error: 'Article not found' });
  }

  const relatedGuides = db.find('guides', (g) => g.category === article.category).slice(0, 2);
  const relatedTerms = db.find('dictionary', (t) => t.category === article.category).slice(0, 3);

  res.json({
    success: true,
    article,
    relatedGuides,
    relatedTerms
  });
});

// GET /api/content/guides — Step-by-step practical legal guides
router.get('/guides', optionalAuth, (req, res) => {
  const { q, category } = req.query;
  let guides = db.find('guides');

  if (category && category !== 'All' && category !== 'All Categories') {
    guides = guides.filter((g) => g.category === category);
  }

  if (q && q.trim()) {
    guides = guides.filter((g) =>
      matchesQuery(
        [g.title, g.bangla_title, g.category, g.summary, g.summaryBn, g.whenToUse, g.whenToUseBn, g.practicalExample, g.practicalExampleBn, g.steps, g.requiredDocuments],
        q
      )
    );
  }

  res.json({
    success: true,
    count: guides.length,
    guides
  });
});

// GET /api/content/guides/:id — Detailed single legal guide
router.get('/guides/:id', optionalAuth, (req, res) => {
  const guide = db.findById('guides', req.params.id);
  if (!guide) {
    return res.status(404).json({ success: false, error: 'Legal guide not found' });
  }

  const relatedTerms = db.find('dictionary', (t) => t.category === guide.category).slice(0, 3);
  const relatedArticles = db.find('articles', (a) => a.category === guide.category).slice(0, 2);

  res.json({
    success: true,
    guide,
    relatedTerms,
    relatedArticles
  });
});

// GET /api/content/bookmarks — Get registered user's saved terms, articles, and guides
router.get('/bookmarks', authenticate, (req, res) => {
  const items = db.find('saved_items', (item) => String(item.user_id) === String(req.user.id));
  const savedTerms = items.filter((i) => i.item_type === 'term').map((i) => String(i.item_id));
  const savedArticles = items.filter((i) => i.item_type === 'article').map((i) => String(i.item_id));
  const savedGuides = items.filter((i) => i.item_type === 'guide').map((i) => String(i.item_id));

  res.json({
    success: true,
    savedTerms,
    savedArticles,
    savedGuides
  });
});

// POST /api/content/bookmarks/toggle — Toggle bookmark for term, article, or guide
router.post('/bookmarks/toggle', authenticate, (req, res) => {
  const { itemType, itemId } = req.body;
  if (!['term', 'article', 'guide'].includes(itemType) || !itemId) {
    return res.status(400).json({ success: false, error: 'Valid itemType (term|article|guide) and itemId are required' });
  }

  const existing = db.findOne(
    'saved_items',
    (item) =>
      String(item.user_id) === String(req.user.id) &&
      item.item_type === itemType &&
      String(item.item_id) === String(itemId)
  );

  if (existing) {
    db.delete('saved_items', existing.id);
    return res.json({ success: true, saved: false, itemType, itemId: String(itemId) });
  }

  db.insert('saved_items', {
    user_id: req.user.id,
    item_type: itemType,
    item_id: String(itemId)
  });

  return res.json({ success: true, saved: true, itemType, itemId: String(itemId) });
});

// Get emergency resources
router.get('/emergency', (req, res) => {
  const resources = db.find('emergency_resources');
  res.json({
    success: true,
    resources
  });
});

// Get legal templates / checklists
router.get('/checklists', (req, res) => {
  const checklists = db.find('checklists');
  res.json({
    success: true,
    checklists
  });
});

export default router;
