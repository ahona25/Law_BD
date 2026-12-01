import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return (
    typeof SUPABASE_URL === 'string' &&
    SUPABASE_URL.trim().length > 0 &&
    !SUPABASE_URL.includes('your-project') &&
    !SUPABASE_URL.includes('your-supabase') &&
    typeof SUPABASE_ANON_KEY === 'string' &&
    SUPABASE_ANON_KEY.trim().length > 0 &&
    !SUPABASE_ANON_KEY.includes('your-anon-key') &&
    !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
  );
};

export const supabase = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// Track if Supabase has denied table access (42501) so we skip redundant failing requests in the same session
let supabasePermissionBlocked = false;
export function isSupabaseUsable() {
  return Boolean(supabase && !supabasePermissionBlocked);
}
export function handleSupabaseError(err) {
  if (err && (err.code === '42501' || err.status === 401 || String(err.message || '').includes('permission denied'))) {
    supabasePermissionBlocked = true;
  }
  throw err;
}

// ============================================================================
// FIELD NORMALIZERS
// ============================================================================

export function normalizeLawyer(row) {
  if (!row) return null;
  return {
    ...row,
    id: row.id,
    user_id: row.user_id,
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
    modes: Array.isArray(row.modes) ? row.modes : ['Video Consultation', 'In-person Chamber', 'Phone Call', 'Chat'],
    availableSlots: Array.isArray(row.available_slots)
      ? row.available_slots
      : (Array.isArray(row.availableSlots) ? row.availableSlots : ['Today 4:00 PM', 'Tomorrow 11:30 AM']),
    bio: row.bio || '',
    successRate: row.success_rate || row.successRate || '',
    casesHandled: row.cases_handled || row.casesHandled || '',
    is_featured: !!(row.is_featured ?? row.isFeatured)
  };
}

export function normalizeUser(row) {
  if (!row) return null;
  const safe = { ...row };
  delete safe.password_hash;
  return safe;
}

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

// ============================================================================
// LAWYERS
// ============================================================================

export async function getSupabaseLawyers(params = {}) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');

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

  let query = supabase.from('lawyers').select('*');

  if (district && district !== 'All Districts' && district !== 'all' && district !== 'undefined') {
    query = query.ilike('district', `%${district.trim()}%`);
  } else if (division && division !== 'All Locations' && division !== 'all' && division !== 'undefined') {
    query = query.ilike('division', `%${division.trim()}%`);
  }

  if (court && court !== 'All Court Levels' && court !== 'all' && court !== 'undefined') {
    query = query.ilike('court_level', `%${court.trim()}%`);
  }

  if (verifiedOnly === 'true' || verifiedOnly === true) {
    query = query.eq('verified', true);
  }

  if (minFee) query = query.gte('fee_video', Number(minFee));
  if (maxFee) query = query.lte('fee_video', Number(maxFee));

  if (search && search.trim()) {
    const q = search.trim();
    query = query.or(`name.ilike.%${q}%,chamber_address.ilike.%${q}%,qualification.ilike.%${q}%,bar_council_no.ilike.%${q}%`);
  }

  if (sortBy === 'top-rated') query = query.order('rating', { ascending: false });
  else if (sortBy === 'most-experienced') query = query.order('experience_years', { ascending: false });
  else if (sortBy === 'lowest-fee') query = query.order('fee_video', { ascending: true });
  else if (sortBy === 'most-reviews') query = query.order('reviews_count', { ascending: false });
  else query = query.order('id', { ascending: true });

  const { data, error } = await query;
  if (error) handleSupabaseError(error);

  let results = (data || []).map(normalizeLawyer);

  if (specialty && specialty !== 'All Specialties' && specialty !== 'all') {
    const sLower = specialty.toLowerCase();
    results = results.filter(l => l.specialties?.some(s => s.toLowerCase().includes(sLower)));
  }

  return { success: true, count: results.length, lawyers: results };
}

export async function getSupabaseLawyerById(id) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');

  const { data, error } = await supabase.from('lawyers').select('*').eq('id', id).single();
  if (error) handleSupabaseError(error);
  if (!data) return null;

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*')
    .eq('lawyer_id', Number(id))
    .order('created_at', { ascending: false });

  return {
    success: true,
    lawyer: {
      ...normalizeLawyer(data),
      clientReviews: reviews || []
    }
  };
}

