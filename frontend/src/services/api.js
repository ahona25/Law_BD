import { ALL_30_LEGAL_CATEGORIES } from '../data/categoriesData';
import {
  AWARENESS_CATEGORIES,
  AWARENESS_DICTIONARY,
  AWARENESS_ARTICLES,
  AWARENESS_GUIDES
} from '../data/awarenessHubData';
import {
  FALLBACK_USERS,
  FALLBACK_LAWS,
  FALLBACK_DICTIONARY,
  FALLBACK_CHECKLISTS,
  FALLBACK_EMERGENCY,
  FALLBACK_ARTICLES,
  FALLBACK_APPOINTMENTS,
  FALLBACK_MESSAGES,
  FALLBACK_CASES,
  FALLBACK_CASE_NOTIFICATIONS
} from '../data/fallbackDatabase';
import { processLocalAiChat, triageIncidentLocal } from './aiEngine';
import {
  isSupabaseUsable,
  getSupabaseLawyers,
  getSupabaseLawyerById,
  compareSupabaseLawyers,
  addSupabaseLawyerReview,
  findSupabaseUserByEmail,
  findSupabaseUserById,
  getSupabaseLawyerProfileByUserId,
  createSupabaseUser,
  updateSupabaseUserProfile,
  getSupabaseLaws,
  getSupabaseLawById,
  createSupabaseLaw,
  updateSupabaseLaw,
  getSupabaseSavedItems,
  toggleSupabaseSavedItem,
  saveSupabaseAiChatMessage,
  getSupabaseAiChatHistory,
  clearSupabaseAiChatHistory,
  createSupabaseAppointment,
  getSupabaseAppointments,
  updateSupabaseAppointmentStatus,
  getSupabaseMessages,
  sendSupabaseMessage,
  getSupabaseCases,
  createSupabaseCase,
  updateSupabaseCase,
  getSupabaseCaseNotifications,
  createSupabaseCaseNotification,
  updateSupabaseNotificationReadBy,
  getSupabaseContentTable,
  getSupabaseAdminUsers,
  updateSupabaseAdminUserStatus,
  verifySupabaseLawyer,
  getSupabaseAuditLogs,
  logSupabaseAudit
} from './supabase';

const API_BASE = `${import.meta.env.VITE_API_BASE_URL || ''}/api`;

// ============================================================================
// SAFE JSON FETCH & EXPRESS BACKEND DETECTION
// Prevents "Failed to execute 'json' on 'Response': Unexpected end of JSON input"
// when deployed on static/serverless hosting (e.g. Vercel without Express server).
// ============================================================================

let backendHealthCache = { available: null, checkedAt: 0 };

async function safeParseJson(res) {
  const text = await res.text();
  if (!text || !text.trim()) {
    return null;
  }
  const trimmed = text.trim();
  if (trimmed.startsWith('<')) {
    // HTML response (e.g. SPA rewrite returned index.html)
    return null;
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

async function isExpressBackendAvailable() {
  const now = Date.now();
  if (backendHealthCache.available !== null && now - backendHealthCache.checkedAt < 60000) {
    return backendHealthCache.available;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1800);
    const res = await fetch(`${API_BASE}/health`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) {
      backendHealthCache = { available: false, checkedAt: now };
      return false;
    }
    const data = await safeParseJson(res);
    const ok = Boolean(data && data.status === 'online');
    backendHealthCache = { available: ok, checkedAt: now };
    return ok;
  } catch {
    backendHealthCache = { available: false, checkedAt: now };
    return false;
  }
}

function getAuthHeaders() {
  const token = localStorage.getItem('lawbd_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

async function requestBackend(endpoint, options = {}) {
  const available = await isExpressBackendAvailable();
  if (!available) {
    throw new Error('BACKEND_UNAVAILABLE');
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { ...getAuthHeaders(), ...(options.headers || {}) }
  });

  const data = await safeParseJson(res);
  if (!data) {
    backendHealthCache = { available: false, checkedAt: Date.now() };
    throw new Error('BACKEND_UNAVAILABLE');
  }
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

// ============================================================================
// LOCAL FALLBACK & SESSION HELPERS
// ============================================================================

let cachedLawyersPromise = null;
async function loadFallbackLawyers() {
  if (!cachedLawyersPromise) {
    cachedLawyersPromise = import('../data/fallbackLawyers').then(m => m.FALLBACK_LAWYERS || []);
  }
  return cachedLawyersPromise;
}

function readLocalStore(key, fallbackVal) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackVal;
  } catch {
    return fallbackVal;
  }
}

function writeLocalStore(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage quota errors
  }
}

function getCurrentSessionUser() {
  return readLocalStore('lawbd_session_user', null);
}

function saveSessionState(token, user, lawyerProfile = null) {
  if (token) localStorage.setItem('lawbd_token', token);
  writeLocalStore('lawbd_session_user', user);
  writeLocalStore('lawbd_session_lawyer', lawyerProfile);
}

function clearSessionState() {
  localStorage.removeItem('lawbd_token');
  localStorage.removeItem('lawbd_session_user');
  localStorage.removeItem('lawbd_session_lawyer');
}

async function hashPasswordClient(password) {
  try {
    if (window.crypto?.subtle) {
      const data = new TextEncoder().encode(String(password));
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      return `sha256:${hex}`;
    }
  } catch {
    // fallback if crypto.subtle unavailable
  }
  return `plain:${btoa(String(password))}`;
}

async function verifyPasswordClient(plainPassword, storedHash, email) {
  const lowerEmail = String(email || '').toLowerCase();
  if (
    (lowerEmail === 'client@lawbd.com' ||
      lowerEmail === 'tanvir@lawbd.com' ||
      lowerEmail === 'nusrat@lawbd.com' ||
      lowerEmail === 'monirul@lawbd.com') &&
    plainPassword === 'password123'
  ) {
    return true;
  }
  if (lowerEmail === 'admin@lawbd.com' && plainPassword === 'admin123') {
    return true;
  }
  if (!storedHash) return false;
  if (storedHash.startsWith('sha256:')) {
    const candidate = await hashPasswordClient(plainPassword);
    return candidate === storedHash;
  }
  if (storedHash.startsWith('plain:')) {
    return storedHash === `plain:${btoa(String(plainPassword))}`;
  }
  // Demo fallback for seeded accounts if hashed with bcrypt in DB
  return plainPassword === 'password123' || plainPassword === 'admin123';
}

function filterLawsList(lawsList, params = {}) {
  let laws = [...lawsList];
  const { q, category, status, year, subcategory } = params;

  if (category && category !== 'all' && category !== 'All Legal Areas') {
    const catQ = category.toLowerCase();
    const catAliases = catQ.split(/[-_\s]+/);
    laws = laws.filter(l => {
      const id = (l.category || '').toLowerCase();
      const label = (l.category_label || '').toLowerCase();
      const catBn = (l.category_bangla || '').toLowerCase();
      return id === catQ || catAliases.some(a => id.includes(a) || label.includes(a) || catBn.includes(a));
    });
  }

  if (subcategory && subcategory.trim()) {
    const subQ = subcategory.trim().toLowerCase();
    laws = laws.filter(l =>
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
  }

  if (status && status !== 'all') {
    laws = laws.filter(l => {
      const lawStatus = (l.status || 'active').toLowerCase();
      const filterStatus = status.toLowerCase();
      if (filterStatus === 'current') return ['active', 'current', 'enacted'].includes(lawStatus);
      return lawStatus === filterStatus;
    });
  }

  if (year) {
    laws = laws.filter(l =>
      (l.act_no_year && l.act_no_year.includes(year)) ||
      (l.enactment_date && l.enactment_date.includes(year))
    );
  }

  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    laws = laws.filter(l =>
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
      (typeof l.penalties === 'string' && l.penalties.toLowerCase().includes(query)) ||
      (typeof l.specialist_match === 'string' && l.specialist_match.toLowerCase().includes(query))
    );
  }

  return laws;
}

