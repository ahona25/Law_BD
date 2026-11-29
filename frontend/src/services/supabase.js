import { createClient } from '@supabase/supabase-js';
import { ALL_30_LEGAL_CATEGORIES } from '../data/categoriesData';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return (
    typeof SUPABASE_URL === 'string' &&
    SUPABASE_URL.trim().length > 0 &&
    !SUPABASE_URL.includes('your-supabase') &&
    !SUPABASE_URL.includes('your-project') &&
    typeof SUPABASE_ANON_KEY === 'string' &&
    SUPABASE_ANON_KEY.trim().length > 0 &&
    !SUPABASE_ANON_KEY.includes('your-anon-key')
  );
};

// Create client if configured, otherwise fallback to null
export const supabase = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

/**
 * Normalizes Supabase lawyer row (snake_case) to frontend camelCase expectations
 */
export function normalizeLawyer(row) {
  if (!row) return null;
  return {
    ...row,
    id: row.id,
    name: row.name,
    initials: row.initials || 'BD',
    gender: row.gender || 'male',
    qualification: row.qualification || '',
    barCouncilNo: row.bar_council_no || row.barCouncilNo || '',
    courtLevel: row.court_level || row.courtLevel || '',
    association: row.association || '',
    specialties: Array.isArray(row.specialties) ? row.specialties : [],
    experienceYears: row.experience_years ?? row.experienceYears ?? 0,
    location: row.location || row.district || '',
    division: row.division || '',
    district: row.district || '',
    chamberAddress: row.chamber_address || row.chamberAddress || '',
    rating: Number(row.rating || 5.0),
    reviewsCount: Number(row.reviews_count ?? row.reviewsCount ?? 0),
    feeInPerson: Number(row.fee_in_person ?? row.feeInPerson ?? 0),
    feeVideo: Number(row.fee_video ?? row.feeVideo ?? 0),
    feePhone: Number(row.fee_phone ?? row.feePhone ?? 0),
    feeDisplay: row.fee_display || row.feeDisplay || '৳1,500',
    responseTime: row.response_time || row.responseTime || '< 1 hour',
    languages: Array.isArray(row.languages) ? row.languages : ['Bangla', 'English'],
    verified: row.verified !== false,
    modes: Array.isArray(row.modes)
      ? row.modes
      : ['Video Consultation', 'In-person Chamber', 'Phone Call', 'Chat'],
    availableSlots: Array.isArray(row.available_slots)
      ? row.available_slots
      : Array.isArray(row.availableSlots)
        ? row.availableSlots
        : ['Today 4:00 PM', 'Tomorrow 11:30 AM'],
    bio: row.bio || '',
    successRate: row.success_rate || row.successRate || '',
    casesHandled: row.cases_handled || row.casesHandled || '',
    is_featured: !!(row.is_featured ?? row.isFeatured)
  };
}

/**
 * Normalizes Supabase law row so JSONB/TEXT fields match frontend expectations
 */
export function normalizeLaw(row) {
  if (!row) return null;
  const toText = (val) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) return val.join('; ');
    return String(val);
  };
  const toArray = (val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    if (typeof val === 'string') return [val];
    return [];
  };
  const specialistRaw = row.specialist_match;
  const specialistMatch = Array.isArray(specialistRaw)
    ? specialistRaw[0] || ''
    : (specialistRaw || '');

  return {
    ...row,
    id: row.id,
    seq: row.seq ?? 0,
    title: row.title || '',
    bangla_title: row.bangla_title || row.title || '',
    category: row.category || '',
    category_label: row.category_label || row.category || '',
    category_bangla: row.category_bangla || row.category_label || '',
    act_no_year: row.act_no_year || '',
    tag: row.tag || '',
    status: row.status || 'active',
    acts: toArray(row.acts),
    subcategories: toArray(row.subcategories),
    bangla_subcategories: toArray(row.bangla_subcategories),
    simple_summary: row.simple_summary || '',
    simple_summary_bn: row.simple_summary_bn || row.simple_summary || '',
    key_provisions: toArray(row.key_provisions),
    penalties: toText(row.penalties),
    penalties_bn: toText(row.penalties_bn || row.penalties),
    procedure_steps: toArray(row.procedure_steps),
    required_documents: toArray(row.required_documents),
    immediate_actions: toArray(row.immediate_actions),
    specialist_match: specialistMatch,
    keywords: toArray(row.keywords)
  };
}

/**
 * Fetch lawyers directly from Supabase with search, filter, and sorting
 */