export async function compareSupabaseLawyers(lawyerIds = []) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const ids = lawyerIds.slice(0, 3).map(Number);
  const { data, error } = await supabase.from('lawyers').select('*').in('id', ids);
  if (error) handleSupabaseError(error);
  return { success: true, lawyers: (data || []).map(normalizeLawyer) };
}

export async function addSupabaseLawyerReview(lawyerId, user, { rating, comment }) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data: review, error } = await supabase
    .from('reviews')
    .upsert({
      lawyer_id: Number(lawyerId),
      client_id: user.id,
      client_name: user.name,
      rating: Number(rating),
      comment
    }, { onConflict: 'lawyer_id,client_id' })
    .select()
    .single();
  if (error) handleSupabaseError(error);

  const { data: allReviews } = await supabase.from('reviews').select('rating').eq('lawyer_id', Number(lawyerId));
  if (allReviews && allReviews.length > 0) {
    const avg = Number((allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length).toFixed(2));
    await supabase.from('lawyers').update({ rating: avg, reviews_count: allReviews.length }).eq('id', Number(lawyerId));
  }

  return { success: true, message: 'Review submitted successfully', review };
}

// ============================================================================
// USERS / AUTH
// ============================================================================

export async function findSupabaseUserByEmail(email) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', String(email).trim().toLowerCase())
    .maybeSingle();
  if (error) handleSupabaseError(error);
  return data;
}

export async function findSupabaseUserById(id) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('users').select('*').eq('id', Number(id)).maybeSingle();
  if (error) handleSupabaseError(error);
  return data;
}

export async function getSupabaseLawyerProfileByUserId(userId) {
  if (!isSupabaseUsable()) return null;
  const { data, error } = await supabase.from('lawyers').select('*').eq('user_id', Number(userId)).maybeSingle();
  if (error) return null;
  return normalizeLawyer(data);
}