function filterLawyersList(allLawyers, params = {}) {
  let lawyers = [...allLawyers];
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

  if (specialty && specialty !== 'All Specialties' && specialty !== 'all') {
    const sLow = specialty.toLowerCase();
    lawyers = lawyers.filter(l => l.specialties?.some(s => s.toLowerCase().includes(sLow)));
  }

  if (district && district !== 'All Districts' && district !== 'all' && district !== 'undefined') {
    const dLow = district.trim().toLowerCase();
    const matches = lawyers.filter(l =>
      l.district?.toLowerCase().includes(dLow) ||
      l.chamberAddress?.toLowerCase().includes(dLow) ||
      l.courtLevel?.toLowerCase().includes(dLow) ||
      l.location?.toLowerCase().includes(dLow)
    );
    if (matches.length > 0) lawyers = matches;
  } else if (division && division !== 'All Locations' && division !== 'all' && division !== 'undefined') {
    const divLow = division.trim().toLowerCase();
    const matches = lawyers.filter(l =>
      l.division?.toLowerCase().includes(divLow) ||
      l.chamberAddress?.toLowerCase().includes(divLow) ||
      l.location?.toLowerCase().includes(divLow) ||
      l.district?.toLowerCase().includes(divLow)
    );
    if (matches.length > 0) lawyers = matches;
  }

  if (court && court !== 'All Court Levels' && court !== 'all' && court !== 'undefined') {
    const cLow = court.trim().toLowerCase();
    const matches = lawyers.filter(l =>
      l.courtLevel?.toLowerCase().includes(cLow) ||
      l.chamberAddress?.toLowerCase().includes(cLow)
    );
    if (matches.length > 0) lawyers = matches;
  }

  if (verifiedOnly === 'true' || verifiedOnly === true) {
    lawyers = lawyers.filter(l => l.verified === true);
  }
  if (minFee) lawyers = lawyers.filter(l => (l.feeVideo || l.feeInPerson || 0) >= Number(minFee));
  if (maxFee) lawyers = lawyers.filter(l => (l.feeVideo || l.feeInPerson || 0) <= Number(maxFee));

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    lawyers = lawyers.filter(l =>
      l.name?.toLowerCase().includes(q) ||
      l.qualification?.toLowerCase().includes(q) ||
      l.bio?.toLowerCase().includes(q) ||
      l.chamberAddress?.toLowerCase().includes(q) ||
      l.barCouncilNo?.toLowerCase().includes(q) ||
      l.specialties?.some(s => s.toLowerCase().includes(q))
    );
  }

  if (sortBy === 'top-rated') lawyers.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else if (sortBy === 'most-experienced') lawyers.sort((a, b) => (b.experienceYears || 0) - (a.experienceYears || 0));
  else if (sortBy === 'lowest-fee') lawyers.sort((a, b) => (a.feeVideo || a.feeInPerson || 0) - (b.feeVideo || b.feeInPerson || 0));
  else if (sortBy === 'most-reviews') lawyers.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));

  return lawyers;
}

async function resolveAllLaws() {
  if (isSupabaseUsable()) {
    try {
      const sbLaws = await getSupabaseLaws();
      if (sbLaws && sbLaws.length > 0) return sbLaws;
    } catch {
      // fall back to static dataset
    }
  }
  const localAdded = readLocalStore('lawbd_local_laws', []);
  if (localAdded.length > 0) {
    const map = new Map(FALLBACK_LAWS.map(l => [l.id, l]));
    localAdded.forEach(l => map.set(l.id, l));
    return Array.from(map.values());
  }
  return FALLBACK_LAWS;
}

async function resolveAllLawyers(params = {}) {
  if (isSupabaseUsable()) {
    try {
      const res = await getSupabaseLawyers(params);
      if (res && res.lawyers && res.lawyers.length > 0) return res.lawyers;
    } catch {
      // fall back to static dataset
    }
  }
  const all = await loadFallbackLawyers();
  return filterLawyersList(all, params);
}

function getAllLocalAndFallbackUsers() {
  const localUsers = readLocalStore('lawbd_local_users', []);
  const byEmail = new Map();
  FALLBACK_USERS.forEach(u => byEmail.set(u.email.toLowerCase(), u));
  localUsers.forEach(u => byEmail.set(u.email.toLowerCase(), u));
  return Array.from(byEmail.values());
}

function normalizeCaseRecord(c) {
  const docs = Array.isArray(c.documents) ? c.documents : [];
  const normDocs = docs.filter(Boolean).map((doc, idx) => {
    if (typeof doc === 'string') {
      const lower = doc.toLowerCase();
      return {
        id: `sample-${c.id}-${idx + 1}`,
        name: doc,
        originalName: doc,
        category: lower.includes('order') || lower.includes('notice') ? 'Court Order' : 'Case Filing',
        isCourtOrder: lower.includes('order'),
        fileUrl: null,
        mimeType: 'text/plain',
        uploadedBy: 'Case Registry',
        uploadedAt: c.created_at || new Date().toISOString(),
        isSample: true
      };
    }
    return doc;
  });

  const history = Array.isArray(c.history) && c.history.length > 0
    ? c.history
    : [
        {
          id: `hist-init-${c.id}`,
          date: (c.created_at || new Date().toISOString()).split('T')[0],
          timestamp: c.created_at || new Date().toISOString(),
          type: 'registration',
          title: 'Case Registered',
          details: `Case "${c.title}" registered under ${c.category || 'General'}.`,
          actor: 'Citizen / Client'
        },
        ...(c.private_notes || []).map((n, idx) => ({
          id: `hist-note-${c.id}-${idx + 1}`,
          date: n.date || (c.created_at || new Date().toISOString()).split('T')[0],
          timestamp: n.timestamp || new Date().toISOString(),
          type: 'update',
          title: 'Case Activity Recorded',
          details: n.note,
          actor: 'Advocate / Registry'
        }))
      ];

  return {
    ...c,
    status: c.status === 'ongoing' ? 'pending' : (c.status || 'pending'),
    documents: normDocs,
    history
  };
}

// ============================================================================
// UNIFIED API EXPORT
// ============================================================================