export async function getSupabaseLawyers(params = {}) {
  if (!supabase) {
    throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }

  const {
    specialty,
    division,
    district,
    court,
    search,
    sortBy = 'top-rated',
    minFee,
    maxFee,
    verifiedOnly
  } = params;

  let query = supabase.from('lawyers').select('*').limit(1000);

  if (verifiedOnly === 'true' || verifiedOnly === true) {
    query = query.eq('verified', true);
  }

  if (minFee) {
    query = query.gte('fee_video', Number(minFee));
  }

  if (maxFee) {
    query = query.lte('fee_video', Number(maxFee));
  }

  // Sorting
  if (sortBy === 'top-rated') {
    query = query.order('rating', { ascending: false });
  } else if (sortBy === 'most-experienced') {
    query = query.order('experience_years', { ascending: false });
  } else if (sortBy === 'lowest-fee') {
    query = query.order('fee_video', { ascending: true });
  } else if (sortBy === 'most-reviews') {
    query = query.order('reviews_count', { ascending: false });
  } else {
    query = query.order('id', { ascending: true });
  }

  const { data, error } = await query;
  if (error) throw error;

  let results = (data || []).map(normalizeLawyer);

  // Apply rich filters client-side so district/division/court/specialty/search mirror backend exactly
  if (specialty && specialty !== 'All Specialties' && specialty !== 'all') {
    const sLower = specialty.trim().toLowerCase();
    results = results.filter(
      (l) => l.specialties && l.specialties.some((s) => s.toLowerCase().includes(sLower))
    );
  }

  if (district && district !== 'All Districts' && district !== 'all' && district !== 'undefined') {
    const dLower = district.trim().toLowerCase();
    const districtMatches = results.filter(
      (l) =>
        (l.district && l.district.toLowerCase().includes(dLower)) ||
        (l.chamberAddress && l.chamberAddress.toLowerCase().includes(dLower)) ||
        (l.courtLevel && l.courtLevel.toLowerCase().includes(dLower)) ||
        (l.location && l.location.toLowerCase().includes(dLower))
    );
    if (districtMatches.length > 0) {
      results = districtMatches;
    } else if (division && division !== 'All Locations' && division !== 'all' && division !== 'undefined') {
      const divLower = division.trim().toLowerCase();
      const divMatches = results.filter(
        (l) =>
          (l.division && l.division.toLowerCase().includes(divLower)) ||
          (l.chamberAddress && l.chamberAddress.toLowerCase().includes(divLower)) ||
          (l.location && l.location.toLowerCase().includes(divLower))
      );
      if (divMatches.length > 0) results = divMatches;
    }
  } else if (division && division !== 'All Locations' && division !== 'all' && division !== 'undefined') {
    const divLower = division.trim().toLowerCase();
    const divMatches = results.filter(
      (l) =>
        (l.division && l.division.toLowerCase().includes(divLower)) ||
        (l.chamberAddress && l.chamberAddress.toLowerCase().includes(divLower)) ||
        (l.location && l.location.toLowerCase().includes(divLower)) ||
        (l.district && l.district.toLowerCase().includes(divLower))
    );
    if (divMatches.length > 0) results = divMatches;
  }

  if (court && court !== 'All Court Levels' && court !== 'all' && court !== 'undefined') {
    const cLower = court.trim().toLowerCase();
    const courtMatches = results.filter(
      (l) =>
        (l.courtLevel && l.courtLevel.toLowerCase().includes(cLower)) ||
        (l.chamberAddress && l.chamberAddress.toLowerCase().includes(cLower))
    );
    if (courtMatches.length > 0) results = courtMatches;
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(
      (l) =>
        (l.name && l.name.toLowerCase().includes(q)) ||
        (l.qualification && l.qualification.toLowerCase().includes(q)) ||
        (l.bio && l.bio.toLowerCase().includes(q)) ||
        (l.chamberAddress && l.chamberAddress.toLowerCase().includes(q)) ||
        (l.barCouncilNo && l.barCouncilNo.toLowerCase().includes(q)) ||
        (l.district && l.district.toLowerCase().includes(q)) ||
        (l.specialties && l.specialties.some((s) => s.toLowerCase().includes(q)))
    );
  }

  return {
    success: true,
    count: results.length,
    lawyers: results
  };
}

/**
 * Fetch a single lawyer by ID directly from Supabase (with client reviews)
 */
export async function getSupabaseLawyerById(id) {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('lawyers')
    .select('*')
    .eq('id', Number(id))
    .single();

  if (error) throw error;
  if (!data) return null;

  let clientReviews = [];
  try {
    const { data: revData } = await supabase
      .from('reviews')
      .select('*')
      .eq('lawyer_id', Number(id))
      .order('created_at', { ascending: false });
    if (Array.isArray(revData)) clientReviews = revData;
  } catch {
    // Reviews table optional
  }

  return {
    success: true,
    lawyer: {
      ...normalizeLawyer(data),
      clientReviews
    }
  };
}

