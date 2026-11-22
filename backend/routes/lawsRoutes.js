import express from 'express';
import { db } from '../db/database.js';
import { authenticate, requireRole, optionalAuth } from '../middleware/auth.js';
import { ALL_30_LEGAL_CATEGORIES } from '../config/legalCategories.js';

const router = express.Router();

router.get('/categories', (req, res) => {
  const laws = db.find('laws');
  const categoryCounts = {};
  laws.forEach(law => {
    const cat = law.category || 'other';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const categories = ALL_30_LEGAL_CATEGORIES.map(cat => ({
    ...cat,
    count: categoryCounts[cat.id] || (laws.filter(l => l.category?.toLowerCase() === cat.id.toLowerCase() || l.category_label?.toLowerCase() === cat.name.toLowerCase()).length) || 1
  }));

  res.json({
    success: true,
    totalCount: categories.length,
    categories
  });
});

router.get('/', (req, res) => {
  const { q, category, status, year, subcategory } = req.query;
  let laws = db.find('laws');

  // ── Category filter: match by id OR any alias in the id/label ──
  if (category && category !== 'all' && category !== 'All Legal Areas') {
    const catQ = category.toLowerCase();
    // Build alias map so e.g. "medical-healthcare" matches laws with category "medical"
    const catAliases = catQ.split(/[-_\s]+/);
    laws = laws.filter(l => {
      const id = (l.category || '').toLowerCase();
      const label = (l.category_label || '').toLowerCase();
      const catBn = (l.category_bangla || '').toLowerCase();
      // exact id match, or label contains any alias token, or id contains any alias token
      const exactId = id === catQ;
      const aliasMatch = catAliases.some(a => id.includes(a) || label.includes(a) || catBn.includes(a));
      return exactId || aliasMatch;
    });
  }

  // ── Subcategory filter: match against sub-arrays + all text fields ──
  if (subcategory && subcategory.trim()) {
    const subQ = subcategory.trim().toLowerCase();
    laws = laws.filter(l => {
      return (
        l.title?.toLowerCase().includes(subQ) ||
        l.bangla_title?.toLowerCase().includes(subQ) ||
        l.simple_summary?.toLowerCase().includes(subQ) ||
        l.simple_summary_bn?.toLowerCase().includes(subQ) ||
        l.key_provisions?.some(p => p.toLowerCase().includes(subQ)) ||
        l.acts?.some(a => a.toLowerCase().includes(subQ)) ||
        l.subcategories?.some(s => s.toLowerCase().includes(subQ)) ||
        l.bangla_subcategories?.some(s => s.toLowerCase().includes(subQ)) ||
        l.keywords?.some(k => k.toLowerCase().includes(subQ))
      );
    });
  }

  // ── Status filter ──
  if (status && status !== 'all') {
    laws = laws.filter(l => {
      const lawStatus = (l.status || 'active').toLowerCase();
      const filterStatus = status.toLowerCase();
      // "current" or "enacted" → match "active" or "current" or "enacted"
      if (filterStatus === 'current') return ['active', 'current', 'enacted'].includes(lawStatus);
      return lawStatus === filterStatus;
    });
  }

  // ── Year filter ──
  if (year) {
    laws = laws.filter(l =>
      (l.act_no_year && l.act_no_year.includes(year)) ||
      (l.enactment_date && l.enactment_date.includes(year))
    );
  }

  // ── Full-text search across ALL meaningful fields ──
  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    laws = laws.filter(l => {
      return (
        l.title?.toLowerCase().includes(query) ||
        l.bangla_title?.toLowerCase().includes(query) ||
        l.category?.toLowerCase().includes(query) ||
        l.category_label?.toLowerCase().includes(query) ||
        l.category_bangla?.toLowerCase().includes(query) ||
        l.simple_summary?.toLowerCase().includes(query) ||
        l.simple_summary_bn?.toLowerCase().includes(query) ||
        l.tag?.toLowerCase().includes(query) ||
        l.act_no_year?.toLowerCase().includes(query) ||
        l.acts?.some(a => a.toLowerCase().includes(query)) ||
        l.key_provisions?.some(p => p.toLowerCase().includes(query)) ||
        l.subcategories?.some(s => s.toLowerCase().includes(query)) ||
        l.bangla_subcategories?.some(s => s.toLowerCase().includes(query)) ||
        l.keywords?.some(k => k.toLowerCase().includes(query)) ||
        l.penalties?.toLowerCase().includes(query) ||
        l.specialist_match?.toLowerCase().includes(query)
      );
    });
  }

  res.json({
    success: true,
    count: laws.length,
    laws
  });
});

router.get('/:id', optionalAuth, (req, res) => {
  const { id } = req.params;
  const law = db.findById('laws', id);
  if (!law) {
    return res.status(404).json({ success: false, error: 'Law not found' });
  }

  let isSaved = false;
  if (req.user) {
    const saved = db.findOne('saved_items', {
      user_id: req.user.id,
      item_type: 'law',
      item_id: id
    });
    isSaved = !!saved;
  }

  res.json({
    success: true,
    law,
    isSaved
  });
});

router.post('/:id/bookmark', authenticate, (req, res) => {
  const { id } = req.params;
  const existing = db.findOne('saved_items', {
    user_id: req.user.id,
    item_type: 'law',
    item_id: id
  });

  if (existing) {
    db.delete('saved_items', existing.id);
    return res.json({ success: true, saved: false, message: 'Removed from bookmarks' });
  } else {
    db.insert('saved_items', {
      user_id: req.user.id,
      item_type: 'law',
      item_id: id
    });
    return res.json({ success: true, saved: true, message: 'Added to bookmarks' });
  }
});

router.post('/', authenticate, requireRole('admin'), (req, res) => {
  try {
    const {
      title,
      bangla_title,
      category,
      category_label,
      act_no_year,
      tag,
      acts = [],
      simple_summary,
      simple_summary_bn,
      key_provisions = [],
      procedure_steps = [],
      penalties,
      penalties_bn,
      required_documents = [],
      immediate_actions = [],
      specialist_match,
      status = 'current',
      official_source_url,
      official_gazette_ref
    } = req.body;

    if (!title || !category || !simple_summary) {
      return res.status(400).json({ success: false, error: 'Title, category, and summary are required' });
    }

    const id = 'law-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newLaw = db.insert('laws', {
      id,
      title,
      bangla_title: bangla_title || title,
      category,
      category_label: category_label || category,
      act_no_year: act_no_year || 'Act of Parliament',
      tag: tag || title,
      acts: Array.isArray(acts) ? acts : [acts],
      simple_summary,
      simple_summary_bn: simple_summary_bn || simple_summary,
      key_provisions: Array.isArray(key_provisions) ? key_provisions : [],
      procedure_steps: Array.isArray(procedure_steps) ? procedure_steps : [],
      penalties: penalties || 'Statutory penalties as prescribed by the respective Act.',
      penalties_bn: penalties_bn || penalties,
      required_documents: Array.isArray(required_documents) ? required_documents : [],
      immediate_actions: Array.isArray(immediate_actions) ? immediate_actions : [],
      specialist_match: specialist_match || 'General Law',
      status,
      enactment_date: new Date().toISOString().split('T')[0],
      last_amended: new Date().toISOString().split('T')[0],
      official_source_url: official_source_url || 'http://bdlaws.minlaw.gov.bd/',
      official_gazette_ref: official_gazette_ref || 'Official Gazette'
    });

    db.logAudit(req.user.id, 'LAW_CREATED', 'LAWS', newLaw.id, `Created law: ${newLaw.title}`);
    res.status(201).json({ success: true, message: 'Law created successfully', law: newLaw });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to create law' });
  }
});

router.put('/:id', authenticate, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const existing = db.findById('laws', id);
  if (!existing) {
    return res.status(404).json({ success: false, error: 'Law not found' });
  }

  const updated = db.update('laws', id, req.body);
  db.logAudit(req.user.id, 'LAW_UPDATED', 'LAWS', id, `Updated law: ${existing.title}`);
  res.json({ success: true, message: 'Law updated successfully', law: updated });
});

router.patch('/:id/repeal', authenticate, requireRole('admin'), (req, res) => {
  const { id } = req.params;
  const updated = db.update('laws', id, { status: 'repealed' });
  db.logAudit(req.user.id, 'LAW_REPEALED', 'LAWS', id, 'Marked as repealed');
  res.json({ success: true, message: 'Law marked as repealed', law: updated });
});

export default router;