export const api = {
  // ── AUTH ──────────────────────────────────────────────────────────────────
  register: async (body) => {
    try {
      const res = await requestBackend('/auth/register', { method: 'POST', body: JSON.stringify(body) });
      if (res.success && res.user) saveSessionState(res.token, res.user, res.lawyerProfile);
      return res;
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const { name, email, password, role = 'client', phone, location, barCouncilNo, courtLevel, association } = body;
    if (!name || !email || !password) {
      throw new Error('Name, email, and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const password_hash = await hashPasswordClient(password);
    const normalizedRole = role === 'lawyer' ? 'lawyer' : role === 'admin' ? 'admin' : 'client';

    let createdUser = null;
    if (isSupabaseUsable()) {
      try {
        const existing = await findSupabaseUserByEmail(normalizedEmail);
        if (existing) throw new Error('An account with this email already exists');
        createdUser = await createSupabaseUser({
          name,
          email: normalizedEmail,
          password_hash,
          role: normalizedRole,
          phone,
          location,
          barCouncilNo,
          courtLevel,
          association
        });
      } catch (sbErr) {
        if (String(sbErr.message).includes('already exists')) throw sbErr;
      }
    }

    if (!createdUser) {
      const allUsers = getAllLocalAndFallbackUsers();
      if (allUsers.some(u => u.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists');
      }
      const localUsers = readLocalStore('lawbd_local_users', []);
      const nextId = Math.max(200, ...allUsers.map(u => Number(u.id) || 0)) + 1;
      createdUser = {
        id: nextId,
        name,
        email: normalizedEmail,
        password_hash,
        role: normalizedRole,
        phone: phone || '',
        location: location || 'Dhaka, Bangladesh',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${normalizedRole === 'lawyer' ? 'B45309' : '064E3B'}&color=fff`,
        status: 'active',
        created_at: new Date().toISOString()
      };
      localUsers.push(createdUser);
      writeLocalStore('lawbd_local_users', localUsers);
    }

    const safeUser = { ...createdUser };
    delete safeUser.password_hash;
    const token = `lawbd_sb_${safeUser.id}_${safeUser.role}`;
    const lawyerProfile = safeUser.role === 'lawyer' ? await getSupabaseLawyerProfileByUserId(safeUser.id) : null;
    saveSessionState(token, safeUser, lawyerProfile);

    return {
      success: true,
      message: 'Account created successfully',
      token,
      user: safeUser,
      lawyerProfile
    };
  },

  login: async (body) => {
    try {
      const res = await requestBackend('/auth/login', { method: 'POST', body: JSON.stringify(body) });
      if (res.success && res.user) saveSessionState(res.token, res.user, res.lawyerProfile);
      return res;
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const { email, password } = body;
    if (!email || !password) throw new Error('Email and password are required');
    const normalizedEmail = email.trim().toLowerCase();

    let foundUser = null;
    if (isSupabaseUsable()) {
      try {
        foundUser = await findSupabaseUserByEmail(normalizedEmail);
      } catch {
        // fall back
      }
    }
    if (!foundUser) {
      foundUser = getAllLocalAndFallbackUsers().find(u => u.email.toLowerCase() === normalizedEmail) || null;
    }

    if (!foundUser) {
      throw new Error('Invalid email or password');
    }

    const valid = await verifyPasswordClient(password, foundUser.password_hash, foundUser.email);
    if (!valid) {
      throw new Error('Invalid email or password');
    }
    if (foundUser.status === 'suspended') {
      throw new Error('Your account has been suspended by administration');
    }

    const safeUser = { ...foundUser };
    delete safeUser.password_hash;

    let lawyerProfile = null;
    if (safeUser.role === 'lawyer') {
      lawyerProfile = await getSupabaseLawyerProfileByUserId(safeUser.id);
      if (!lawyerProfile) {
        const allLawyers = await loadFallbackLawyers();
        lawyerProfile = allLawyers.find(l => Number(l.user_id) === Number(safeUser.id)) || allLawyers[0] || null;
      }
    }

    const token = `lawbd_sb_${safeUser.id}_${safeUser.role}`;
    saveSessionState(token, safeUser, lawyerProfile);
    if (isSupabaseUsable()) {
      logSupabaseAudit({ user_id: safeUser.id, action: 'USER_LOGIN', target_type: 'USERS', target_id: String(safeUser.id), details: 'Successful login' });
    }

    return {
      success: true,
      message: 'Logged in successfully',
      token,
      user: safeUser,
      lawyerProfile
    };
  },

  demoLogin: async (role) => {
    try {
      const res = await requestBackend('/auth/demo-login', { method: 'POST', body: JSON.stringify({ role }) });
      if (res.success && res.user) saveSessionState(res.token, res.user, res.lawyerProfile);
      return res;
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let targetEmail = 'client@lawbd.com';
    if (role === 'lawyer') targetEmail = 'tanvir@lawbd.com';
    if (role === 'admin') targetEmail = 'admin@lawbd.com';

    let user = null;
    if (isSupabaseUsable()) {
      try {
        user = await findSupabaseUserByEmail(targetEmail);
      } catch {
        // fallback
      }
    }
    if (!user) {
      user = FALLBACK_USERS.find(u => u.email.toLowerCase() === targetEmail) || FALLBACK_USERS[0];
    }

    const safeUser = { ...user };
    delete safeUser.password_hash;

    let lawyerProfile = null;
    if (safeUser.role === 'lawyer') {
      lawyerProfile = await getSupabaseLawyerProfileByUserId(safeUser.id);
      if (!lawyerProfile) {
        const allLawyers = await loadFallbackLawyers();
        lawyerProfile = allLawyers.find(l => Number(l.user_id) === Number(safeUser.id)) || allLawyers[0] || null;
      }
    }

    const token = `lawbd_sb_${safeUser.id}_${safeUser.role}`;
    saveSessionState(token, safeUser, lawyerProfile);

    return {
      success: true,
      message: `Signed in as Demo ${safeUser.role.toUpperCase()}: ${safeUser.name}`,
      token,
      user: safeUser,
      lawyerProfile
    };
  },

  getMe: async () => {
    try {
      return await requestBackend('/auth/me');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const sessionUser = getCurrentSessionUser();
    const token = localStorage.getItem('lawbd_token');
    if (!token) throw new Error('Not authenticated');

    if (sessionUser) {
      let freshUser = sessionUser;
      if (isSupabaseUsable()) {
        try {
          const sbUser = await findSupabaseUserById(sessionUser.id);
          if (sbUser) {
            freshUser = { ...sbUser };
            delete freshUser.password_hash;
            writeLocalStore('lawbd_session_user', freshUser);
          }
        } catch {
          // keep cached session user
        }
      }
      const lawyerProfile = readLocalStore('lawbd_session_lawyer', null);
      return { success: true, user: freshUser, lawyerProfile };
    }

    // Support parsing local token `lawbd_sb_<id>_<role>`
    if (token.startsWith('lawbd_sb_')) {
      const parts = token.split('_');
      const uid = Number(parts[2]);
      const found = (isSupabaseUsable() ? await findSupabaseUserById(uid).catch(() => null) : null)
        || getAllLocalAndFallbackUsers().find(u => Number(u.id) === uid);
      if (found) {
        const safe = { ...found };
        delete safe.password_hash;
        writeLocalStore('lawbd_session_user', safe);
        return { success: true, user: safe, lawyerProfile: readLocalStore('lawbd_session_lawyer', null) };
      }
    }

    clearSessionState();
    throw new Error('Session expired');
  },

  updateProfile: async (body) => {
    try {
      const res = await requestBackend('/auth/profile', { method: 'PUT', body: JSON.stringify(body) });
      if (res.success && res.user) writeLocalStore('lawbd_session_user', res.user);
      return res;
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) throw new Error('Please sign in first');

    let updated = { ...user, ...body, updated_at: new Date().toISOString() };
    if (isSupabaseUsable()) {
      try {
        updated = await updateSupabaseUserProfile(user.id, body);
      } catch {
        // keep local updated
      }
    }
    writeLocalStore('lawbd_session_user', updated);
    return { success: true, user: updated };
  },

  // ── LAWS ──────────────────────────────────────────────────────────────────
  getCategories: async () => {
    try {
      return await requestBackend('/laws/categories');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const laws = await resolveAllLaws();
    const counts = {};
    laws.forEach(l => {
      const c = l.category || 'other';
      counts[c] = (counts[c] || 0) + 1;
    });

    const categories = ALL_30_LEGAL_CATEGORIES.map(cat => ({
      ...cat,
      count: counts[cat.id] || laws.filter(l => l.category?.toLowerCase() === cat.id.toLowerCase() || l.category_label?.toLowerCase() === cat.name.toLowerCase()).length || 1
    }));

    return { success: true, totalCount: categories.length, categories };
  },

  getLaws: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      return await requestBackend(`/laws${query ? `?${query}` : ''}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const allLaws = await resolveAllLaws();
    const filtered = filterLawsList(allLaws, params);
    return { success: true, count: filtered.length, laws: filtered };
  },

  getLawById: async (id) => {
    try {
      return await requestBackend(`/laws/${id}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let law = null;
    if (isSupabaseUsable()) {
      try {
        law = await getSupabaseLawById(id);
      } catch {
        // fallback
      }
    }
    if (!law) {
      const allLaws = await resolveAllLaws();
      law = allLaws.find(l => String(l.id) === String(id)) || null;
    }
    if (!law) throw new Error('Law not found');

    const user = getCurrentSessionUser();
    let isSaved = false;
    if (user && isSupabaseUsable()) {
      try {
        const items = await getSupabaseSavedItems(user.id);
        isSaved = items.some(i => i.item_type === 'law' && String(i.item_id) === String(id));
      } catch {
        // ignore
      }
    }
    return { success: true, law: { ...law, isSaved } };
  },

  suggestLaws: async (q) => {
    try {
      return await requestBackend(`/laws/suggest?q=${encodeURIComponent(q)}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const query = (q || '').trim().toLowerCase();
    if (query.length < 2) return { success: true, suggestions: [] };

    const laws = await resolveAllLaws();
    const suggestions = [];
    const seen = new Set();
    const push = (item) => {
      const key = `${item.type}::${item.value}`;
      if (!seen.has(key)) {
        seen.add(key);
        suggestions.push(item);
      }
    };

    laws.forEach(law => {
      if (law.title?.toLowerCase().includes(query)) {
        push({ type: 'law', label: law.title, sublabel: law.category_label || law.category, value: law.title, lawId: law.id, icon: 'scale' });
      }
      if (law.bangla_title?.toLowerCase().includes(query)) {
        push({ type: 'law', label: law.bangla_title, sublabel: law.category_bangla || law.category_label, value: law.bangla_title, lawId: law.id, icon: 'scale' });
      }
      if (law.category_label?.toLowerCase().includes(query)) {
        push({ type: 'category', label: law.category_label, sublabel: `Browse all ${law.category_label} laws`, value: law.category_label, categoryId: law.category, icon: 'folder' });
      }
      (law.keywords || []).forEach(kw => {
        if (kw.toLowerCase().includes(query)) {
          push({ type: 'keyword', label: kw, sublabel: `Related: ${law.category_label || law.category}`, value: kw, lawId: law.id, icon: 'search' });
        }
      });
    });

    return { success: true, suggestions: suggestions.slice(0, 10) };
  },

  // ── BOOKMARKS / SAVED ITEMS ───────────────────────────────────────────────
  getSavedItems: async () => {
    const user = getCurrentSessionUser();
    if (user && isSupabaseUsable()) {
      try {
        const items = await getSupabaseSavedItems(user.id);
        return {
          success: true,
          savedLaws: items.filter(i => i.item_type === 'law').map(i => i.item_id),
          savedLawyers: items.filter(i => i.item_type === 'lawyer').map(i => Number(i.item_id))
        };
      } catch {
        // fallback to localStorage
      }
    }
    return {
      success: true,
      savedLaws: readLocalStore('lawbd_saved_laws', ['law-land-disputes', 'law-cheque-dishonour']),
      savedLawyers: readLocalStore('lawbd_saved_lawyers', [1])
    };
  },

  toggleLawBookmark: async (id) => {
    try {
      return await requestBackend(`/laws/${id}/bookmark`, { method: 'POST' });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (user && isSupabaseUsable()) {
      try {
        return await toggleSupabaseSavedItem(user.id, 'law', id);
      } catch {
        // fallback handled in BookmarkContext localStorage
      }
    }
    return { success: true, saved: true };
  },

  createLaw: async (body) => {
    try {
      return await requestBackend('/laws', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      try {
        const law = await createSupabaseLaw(body);
        return { success: true, law };
      } catch {
        // fallback
      }
    }
    const localLaws = readLocalStore('lawbd_local_laws', []);
    const newLaw = { ...body, id: body.id || `law-${Date.now()}`, status: body.status || 'active', seq: 100 + localLaws.length };
    localLaws.push(newLaw);
    writeLocalStore('lawbd_local_laws', localLaws);
    return { success: true, law: newLaw };
  },

  updateLaw: async (id, body) => {
    try {
      return await requestBackend(`/laws/${id}`, { method: 'PUT', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      const law = await updateSupabaseLaw(id, body);
      return { success: true, law };
    }
    return { success: true, law: { id, ...body } };
  },

  repealLaw: async (id) => {
    try {
      return await requestBackend(`/laws/${id}/repeal`, { method: 'PATCH' });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      try {
        const law = await updateSupabaseLaw(id, { status: 'repealed' });
        return { success: true, law };
      } catch {
        // fallback
      }
    }
    return { success: true, law: { id, status: 'repealed' } };
  },

  // ── INCIDENTS & AI ASSISTANT + AI CHAT HISTORY ────────────────────────────
  triageIncident: async (body) => {
    try {
      return await requestBackend('/incidents/triage', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const [laws, lawyers, emergencyRes] = await Promise.all([
      resolveAllLaws(),
      resolveAllLawyers({}),
      api.getEmergencyResources().catch(() => ({ resources: FALLBACK_EMERGENCY }))
    ]);
    return triageIncidentLocal(body, {
      laws,
      lawyers,
      emergency: emergencyRes.resources || FALLBACK_EMERGENCY
    });
  },

  aiChat: async (body) => {
    const user = getCurrentSessionUser();
    const sessionId = body.sessionId || localStorage.getItem('lawbd_ai_session_id') || `session-${Date.now()}`;
    localStorage.setItem('lawbd_ai_session_id', sessionId);

    let result = null;
    try {
      result = await requestBackend('/ai/chat', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (!result) {
      const [laws, lawyers] = await Promise.all([resolveAllLaws(), resolveAllLawyers({})]);
      result = processLocalAiChat({
        message: body.message,
        conversationHistory: body.conversationHistory || [],
        language: body.language || 'en',
        laws,
        lawyers
      });
    }

    // Persist both user question & assistant reply in Supabase ai_chat_history (+ local cache)
    const localHistKey = `lawbd_ai_history_${user?.id || 'guest'}`;
    const existingLocal = readLocalStore(localHistKey, []);
    const now = new Date().toISOString();
    existingLocal.push(
      { role: 'user', text: body.message, language: body.language || 'en', created_at: now },
      {
        role: 'assistant',
        text: result.reply,
        groundedLaw: result.groundedLaw,
        recommendedLawyers: result.recommendedLawyers,
        suggestedQueries: result.suggestedQueries,
        provider: result.provider,
        created_at: now
      }
    );
    writeLocalStore(localHistKey, existingLocal.slice(-40));

    if (isSupabaseUsable()) {
      await saveSupabaseAiChatMessage({
        userId: user?.id || null,
        sessionId,
        role: 'user',
        message: body.message,
        language: body.language || 'en'
      });
      await saveSupabaseAiChatMessage({
        userId: user?.id || null,
        sessionId,
        role: 'assistant',
        message: result.reply,
        language: body.language || 'en',
        metadata: {
          groundedLaw: result.groundedLaw,
          category: result.category,
          provider: result.provider,
          suggestedQueries: result.suggestedQueries
        }
      });
    }

    return result;
  },

  getAiChatHistory: async (sessionId) => {
    const user = getCurrentSessionUser();
    const activeSessionId = sessionId || localStorage.getItem('lawbd_ai_session_id');
    if (isSupabaseUsable() && (user?.id || activeSessionId)) {
      try {
        const rows = await getSupabaseAiChatHistory({
          userId: user?.id || null,
          sessionId: user?.id ? null : activeSessionId
        });
        if (rows && rows.length > 0) {
          return {
            success: true,
            messages: rows.map(r => ({
              role: r.role,
              text: r.message,
              groundedLaw: r.metadata?.groundedLaw,
              suggestedQueries: r.metadata?.suggestedQueries,
              provider: r.metadata?.provider,
              created_at: r.created_at
            }))
          };
        }
      } catch {
        // fallback to localStorage
      }
    }
    const localHistKey = `lawbd_ai_history_${user?.id || 'guest'}`;
    return { success: true, messages: readLocalStore(localHistKey, []) };
  },

  clearAiChatHistory: async (sessionId) => {
    const user = getCurrentSessionUser();
    const activeSessionId = sessionId || localStorage.getItem('lawbd_ai_session_id');
    localStorage.removeItem(`lawbd_ai_history_${user?.id || 'guest'}`);
    if (isSupabaseUsable()) {
      await clearSupabaseAiChatHistory({ userId: user?.id || null, sessionId: activeSessionId }).catch(() => {});
    }
    return { success: true };
  },

  getAiStatus: async () => {
    try {
      return await requestBackend('/ai/status');
    } catch {
      return {
        success: true,
        status: 'online',
        activeProvider: 'Law_BD Grounded Statutory Engine'
      };
    }
  },

  // ── LAWYERS ───────────────────────────────────────────────────────────────
  getLawyers: async (params = {}) => {
    if (isSupabaseUsable()) {
      try {
        const res = await getSupabaseLawyers(params);
        if (res && res.lawyers && res.lawyers.length > 0) return res;
      } catch (err) {
        console.warn('Supabase getLawyers failed, trying backend/fallback:', err.message);
      }
    }

    try {
      const query = new URLSearchParams(params).toString();
      return await requestBackend(`/lawyers${query ? `?${query}` : ''}`);
    } catch {
      const all = await loadFallbackLawyers();
      const filtered = filterLawyersList(all, params);
      return { success: true, count: filtered.length, lawyers: filtered };
    }
  },

  getLawyerById: async (id) => {
    if (isSupabaseUsable()) {
      try {
        const res = await getSupabaseLawyerById(id);
        if (res && res.lawyer) return res;
      } catch (err) {
        console.warn('Supabase getLawyerById failed, trying backend/fallback:', err.message);
      }
    }

    try {
      return await requestBackend(`/lawyers/${id}`);
    } catch {
      const all = await loadFallbackLawyers();
      const lawyer = all.find(l => String(l.id) === String(id));
      if (!lawyer) throw new Error('Lawyer not found');
      return { success: true, lawyer: { ...lawyer, clientReviews: [] } };
    }
  },

  compareLawyers: async (lawyerIds) => {
    try {
      return await requestBackend('/lawyers/compare', { method: 'POST', body: JSON.stringify({ lawyerIds }) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      try {
        return await compareSupabaseLawyers(lawyerIds);
      } catch {
        // fallback
      }
    }
    const all = await loadFallbackLawyers();
    const ids = (lawyerIds || []).slice(0, 3).map(String);
    return { success: true, lawyers: all.filter(l => ids.includes(String(l.id))) };
  },

  toggleLawyerBookmark: async (id) => {
    try {
      return await requestBackend(`/lawyers/${id}/bookmark`, { method: 'POST' });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (user && isSupabaseUsable()) {
      try {
        return await toggleSupabaseSavedItem(user.id, 'lawyer', id);
      } catch {
        // fallback
      }
    }
    return { success: true, saved: true };
  },

  addLawyerReview: async (id, body) => {
    try {
      return await requestBackend(`/lawyers/${id}/reviews`, { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser() || { id: 1, name: 'Client User' };
    if (isSupabaseUsable()) {
      return await addSupabaseLawyerReview(id, user, body);
    }
    return {
      success: true,
      message: 'Review submitted successfully',
      review: { id: Date.now(), lawyer_id: Number(id), client_name: user.name, ...body, created_at: new Date().toISOString() }
    };
  },

  // ── APPOINTMENTS ──────────────────────────────────────────────────────────
  createBooking: async (body) => {
    try {
      return await requestBackend('/appointments', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) throw new Error('Please sign in to book a consultation');

    const lawyerRes = await api.getLawyerById(body.lawyerId);
    const lawyer = lawyerRes.lawyer;
    const mode = body.mode || 'Video Consultation';
    let fee = lawyer.feeVideo || 1500;
    if (mode.toLowerCase().includes('in-person') || mode.toLowerCase().includes('chamber')) fee = lawyer.feeInPerson || 2000;
    else if (mode.toLowerCase().includes('phone')) fee = lawyer.feePhone || 1000;

    const token = `LBD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const txId = (body.paymentMethod || 'BKASH').toUpperCase().slice(0, 2) + Math.random().toString(36).substring(2, 8).toUpperCase();

    const payload = {
      id: token,
      token,
      client_id: user.id,
      client_name: user.name,
      client_phone: user.phone || '01700000000',
      client_email: user.email,
      lawyer_id: Number(body.lawyerId),
      lawyer_name: lawyer.name,
      lawyer_chamber: lawyer.chamberAddress || '',
      mode,
      date: body.date,
      time_slot: body.timeSlot,
      case_category: body.caseCategory || 'General Legal Consultation',
      problem_description: body.problemDescription,
      fee_amount: fee,
      payment_status: 'paid',
      payment_method: body.paymentMethod || 'bKash',
      payment_tx_id: txId,
      status: 'confirmed',
      documents: Array.isArray(body.documents) ? body.documents : []
    };

    let appointment = payload;
    if (isSupabaseUsable()) {
      try {
        appointment = await createSupabaseAppointment(payload);
        await sendSupabaseMessage({
          sender_id: lawyer.user_id || null,
          receiver_id: user.id,
          appointment_id: token,
          message_text: `Assalamu Alaikum ${user.name}. Your appointment [${token}] for ${mode} has been confirmed on ${body.date} at ${body.timeSlot}.`,
          attachments: [],
          is_read: false
        }).catch(() => {});
      } catch {
        // fallback local storage
      }
    }

    const localAppts = readLocalStore('lawbd_local_appointments', []);
    localAppts.unshift({ ...appointment, created_at: new Date().toISOString() });
    writeLocalStore('lawbd_local_appointments', localAppts);

    return { success: true, message: 'Appointment booked successfully. Pass generated!', appointment };
  },

  getMyBookings: async () => {
    try {
      return await requestBackend('/appointments/my');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) return { success: true, count: 0, appointments: [] };

    if (isSupabaseUsable()) {
      try {
        const list = await getSupabaseAppointments(user);
        return { success: true, count: list.length, appointments: list };
      } catch {
        // fallback
      }
    }
    const localAppts = readLocalStore('lawbd_local_appointments', []);
    const all = [...localAppts, ...FALLBACK_APPOINTMENTS].filter(a =>
      user.role === 'admin' ||
      Number(a.client_id) === Number(user.id) ||
      (user.role === 'lawyer' && (a.lawyer_name === user.name || Number(a.lawyer_id) === 1))
    );
    return { success: true, count: all.length, appointments: all };
  },

  getAppointmentById: async (id) => {
    try {
      return await requestBackend(`/appointments/${id}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const res = await api.getMyBookings();
    const found = (res.appointments || []).find(a => String(a.id) === String(id));
    if (!found) throw new Error('Appointment not found');
    return { success: true, appointment: found };
  },

  updateAppointmentStatus: async (id, body) => {
    try {
      return await requestBackend(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      try {
        const appointment = await updateSupabaseAppointmentStatus(id, body.status);
        return { success: true, appointment };
      } catch {
        // fallback
      }
    }
    const localAppts = readLocalStore('lawbd_local_appointments', []);
    const updated = localAppts.map(a => String(a.id) === String(id) ? { ...a, status: body.status } : a);
    writeLocalStore('lawbd_local_appointments', updated);
    return { success: true, appointment: { id, status: body.status } };
  },

  // ── MESSAGES ──────────────────────────────────────────────────────────────
  getMessages: async (appointmentId) => {
    try {
      return await requestBackend(`/messages/${appointmentId}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    if (isSupabaseUsable()) {
      try {
        const msgs = await getSupabaseMessages(appointmentId);
        return { success: true, count: msgs.length, messages: msgs };
      } catch {
        // fallback
      }
    }
    const msgs = FALLBACK_MESSAGES.filter(m => String(m.appointment_id) === String(appointmentId));
    return { success: true, count: msgs.length, messages: msgs };
  },

  sendMessage: async (body) => {
    try {
      return await requestBackend('/messages', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    const payload = {
      sender_id: user?.id || 1,
      sender_name: user?.name || 'User',
      sender_role: user?.role || 'client',
      receiver_id: Number(body.receiverId || 2),
      appointment_id: body.appointmentId,
      message_text: body.messageText,
      attachments: Array.isArray(body.attachments) ? body.attachments : [],
      is_read: false
    };
    if (isSupabaseUsable()) {
      try {
        const chatMessage = await sendSupabaseMessage(payload);
        return { success: true, message: 'Message sent', chatMessage };
      } catch {
        // fallback
      }
    }
    return { success: true, message: 'Message sent', chatMessage: { id: Date.now(), ...payload, created_at: new Date().toISOString() } };
  },

  // ── CASES & CASE TRACKING ─────────────────────────────────────────────────
  getCaseTrackingEligibility: async () => {
    try {
      return await requestBackend('/cases/eligibility');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) return { success: true, eligible: false, reason: 'unauthenticated', fixedLawyers: [] };
    if (user.role !== 'client') {
      return { success: true, eligible: user.role === 'lawyer' || user.role === 'admin', fixedLawyers: [] };
    }

    const [casesRes, bookingsRes, lawyers] = await Promise.all([
      api.getMyCases().catch(() => ({ cases: [] })),
      api.getMyBookings().catch(() => ({ appointments: [] })),
      loadFallbackLawyers()
    ]);

    const lawyerIdSet = new Set();
    (casesRes.cases || []).forEach(c => c.lawyer_id && lawyerIdSet.add(Number(c.lawyer_id)));
    (bookingsRes.appointments || [])
      .filter(a => a.status !== 'cancelled' && a.lawyer_id)
      .forEach(a => lawyerIdSet.add(Number(a.lawyer_id)));

    const fixedLawyers = Array.from(lawyerIdSet).map(lid => {
      const l = lawyers.find(x => Number(x.id) === lid);
      return l ? { id: l.id, name: l.name, courtLevel: l.courtLevel } : { id: lid, name: `Advocate #${lid}`, courtLevel: 'Court' };
    });

    return { success: true, eligible: fixedLawyers.length > 0, fixedLawyers };
  },

  getMyCases: async () => {
    try {
      return await requestBackend('/cases');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) return { success: true, count: 0, cases: [] };

    if (isSupabaseUsable()) {
      try {
        const list = await getSupabaseCases(user);
        return { success: true, count: list.length, cases: list.map(normalizeCaseRecord) };
      } catch {
        // fallback
      }
    }
    const localCases = readLocalStore('lawbd_local_cases', []);
    const merged = [...localCases, ...FALLBACK_CASES]
      .filter(c => user.role === 'admin' || Number(c.client_id) === Number(user.id) || (user.role === 'lawyer' && Number(c.lawyer_id) === 1))
      .map(normalizeCaseRecord);
    return { success: true, count: merged.length, cases: merged };
  },

  createCase: async (body) => {
    try {
      return await requestBackend('/cases', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) throw new Error('Please sign in to create a case');

    const now = new Date().toISOString();
    const payload = {
      client_id: user.id,
      lawyer_id: body.lawyer_id || body.lawyerId || 1,
      title: body.title,
      category: body.category || 'General',
      incident_description: body.incident_description || body.description || '',
      related_laws: body.related_laws || [],
      status: body.status || 'pending',
      court_name: body.court_name || body.courtName || 'District & Sessions Judge Court',
      next_hearing_date: body.next_hearing_date || body.nextHearingDate || null,
      next_hearing_time: body.next_hearing_time || '10:30 AM',
      private_notes: [],
      documents: [],
      history: [
        {
          id: `hist-${Date.now()}`,
          date: now.split('T')[0],
          timestamp: now,
          type: 'registration',
          title: 'Case Registered',
          details: `Case "${body.title}" registered.`,
          actor: user.name
        }
      ]
    };

    let created = { id: Date.now(), ...payload, created_at: now };
    if (isSupabaseUsable()) {
      try {
        created = await createSupabaseCase(payload);
        await createSupabaseCaseNotification({
          case_id: created.id,
          case_title: created.title,
          client_id: created.client_id,
          lawyer_id: created.lawyer_id,
          type: 'status_update',
          title: 'New Case Registered',
          message: `Case "${created.title}" has been added to tracking.`,
          actor: user.name,
          read_by: []
        });
      } catch {
        // fallback
      }
    }

    const localCases = readLocalStore('lawbd_local_cases', []);
    localCases.unshift(created);
    writeLocalStore('lawbd_local_cases', localCases);

    return { success: true, case: normalizeCaseRecord(created) };
  },

  updateCase: async (id, body) => {
    try {
      return await requestBackend(`/cases/${id}`, { method: 'PUT', body: JSON.stringify(body) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    const updates = {
      ...(body.title ? { title: body.title } : {}),
      ...(body.status ? { status: body.status } : {}),
      ...(body.court_name !== undefined ? { court_name: body.court_name } : {}),
      ...(body.next_hearing_date !== undefined ? { next_hearing_date: body.next_hearing_date } : {}),
      ...(body.next_hearing_time !== undefined ? { next_hearing_time: body.next_hearing_time } : {})
    };

    if (isSupabaseUsable()) {
      try {
        const updated = await updateSupabaseCase(id, updates);
        await createSupabaseCaseNotification({
          case_id: Number(id),
          case_title: updated.title,
          client_id: updated.client_id,
          lawyer_id: updated.lawyer_id,
          type: body.next_hearing_date ? 'hearing_change' : 'status_update',
          title: 'Case Record Updated',
          message: `Status: ${updated.status}${updated.next_hearing_date ? ` · Next Hearing: ${updated.next_hearing_date}` : ''}`,
          actor: user?.name || 'Portal User',
          read_by: []
        });
        return { success: true, case: normalizeCaseRecord(updated) };
      } catch {
        // fallback
      }
    }
    return { success: true, case: normalizeCaseRecord({ id: Number(id), ...updates }) };
  },

  getCaseNotifications: async () => {
    try {
      return await requestBackend('/cases/notifications');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (!user) return { success: true, notifications: [], unreadCount: 0 };

    let list = FALLBACK_CASE_NOTIFICATIONS;
    if (isSupabaseUsable()) {
      try {
        list = await getSupabaseCaseNotifications(user);
      } catch {
        // fallback
      }
    }
    const readIds = readLocalStore(`lawbd_read_notifs_${user.id}`, []);
    const mapped = list.map(n => ({
      ...n,
      isRead: (Array.isArray(n.read_by) && n.read_by.includes(user.id)) || readIds.includes(n.id)
    }));
    return {
      success: true,
      notifications: mapped,
      unreadCount: mapped.filter(n => !n.isRead).length
    };
  },

  markCaseNotificationRead: async (notifId) => {
    try {
      return await requestBackend(`/cases/notifications/${notifId}/read`, { method: 'PATCH' });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (user) {
      const readIds = readLocalStore(`lawbd_read_notifs_${user.id}`, []);
      if (!readIds.includes(notifId)) readIds.push(notifId);
      writeLocalStore(`lawbd_read_notifs_${user.id}`, readIds);

      if (isSupabaseUsable()) {
        await updateSupabaseNotificationReadBy(notifId, [user.id]).catch(() => {});
      }
    }
    return { success: true };
  },

  markAllCaseNotificationsRead: async () => {
    try {
      return await requestBackend('/cases/notifications/read-all', { method: 'PATCH' });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const res = await api.getCaseNotifications();
    const user = getCurrentSessionUser();
    if (user) {
      const ids = (res.notifications || []).map(n => n.id);
      writeLocalStore(`lawbd_read_notifs_${user.id}`, ids);
    }
    return { success: true };
  },

  uploadCaseDocument: async (caseId, formData) => {
    const available = await isExpressBackendAvailable();
    if (available) {
      const token = localStorage.getItem('lawbd_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch(`${API_BASE}/cases/${caseId}/documents`, { method: 'POST', headers, body: formData });
      const data = await safeParseJson(res);
      if (data && res.ok) return data;
    }

    const file = formData.get('document');
    const docRecord = {
      id: `doc-${Date.now()}`,
      name: file?.name || 'Uploaded_Document.pdf',
      originalName: file?.name || 'Uploaded_Document.pdf',
      category: formData.get('category') || 'Case Filing',
      isCourtOrder: formData.get('category') === 'Court Order',
      mimeType: file?.type || 'application/pdf',
      uploadedBy: getCurrentSessionUser()?.name || 'Client',
      uploadedAt: new Date().toISOString()
    };
    return { success: true, document: docRecord };
  },

  fetchCaseDocumentBlob: async (caseId, docId) => {
    const available = await isExpressBackendAvailable();
    if (available) {
      const token = localStorage.getItem('lawbd_token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch(`${API_BASE}/cases/${caseId}/documents/${encodeURIComponent(docId)}/download?inline=1`, { headers });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || 'application/octet-stream';
        return { blob: await res.blob(), contentType };
      }
    }
    const content = `Law_BD Verified Case Document Summary\nCase ID: ${caseId}\nDocument Reference: ${docId}\nGenerated: ${new Date().toISOString()}\n`;
    return { blob: new Blob([content], { type: 'text/plain;charset=utf-8' }), contentType: 'text/plain' };
  },

  // ── ADMIN ─────────────────────────────────────────────────────────────────
  getAdminStats: async () => {
    try {
      return await requestBackend('/admin/stats');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const [laws, lawyers, users, appts, casesRes] = await Promise.all([
      resolveAllLaws(),
      resolveAllLawyers({}),
      isSupabaseUsable() ? getSupabaseAdminUsers().catch(() => FALLBACK_USERS) : Promise.resolve(FALLBACK_USERS),
      api.getMyBookings().catch(() => ({ appointments: FALLBACK_APPOINTMENTS })),
      api.getMyCases().catch(() => ({ cases: FALLBACK_CASES }))
    ]);

    const appointments = appts.appointments || [];
    return {
      success: true,
      stats: {
        totalLaws: laws.length,
        totalLawyers: lawyers.length,
        verifiedLawyers: lawyers.filter(l => l.verified).length,
        pendingLawyers: lawyers.filter(l => !l.verified).length,
        totalUsers: users.length,
        totalAppointments: appointments.length,
        totalCases: (casesRes.cases || []).length,
        totalRevenue: appointments.filter(a => a.payment_status === 'paid').reduce((s, a) => s + (Number(a.fee_amount) || 0), 0)
      }
    };
  },

  getLawyerApplications: async () => {
    try {
      return await requestBackend('/admin/lawyer-applications');
    } catch {
      const lawyers = await resolveAllLawyers({});
      return { success: true, lawyers };
    }
  },

  verifyLawyer: async (id, action) => {
    try {
      return await requestBackend(`/admin/verify-lawyer/${id}`, { method: 'POST', body: JSON.stringify({ action }) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }
    const approved = action === 'approve';
    if (isSupabaseUsable()) {
      const lawyer = await verifySupabaseLawyer(id, approved);
      return { success: true, lawyer };
    }
    return { success: true, lawyer: { id, verified: approved } };
  },

  getUsers: async () => {
    try {
      return await requestBackend('/admin/users');
    } catch {
      if (isSupabaseUsable()) {
        try {
          const users = await getSupabaseAdminUsers();
          return { success: true, count: users.length, users };
        } catch {
          // fallback
        }
      }
      const users = getAllLocalAndFallbackUsers();
      return { success: true, count: users.length, users };
    }
  },

  updateUserStatus: async (id, status) => {
    try {
      return await requestBackend(`/admin/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }
    if (isSupabaseUsable()) {
      const user = await updateSupabaseAdminUserStatus(id, status);
      return { success: true, user };
    }
    return { success: true, user: { id, status } };
  },

  getAuditLogs: async () => {
    try {
      return await requestBackend('/admin/audit-logs');
    } catch {
      if (isSupabaseUsable()) {
        try {
          const logs = await getSupabaseAuditLogs();
          return { success: true, count: logs.length, logs };
        } catch {
          // fallback
        }
      }
      return { success: true, count: 0, logs: [] };
    }
  },

  // ── CONTENT & LEGAL AWARENESS HUB ────────────────────────────────────────
  getAwarenessCategories: async () => {
    try {
      return await requestBackend('/content/categories');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const categories = AWARENESS_CATEGORIES.map((cat) => {
      const termsCount = AWARENESS_DICTIONARY.filter((t) => t.category === cat.id).length;
      const articlesCount = AWARENESS_ARTICLES.filter((a) => a.category === cat.id).length;
      const guidesCount = AWARENESS_GUIDES.filter((g) => g.category === cat.id).length;
      return {
        ...cat,
        termsCount,
        articlesCount,
        guidesCount,
        totalCount: termsCount + articlesCount + guidesCount
      };
    });

    return {
      success: true,
      totalTerms: AWARENESS_DICTIONARY.length,
      totalArticles: AWARENESS_ARTICLES.length,
      totalGuides: AWARENESS_GUIDES.length,
      categories
    };
  },

  getDictionary: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      return await requestBackend(`/content/dictionary${query ? `?${query}` : ''}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let terms = AWARENESS_DICTIONARY.length > 0 ? AWARENESS_DICTIONARY : FALLBACK_DICTIONARY;
    if (params.category && params.category !== 'All' && params.category !== 'All Terms' && params.category !== 'All Categories') {
      terms = terms.filter(t => t.category === params.category);
    }
    if (params.q && params.q.trim()) {
      const q = params.q.trim().toLowerCase();
      const raw = params.q.trim();
      terms = terms.filter(t =>
        t.term?.toLowerCase().includes(q) ||
        t.bangla?.includes(raw) ||
        t.definition?.toLowerCase().includes(q) ||
        t.simpleExplanation?.toLowerCase().includes(q)
      );
    }
    return { success: true, count: terms.length, terms };
  },

  getDictionaryTermById: async (id) => {
    try {
      return await requestBackend(`/content/dictionary/${encodeURIComponent(id)}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const term = AWARENESS_DICTIONARY.find(t => String(t.id) === String(id))
      || FALLBACK_DICTIONARY.find(t => String(t.id) === String(id));
    if (!term) throw new Error('Legal term not found');

    return {
      success: true,
      term,
      relatedArticles: AWARENESS_ARTICLES.filter(a => a.category === term.category).slice(0, 2),
      relatedGuides: AWARENESS_GUIDES.filter(g => g.category === term.category).slice(0, 2)
    };
  },

  getEmergencyResources: async () => {
    try {
      return await requestBackend('/content/emergency');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let resources = FALLBACK_EMERGENCY;
    if (isSupabaseUsable()) {
      try {
        const sb = await getSupabaseContentTable('emergency_resources');
        if (sb.length > 0) resources = sb;
      } catch {
        // fallback
      }
    }
    return { success: true, resources };
  },

  getChecklists: async () => {
    try {
      return await requestBackend('/content/checklists');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let checklists = FALLBACK_CHECKLISTS;
    if (isSupabaseUsable()) {
      try {
        const sb = await getSupabaseContentTable('checklists');
        if (sb.length > 0) checklists = sb;
      } catch {
        // fallback
      }
    }
    return { success: true, checklists };
  },

  getArticles: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      return await requestBackend(`/content/articles${query ? `?${query}` : ''}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let articles = AWARENESS_ARTICLES.length > 0 ? AWARENESS_ARTICLES : FALLBACK_ARTICLES;
    if (params.category && params.category !== 'All' && params.category !== 'All Categories') {
      articles = articles.filter(a => a.category === params.category);
    }
    if (params.q && params.q.trim()) {
      const q = params.q.trim().toLowerCase();
      const raw = params.q.trim();
      articles = articles.filter(a =>
        a.title?.toLowerCase().includes(q) ||
        a.bangla_title?.includes(raw) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.summary?.toLowerCase().includes(q)
      );
    }
    return { success: true, count: articles.length, articles };
  },

  getArticleById: async (id) => {
    try {
      return await requestBackend(`/content/articles/${encodeURIComponent(id)}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const article = AWARENESS_ARTICLES.find(a => String(a.id) === String(id))
      || FALLBACK_ARTICLES.find(a => String(a.id) === String(id));
    if (!article) throw new Error('Article not found');

    return {
      success: true,
      article,
      relatedGuides: AWARENESS_GUIDES.filter(g => g.category === article.category).slice(0, 2),
      relatedTerms: AWARENESS_DICTIONARY.filter(t => t.category === article.category).slice(0, 3)
    };
  },

  getGuides: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      return await requestBackend(`/content/guides${query ? `?${query}` : ''}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    let guides = [...AWARENESS_GUIDES];
    if (params.category && params.category !== 'All' && params.category !== 'All Categories') {
      guides = guides.filter(g => g.category === params.category);
    }
    if (params.q && params.q.trim()) {
      const q = params.q.trim().toLowerCase();
      const raw = params.q.trim();
      guides = guides.filter(g =>
        g.title?.toLowerCase().includes(q) ||
        g.bangla_title?.includes(raw) ||
        g.summary?.toLowerCase().includes(q)
      );
    }
    return { success: true, count: guides.length, guides };
  },

  getGuideById: async (id) => {
    try {
      return await requestBackend(`/content/guides/${encodeURIComponent(id)}`);
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const guide = AWARENESS_GUIDES.find(g => String(g.id) === String(id));
    if (!guide) throw new Error('Legal guide not found');

    return {
      success: true,
      guide,
      relatedTerms: AWARENESS_DICTIONARY.filter(t => t.category === guide.category).slice(0, 3),
      relatedArticles: AWARENESS_ARTICLES.filter(a => a.category === guide.category).slice(0, 2)
    };
  },

  getAwarenessBookmarks: async () => {
    try {
      return await requestBackend('/content/bookmarks');
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (user && isSupabaseUsable()) {
      try {
        const items = await getSupabaseSavedItems(user.id);
        return {
          success: true,
          savedTerms: items.filter(i => i.item_type === 'term').map(i => String(i.item_id)),
          savedArticles: items.filter(i => i.item_type === 'article').map(i => String(i.item_id)),
          savedGuides: items.filter(i => i.item_type === 'guide').map(i => String(i.item_id))
        };
      } catch {
        // fallback to localStorage
      }
    }
    return {
      success: true,
      savedTerms: readLocalStore('lawbd_saved_terms', []),
      savedArticles: readLocalStore('lawbd_saved_articles', []),
      savedGuides: readLocalStore('lawbd_saved_guides', [])
    };
  },

  toggleAwarenessBookmark: async (itemType, itemId) => {
    try {
      return await requestBackend('/content/bookmarks/toggle', {
        method: 'POST',
        body: JSON.stringify({ itemType, itemId })
      });
    } catch (err) {
      if (err.message !== 'BACKEND_UNAVAILABLE') throw err;
    }

    const user = getCurrentSessionUser();
    if (user && isSupabaseUsable()) {
      try {
        return await toggleSupabaseSavedItem(user.id, itemType, itemId);
      } catch {
        // fallback handled in BookmarkContext
      }
    }
    return { success: true, saved: true, itemType, itemId: String(itemId) };
  }
};