/**
 * Compare up to 3 lawyers directly from Supabase
 */
export async function compareSupabaseLawyers(lawyerIds = []) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const ids = lawyerIds.slice(0, 3).map((x) => Number(x)).filter((x) => !Number.isNaN(x));
  if (ids.length === 0) return { success: true, lawyers: [] };

  const { data, error } = await supabase.from('lawyers').select('*').in('id', ids);
  if (error) throw error;

  return {
    success: true,
    lawyers: (data || []).map(normalizeLawyer)
  };
}

/**
 * Fetch laws from Supabase with category, subcategory, status, year, and full-text search
 */
export async function getSupabaseLaws(params = {}) {
  if (!supabase) throw new Error('Supabase is not configured.');

  const { q, category, status, year, subcategory } = params;
  const { data, error } = await supabase
    .from('laws')
    .select('*')
    .order('seq', { ascending: true });

  if (error) throw error;

  let laws = (data || []).map(normalizeLaw);

  if (category && category !== 'all' && category !== 'All Legal Areas') {
    const catQ = category.toLowerCase();
    const catAliases = catQ.split(/[-_\s]+/);
    laws = laws.filter((l) => {
      const id = (l.category || '').toLowerCase();
      const label = (l.category_label || '').toLowerCase();
      const catBn = (l.category_bangla || '').toLowerCase();
      return (
        id === catQ ||
        catAliases.some((a) => id.includes(a) || label.includes(a) || catBn.includes(a))
      );
    });
  }

  if (subcategory && subcategory.trim()) {
    const subQ = subcategory.trim().toLowerCase();
    laws = laws.filter(
      (l) =>
        l.title.toLowerCase().includes(subQ) ||
        l.bangla_title.toLowerCase().includes(subQ) ||
        l.simple_summary.toLowerCase().includes(subQ) ||
        l.simple_summary_bn.toLowerCase().includes(subQ) ||
        l.key_provisions.some((p) => String(p).toLowerCase().includes(subQ)) ||
        l.acts.some((a) => String(a).toLowerCase().includes(subQ)) ||
        l.subcategories.some((s) => String(s).toLowerCase().includes(subQ)) ||
        l.bangla_subcategories.some((s) => String(s).toLowerCase().includes(subQ)) ||
        l.keywords.some((k) => String(k).toLowerCase().includes(subQ))
    );
  }

  if (status && status !== 'all') {
    const filterStatus = status.toLowerCase();
    laws = laws.filter((l) => {
      const lawStatus = (l.status || 'active').toLowerCase();
      if (filterStatus === 'current') return ['active', 'current', 'enacted'].includes(lawStatus);
      return lawStatus === filterStatus;
    });
  }

  if (year) {
    laws = laws.filter(
      (l) =>
        (l.act_no_year && l.act_no_year.includes(year)) ||
        (l.enactment_date && l.enactment_date.includes(year))
    );
  }

  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    laws = laws.filter(
      (l) =>
        l.title.toLowerCase().includes(query) ||
        l.bangla_title.toLowerCase().includes(query) ||
        l.category.toLowerCase().includes(query) ||
        l.category_label.toLowerCase().includes(query) ||
        l.category_bangla.toLowerCase().includes(query) ||
        l.simple_summary.toLowerCase().includes(query) ||
        l.simple_summary_bn.toLowerCase().includes(query) ||
        l.tag.toLowerCase().includes(query) ||
        l.act_no_year.toLowerCase().includes(query) ||
        l.acts.some((a) => String(a).toLowerCase().includes(query)) ||
        l.key_provisions.some((p) => String(p).toLowerCase().includes(query)) ||
        l.subcategories.some((s) => String(s).toLowerCase().includes(query)) ||
        l.bangla_subcategories.some((s) => String(s).toLowerCase().includes(query)) ||
        l.keywords.some((k) => String(k).toLowerCase().includes(query)) ||
        l.penalties.toLowerCase().includes(query) ||
        l.specialist_match.toLowerCase().includes(query)
    );
  }

  return {
    success: true,
    count: laws.length,
    laws
  };
}

/**
 * Fetch single law detail by ID from Supabase
 */
export async function getSupabaseLawById(id) {
  if (!supabase) throw new Error('Supabase is not configured.');

  const { data, error } = await supabase.from('laws').select('*').eq('id', id).single();
  if (error) throw error;
  if (!data) return null;

  return {
    success: true,
    law: normalizeLaw(data)
  };
}

/**
 * Compute law categories with live counts from Supabase
 */