export async function createSupabaseUser(userPayload) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('users')
    .insert({
      name: userPayload.name,
      email: userPayload.email.trim().toLowerCase(),
      password_hash: userPayload.password_hash || '',
      role: userPayload.role || 'client',
      phone: userPayload.phone || '',
      location: userPayload.location || 'Dhaka, Bangladesh',
      avatar: userPayload.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userPayload.name)}&background=064E3B&color=fff`,
      status: 'active',
      bar_council_no: userPayload.barCouncilNo || null
    })
    .select()
    .single();
  if (error) handleSupabaseError(error);

  if (data.role === 'lawyer') {
    const initials = data.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'BD';
    await supabase.from('lawyers').insert({
      user_id: data.id,
      name: data.name,
      initials,
      gender: 'other',
      qualification: 'LL.B (Hons)',
      bar_council_no: userPayload.barCouncilNo || `BC/PENDING-${Date.now().toString().slice(-5)}`,
      court_level: userPayload.courtLevel || 'District & Sessions Judge Court',
      association: userPayload.association || 'Dhaka Bar Association',
      specialties: ['Civil Law', 'Criminal Law'],
      experience_years: 1,
      location: data.location || 'Dhaka',
      division: 'Dhaka',
      district: data.location || 'Dhaka',
      chamber_address: 'Pending Chamber Verification',
      rating: 5.0,
      reviews_count: 0,
      fee_in_person: 1000,
      fee_video: 800,
      fee_phone: 500,
      fee_display: '৳800',
      response_time: '< 2 hours',
      verified: false,
      modes: ['Video Consultation', 'In-person Chamber', 'Phone Call'],
      available_slots: ['Tomorrow 11:00 AM', 'Tomorrow 4:00 PM'],
      bio: 'Enrolled Advocate pending Bar Council verification.',
      success_rate: 'New Practitioner',
      cases_handled: '0 Cases'
    });
  }

  return normalizeUser(data);
}

export async function updateSupabaseUserProfile(userId, updates) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('users')
    .update({
      ...(updates.name ? { name: updates.name } : {}),
      ...(updates.phone !== undefined ? { phone: updates.phone } : {}),
      ...(updates.location !== undefined ? { location: updates.location } : {}),
      updated_at: new Date().toISOString()
    })
    .eq('id', Number(userId))
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return normalizeUser(data);
}

// ============================================================================
// LAWS
// ============================================================================

export async function getSupabaseLaws() {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('laws').select('*').order('seq', { ascending: true });
  if (error) handleSupabaseError(error);
  return (data || []).map(normalizeLaw);
}

export async function getSupabaseLawById(id) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('laws').select('*').eq('id', id).maybeSingle();
  if (error) handleSupabaseError(error);
  return normalizeLaw(data);
}

export async function createSupabaseLaw(lawBody) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const id = lawBody.id || `law-${Date.now()}`;
  const { data, error } = await supabase
    .from('laws')
    .insert({
      id,
      seq: lawBody.seq || 99,
      title: lawBody.title,
      bangla_title: lawBody.bangla_title || lawBody.title,
      category: lawBody.category || 'civil',
      category_label: lawBody.category_label || lawBody.category || 'Civil',
      category_bangla: lawBody.category_bangla || 'আইন',
      act_no_year: lawBody.act_no_year || 'Bangladesh Code',
      tag: lawBody.tag || 'Enacted Statute',
      status: lawBody.status || 'active',
      acts: lawBody.acts || [lawBody.title],
      simple_summary: lawBody.simple_summary || '',
      simple_summary_bn: lawBody.simple_summary_bn || '',
      key_provisions: lawBody.key_provisions || [],
      penalties: lawBody.penalties || '',
      penalties_bn: lawBody.penalties_bn || '',
      specialist_match: lawBody.specialist_match || 'Civil Law',
      keywords: lawBody.keywords || []
    })
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return data;
}

export async function updateSupabaseLaw(id, body) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('laws')
    .update({ ...body, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return data;
}

// ============================================================================
// SAVED ITEMS (BOOKMARKS FOR LAWS & LAWYERS)
// ============================================================================

export async function getSupabaseSavedItems(userId) {
  if (!isSupabaseUsable() || !userId) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('saved_items').select('*').eq('user_id', Number(userId));
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function toggleSupabaseSavedItem(userId, itemType, itemId) {
  if (!isSupabaseUsable() || !userId) throw new Error('Supabase unavailable');
  const itemKey = String(itemId);
  const { data: existing, error: selErr } = await supabase
    .from('saved_items')
    .select('id')
    .eq('user_id', Number(userId))
    .eq('item_type', itemType)
    .eq('item_id', itemKey)
    .maybeSingle();
  if (selErr) handleSupabaseError(selErr);

  if (existing) {
    const { error: delErr } = await supabase.from('saved_items').delete().eq('id', existing.id);
    if (delErr) handleSupabaseError(delErr);
    return { success: true, saved: false };
  } else {
    const { error: insErr } = await supabase
      .from('saved_items')
      .insert({ user_id: Number(userId), item_type: itemType, item_id: itemKey });
    if (insErr) handleSupabaseError(insErr);
    return { success: true, saved: true };
  }
}

// ============================================================================
// AI CHAT HISTORY
// ============================================================================

export async function saveSupabaseAiChatMessage({ userId = null, sessionId, role, message, language = 'en', metadata = {} }) {
  if (!isSupabaseUsable()) return null;
  try {
    const { data, error } = await supabase
      .from('ai_chat_history')
      .insert({
        user_id: userId ? Number(userId) : null,
        session_id: String(sessionId || 'default-session'),
        role,
        message,
        language,
        metadata
      })
      .select()
      .single();
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

export async function getSupabaseAiChatHistory({ userId = null, sessionId = null, limit = 50 } = {}) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  let query = supabase.from('ai_chat_history').select('*').order('created_at', { ascending: true }).limit(limit);
  if (userId) query = query.eq('user_id', Number(userId));
  else if (sessionId) query = query.eq('session_id', String(sessionId));
  const { data, error } = await query;
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function clearSupabaseAiChatHistory({ userId = null, sessionId = null } = {}) {
  if (!isSupabaseUsable()) return false;
  let query = supabase.from('ai_chat_history').delete();
  if (userId) query = query.eq('user_id', Number(userId));
  else if (sessionId) query = query.eq('session_id', String(sessionId));
  else return false;
  const { error } = await query;
  return !error;
}

// ============================================================================
// APPOINTMENTS & MESSAGES
// ============================================================================

export async function createSupabaseAppointment(payload) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('appointments').insert(payload).select().single();
  if (error) handleSupabaseError(error);
  return data;
}

export async function getSupabaseAppointments(user) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  let query = supabase.from('appointments').select('*').order('created_at', { ascending: false });
  if (user.role === 'client') {
    query = query.eq('client_id', Number(user.id));
  } else if (user.role === 'lawyer') {
    const prof = await getSupabaseLawyerProfileByUserId(user.id);
    if (prof) query = query.eq('lawyer_id', Number(prof.id));
    else query = query.eq('lawyer_name', user.name);
  }
  const { data, error } = await query;
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function updateSupabaseAppointmentStatus(id, status) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('appointments')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return data;
}

export async function getSupabaseMessages(appointmentId) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('appointment_id', appointmentId)
    .order('created_at', { ascending: true });
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function sendSupabaseMessage(msg) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('messages').insert(msg).select().single();
  if (error) handleSupabaseError(error);
  return data;
}

// ============================================================================
// CASES & CASE NOTIFICATIONS
// ============================================================================

export async function getSupabaseCases(user) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  let query = supabase.from('cases').select('*').order('created_at', { ascending: false });
  if (user.role === 'client') {
    query = query.eq('client_id', Number(user.id));
  } else if (user.role === 'lawyer') {
    const prof = await getSupabaseLawyerProfileByUserId(user.id);
    if (prof) query = query.eq('lawyer_id', Number(prof.id));
  }
  const { data, error } = await query;
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function createSupabaseCase(casePayload) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('cases').insert(casePayload).select().single();
  if (error) handleSupabaseError(error);
  return data;
}

export async function updateSupabaseCase(id, updates) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('cases')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', Number(id))
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return data;
}

export async function getSupabaseCaseNotifications(user) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  let query = supabase.from('case_notifications').select('*').order('created_at', { ascending: false });
  if (user.role === 'client') {
    query = query.eq('client_id', Number(user.id));
  } else if (user.role === 'lawyer') {
    const prof = await getSupabaseLawyerProfileByUserId(user.id);
    if (prof) query = query.eq('lawyer_id', Number(prof.id));
  }
  const { data, error } = await query;
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function createSupabaseCaseNotification(notif) {
  if (!isSupabaseUsable()) return null;
  const { data } = await supabase.from('case_notifications').insert(notif).select().single();
  return data;
}

export async function updateSupabaseNotificationReadBy(notifId, readBy) {
  if (!isSupabaseUsable()) return null;
  const { data } = await supabase
    .from('case_notifications')
    .update({ read_by: readBy, updated_at: new Date().toISOString() })
    .eq('id', Number(notifId))
    .select()
    .single();
  return data;
}

// ============================================================================
// CONTENT TABLES (DICTIONARY, CHECKLISTS, EMERGENCY, ARTICLES)
// ============================================================================

export async function getSupabaseContentTable(tableName) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from(tableName).select('*').order('id', { ascending: true });
  if (error) handleSupabaseError(error);
  return data || [];
}

// ============================================================================
// ADMIN HELPERS
// ============================================================================

export async function getSupabaseAdminUsers() {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase.from('users').select('*').order('id', { ascending: true });
  if (error) handleSupabaseError(error);
  return (data || []).map(normalizeUser);
}

export async function updateSupabaseAdminUserStatus(id, status) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('users')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', Number(id))
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return normalizeUser(data);
}

export async function verifySupabaseLawyer(id, approved) {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('lawyers')
    .update({ verified: approved, updated_at: new Date().toISOString() })
    .eq('id', Number(id))
    .select()
    .single();
  if (error) handleSupabaseError(error);
  return normalizeLawyer(data);
}

export async function getSupabaseAuditLogs() {
  if (!isSupabaseUsable()) throw new Error('Supabase unavailable');
  const { data, error } = await supabase
    .from('audit_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);
  if (error) handleSupabaseError(error);
  return data || [];
}

export async function logSupabaseAudit(entry) {
  if (!isSupabaseUsable()) return;
  try {
    await supabase.from('audit_logs').insert(entry);
  } catch {
    // non-fatal
  }
}