export async function getSupabaseLawCategories() {
  const { laws } = await getSupabaseLaws();
  const categoryCounts = {};
  laws.forEach((law) => {
    const cat = law.category || 'other';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const categories = ALL_30_LEGAL_CATEGORIES.map((cat) => ({
    ...cat,
    count:
      categoryCounts[cat.id] ||
      laws.filter(
        (l) =>
          l.category.toLowerCase() === cat.id.toLowerCase() ||
          l.category_label.toLowerCase() === cat.name.toLowerCase()
      ).length ||
      1
  }));

  return {
    success: true,
    totalCount: categories.length,
    categories
  };
}

/**
 * Autocomplete law suggestions from Supabase
 */
export async function suggestSupabaseLaws(q = '') {
  const query = q.trim().toLowerCase();
  if (query.length < 2) return { success: true, suggestions: [] };

  const { laws } = await getSupabaseLaws();
  const suggestions = [];
  const seen = new Set();

  const push = (item) => {
    const key = `${item.type}::${item.value}`;
    if (!seen.has(key)) {
      seen.add(key);
      suggestions.push(item);
    }
  };

  laws.forEach((law) => {
    if (law.title.toLowerCase().includes(query)) {
      push({
        type: 'law',
        label: law.title,
        sublabel: law.category_label || law.category,
        value: law.title,
        lawId: law.id,
        icon: 'scale'
      });
    }
    if (law.bangla_title.toLowerCase().includes(query)) {
      push({
        type: 'law',
        label: law.bangla_title,
        sublabel: law.category_bangla || law.category_label,
        value: law.bangla_title,
        lawId: law.id,
        icon: 'scale'
      });
    }
    if (law.category_label.toLowerCase().includes(query)) {
      push({
        type: 'category',
        label: law.category_label,
        sublabel: `Browse all ${law.category_label} laws`,
        value: law.category_label,
        categoryId: law.category,
        icon: 'folder'
      });
    }
    law.subcategories.forEach((sub) => {
      if (sub.toLowerCase().includes(query)) {
        push({
          type: 'subcategory',
          label: sub,
          sublabel: `Incident in ${law.category_label || law.category}`,
          value: sub,
          categoryId: law.category,
          icon: 'tag'
        });
      }
    });
    law.keywords.forEach((kw) => {
      if (kw.toLowerCase().includes(query)) {
        push({
          type: 'keyword',
          label: kw,
          sublabel: `Related: ${law.category_label || law.category}`,
          value: kw,
          lawId: law.id,
          icon: 'search'
        });
      }
    });
  });

  const ORDER = { law: 0, category: 1, subcategory: 2, keyword: 3, act: 4, snippet: 5 };
  suggestions.sort((a, b) => (ORDER[a.type] ?? 9) - (ORDER[b.type] ?? 9));
  return { success: true, suggestions: suggestions.slice(0, 10) };
}

/**
 * Fetch dictionary terms from Supabase
 */
export async function getSupabaseDictionary(params = {}) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { q, category } = params;

  const { data, error } = await supabase
    .from('dictionary')
    .select('*')
    .order('id', { ascending: true });
  if (error) throw error;

  let terms = data || [];
  if (category && category !== 'All Terms') {
    terms = terms.filter((t) => t.category === category);
  }
  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    terms = terms.filter(
      (t) =>
        (t.term && t.term.toLowerCase().includes(query)) ||
        (t.bangla && t.bangla.includes(query)) ||
        (t.definition && t.definition.toLowerCase().includes(query))
    );
  }

  return { success: true, count: terms.length, terms };
}

/**
 * Fetch emergency helplines from Supabase
 */
export async function getSupabaseEmergencyResources() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('emergency_resources')
    .select('*')
    .order('id', { ascending: true });
  if (error) throw error;
  return { success: true, resources: data || [] };
}

/**
 * Fetch legal checklists / templates from Supabase
 */
export async function getSupabaseChecklists() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('checklists')
    .select('*')
    .order('id', { ascending: true });
  if (error) throw error;
  return { success: true, checklists: data || [] };
}

/**
 * Fetch legal awareness articles from Supabase
 */
export async function getSupabaseArticles() {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data, error } = await supabase
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('id', { ascending: true });
  if (error) throw error;

  const articles = (data || []).map((a) => ({
    ...a,
    readTime: a.read_time || a.readTime || '5 min read',
    date: a.date || 'Nov 2026',
    excerpt: a.excerpt || (a.content ? a.content.slice(0, 180) + '...' : ''),
    fullText: a.full_text || a.fullText || a.content || ''
  }));

  return { success: true, count: articles.length, articles };
}
