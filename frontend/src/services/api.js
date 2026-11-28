import {
  isSupabaseConfigured,
  getSupabaseLawyers,
  getSupabaseLawyerById,
  compareSupabaseLawyers,
  getSupabaseLaws,
  getSupabaseLawById,
  getSupabaseLawCategories,
  suggestSupabaseLaws,
  getSupabaseDictionary,
  getSupabaseEmergencyResources,
  getSupabaseChecklists,
  getSupabaseArticles
} from './supabase';

const API_BASE = `${import.meta.env.VITE_API_BASE_URL || ''}/api`;

function getAuthHeaders() {
  const token = localStorage.getItem('lawbd_token');
  const headers = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    ...getAuthHeaders(),
    ...(options.headers || {})
  };

  try {
    const res = await fetch(url, { ...options, headers });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error(`Backend API unavailable for ${endpoint}`);
    }
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  } catch (err) {
    console.error(`API Error [${endpoint}]:`, err);
    throw err;
  }
}

// Helper: try Supabase first when configured, fallback seamlessly to Express /api if permission denied or empty
async function withSupabaseFallback(supabaseFn, backendFn, hasDataCheck) {
  if (isSupabaseConfigured()) {
    try {
      const sbRes = await supabaseFn();
      if (sbRes && (!hasDataCheck || hasDataCheck(sbRes))) {
        return sbRes;
      }
    } catch (err) {
      console.warn('Supabase query fallback to backend API:', err.message || err);
    }
  }
  return backendFn();
}

// Client-side grounded fallback when running purely static (e.g. Vercel without Express backend)
async function buildClientGroundedAiReply({ message, language = 'en' }) {
  const isBangla = /[\u0980-\u09FF]/.test(message) || language === 'bn';
  const q = (message || '').toLowerCase();
  const { laws = [] } = await getSupabaseLaws().catch(() => ({ laws: [] }));
  const { lawyers = [] } = await getSupabaseLawyers({ sortBy: 'top-rated' }).catch(() => ({ lawyers: [] }));

  const words = q.split(/\s+/).filter((w) => w.length > 2);
  let bestLaw = laws[0] || null;
  let bestScore = -1;
  laws.forEach((law) => {
    let score = 0;
    words.forEach((w) => {
      if (law.title?.toLowerCase().includes(w)) score += 3;
      if (law.bangla_title?.includes(w)) score += 3;
      if (law.simple_summary?.toLowerCase().includes(w)) score += 2;
      if (law.category?.toLowerCase().includes(w)) score += 3;
      if (law.keywords?.some((k) => String(k).toLowerCase().includes(w))) score += 2;
    });
    if (score > bestScore) {
      bestScore = score;
      bestLaw = law;
    }
  });

  if (!bestLaw) {
    throw new Error('Could not load legal database.');
  }

  const lawTitle = isBangla ? bestLaw.bangla_title || bestLaw.title : bestLaw.title;
  const actRef = bestLaw.acts?.length ? bestLaw.acts.join(', ') : bestLaw.title;
  const provisions = (bestLaw.key_provisions || []).map((p) => `• ${p}`).join('\n');
  const steps = (bestLaw.procedure_steps || [])
    .map((s, i) => {
      if (typeof s === 'string') return `${i + 1}. ${s}`;
      const t = s?.title || '';
      const d = s?.desc || s?.description || '';
      return t && d ? `${i + 1}. **${t}** — ${d}` : `${i + 1}. ${t || d}`;
    })
    .filter(Boolean)
    .join('\n');
  const docs = (bestLaw.required_documents || []).map((d) => `• ${d}`).join('\n');
  const penalty = isBangla ? bestLaw.penalties_bn || bestLaw.penalties : bestLaw.penalties;

  const reply = isBangla
    ? [
        '### 💡 ধাপ ১: আপনার পরিস্থিতি ও প্রযোজ্য আইন',
        `আপনার বিষয়টি **${lawTitle}** (${actRef})-এর আওতায় পড়ে।`,
        bestLaw.simple_summary_bn || bestLaw.simple_summary || '',
        '',
        '**গুরুত্বপূর্ণ আইনি ধারা:**',
        provisions,
        penalty ? `\n**সম্ভাব্য শাস্তি ও প্রতিকার:** ${penalty}` : '',
        '',
        '---',
        '',
        '### ✅ ধাপ ২: এখনই ধারাবাহিকভাবে যা করবেন',
        steps,
        '',
        '---',
        '',
        '### 📋 ধাপ ৩: যে কাগজপত্র গুছিয়ে রাখবেন',
        docs,
        '',
        '> ⚠️ এটি Law_BD ডেটাবেজের আইনি তথ্য — চূড়ান্ত আইনি পদক্ষেপ নেওয়ার আগে একজন নিবন্ধিত আইনজীবীর পরামর্শ নিন।'
      ].join('\n')
    : [
        '### 💡 Step 1: Understanding Your Legal Situation',
        `Your situation falls under the **${lawTitle}** (${actRef}).`,
        bestLaw.simple_summary || '',
        '',
        '**Key Legal Rights & Provisions:**',
        provisions,
        penalty ? `\n**Legal Penalties & Remedies:** ${penalty}` : '',
        '',
        '---',
        '',
        '### ✅ Step 2: What You Can Do Right Now (In Order)',
        steps,
        '',
        '---',
        '',
        '### 📋 Step 3: Documents to Keep Ready',
        docs,
        '',
        '> ⚠️ This is legal information from the Law_BD database — always consult a registered Bangladesh Bar Council advocate before taking formal legal action.'
      ].join('\n');

  const specMatch = (bestLaw.specialist_match || '').toLowerCase();
  const matchedLawyers = lawyers
    .filter((l) => !specMatch || l.specialties?.some((s) => s.toLowerCase().includes(specMatch.split(' ')[0])))
    .slice(0, 3);

  return {
    success: true,
    reply,
    provider: 'Law_BD Supabase Statutory Engine',
    groundedLaw: {
      id: bestLaw.id,
      title: bestLaw.title,
      banglaTitle: bestLaw.bangla_title,
      actNoYear: bestLaw.act_no_year,
      status: bestLaw.status,
      citations: bestLaw.acts?.length ? bestLaw.acts : [bestLaw.title]
    },
    category: bestLaw.category,
    recommendedLawyers: matchedLawyers.length ? matchedLawyers : lawyers.slice(0, 3),
    suggestedQueries: isBangla
      ? [
          'মামলা দায়েরের জন্য প্রাথমিক কি কি প্রমাণ গুছিয়ে রাখতে হবে?',
          'থানায় জিডি বা এজাহার করার সঠিক নিয়ম কী?',
          'একজন আইনজীবীর মাধ্যমে লিগ্যাল নোটিশ পাঠাতে কত সময় লাগে?'
        ]
      : [
          'What documentary evidence should I assemble before filing a case?',
          'How do I file a General Diary (GD) or FIR at the police station?',
          'How does an advocate serve a formal statutory legal notice?'
        ]
  };
}

export const api = {
  // Auth
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  demoLogin: (role) => request('/auth/demo-login', { method: 'POST', body: JSON.stringify({ role }) }),
  getMe: () => request('/auth/me'),
  updateProfile: (body) => request('/auth/profile', { method: 'PUT', body: JSON.stringify(body) }),

  // Laws
  getCategories: () =>
    withSupabaseFallback(
      () => getSupabaseLawCategories(),
      () => request('/laws/categories'),
      (res) => Array.isArray(res.categories) && res.categories.length > 0
    ),
  getLaws: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return withSupabaseFallback(
      () => getSupabaseLaws(params),
      () => request(`/laws${query ? `?${query}` : ''}`),
      (res) => Array.isArray(res.laws) && (res.laws.length > 0 || Boolean(params.q || params.category || params.subcategory))
    );
  },
  getLawById: (id) =>
    withSupabaseFallback(
      () => getSupabaseLawById(id),
      () => request(`/laws/${id}`),
      (res) => Boolean(res?.law)
    ),
  suggestLaws: (q) =>
    withSupabaseFallback(
      () => suggestSupabaseLaws(q),
      () => request(`/laws/suggest?q=${encodeURIComponent(q)}`),
      (res) => Array.isArray(res.suggestions) && res.suggestions.length > 0
    ),
  toggleLawBookmark: (id) => request(`/laws/${id}/bookmark`, { method: 'POST' }),
  createLaw: (body) => request('/laws', { method: 'POST', body: JSON.stringify(body) }),
  updateLaw: (id, body) => request(`/laws/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  repealLaw: (id) => request(`/laws/${id}/repeal`, { method: 'PATCH' }),

  // Incidents
  triageIncident: (body) => request('/incidents/triage', { method: 'POST', body: JSON.stringify(body) }),

  // AI Assistant
  aiChat: async (body) => {
    try {
      return await request('/ai/chat', { method: 'POST', body: JSON.stringify(body) });
    } catch (err) {
      if (isSupabaseConfigured()) {
        return buildClientGroundedAiReply(body);
      }
      throw err;
    }
  },
  getAiStatus: async () => {
    try {
      return await request('/ai/status');
    } catch {
      return {
        success: true,
        status: 'online',
        activeProvider: isSupabaseConfigured()
          ? 'Law_BD Supabase Statutory Engine'
          : 'Grounded BD Statutory Engine'
      };
    }
  },

  // Lawyers
  getLawyers: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return withSupabaseFallback(
      () => getSupabaseLawyers(params),
      () => request(`/lawyers${query ? `?${query}` : ''}`),
      (res) => Array.isArray(res.lawyers) && (res.lawyers.length > 0 || Boolean(params.search || params.district || params.specialty))
    );
  },
  getLawyerById: (id) =>
    withSupabaseFallback(
      () => getSupabaseLawyerById(id),
      () => request(`/lawyers/${id}`),
      (res) => Boolean(res?.lawyer)
    ),
  compareLawyers: (lawyerIds) =>
    withSupabaseFallback(
      () => compareSupabaseLawyers(lawyerIds),
      () => request('/lawyers/compare', { method: 'POST', body: JSON.stringify({ lawyerIds }) }),
      (res) => Array.isArray(res.lawyers) && res.lawyers.length > 0
    ),
  toggleLawyerBookmark: (id) => request(`/lawyers/${id}/bookmark`, { method: 'POST' }),
  addLawyerReview: (id, body) => request(`/lawyers/${id}/reviews`, { method: 'POST', body: JSON.stringify(body) }),

  // Appointments
  createBooking: (body) => request('/appointments', { method: 'POST', body: JSON.stringify(body) }),
  getMyBookings: () => request('/appointments/my'),
  getAppointmentById: (id) => request(`/appointments/${id}`),
  updateAppointmentStatus: (id, body) => request(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify(body) }),

  // Messages
  getMessages: (appointmentId) => request(`/messages/${appointmentId}`),
  sendMessage: (body) => request('/messages', { method: 'POST', body: JSON.stringify(body) }),

  // Cases & Case Tracking
  getCaseTrackingEligibility: () => request('/cases/eligibility'),
  getMyCases: () => request('/cases'),
  createCase: (body) => request('/cases', { method: 'POST', body: JSON.stringify(body) }),
  updateCase: (id, body) => request(`/cases/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  getCaseNotifications: () => request('/cases/notifications'),
  markCaseNotificationRead: (notifId) => request(`/cases/notifications/${notifId}/read`, { method: 'PATCH' }),
  markAllCaseNotificationsRead: () => request('/cases/notifications/read-all', { method: 'PATCH' }),
  uploadCaseDocument: async (caseId, formData) => {
    const token = localStorage.getItem('lawbd_token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(`${API_BASE}/cases/${caseId}/documents`, {
      method: 'POST',
      headers,
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Document upload failed');
    return data;
  },
  fetchCaseDocumentBlob: async (caseId, docId, inline = false) => {
    const token = localStorage.getItem('lawbd_token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(
      `${API_BASE}/cases/${caseId}/documents/${encodeURIComponent(docId)}/download${inline ? '?inline=1' : ''}`,
      { headers }
    );
    if (!res.ok) throw new Error('Failed to retrieve document');
    const contentType = res.headers.get('content-type') || 'application/octet-stream';
    const blob = await res.blob();
    return { blob, contentType };
  },

  // Admin
  getAdminStats: () => request('/admin/stats'),
  getLawyerApplications: () => request('/admin/lawyer-applications'),
  verifyLawyer: (id, action) => request(`/admin/verify-lawyer/${id}`, { method: 'POST', body: JSON.stringify({ action }) }),
  getUsers: () => request('/admin/users'),
  updateUserStatus: (id, status) => request(`/admin/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  getAuditLogs: () => request('/admin/audit-logs'),

  // Content & Legal Awareness Hub
  getAwarenessCategories: () => request('/content/categories'),
  getDictionary: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/content/dictionary${query ? `?${query}` : ''}`).catch(() =>
      isSupabaseConfigured() ? getSupabaseDictionary(params) : Promise.reject(new Error('Failed to load dictionary'))
    );
  },
  getDictionaryTermById: (id) => request(`/content/dictionary/${encodeURIComponent(id)}`),
  getEmergencyResources: () =>
    withSupabaseFallback(
      () => getSupabaseEmergencyResources(),
      () => request('/content/emergency'),
      (res) => Array.isArray(res.resources) && res.resources.length > 0
    ),
  getChecklists: () =>
    withSupabaseFallback(
      () => getSupabaseChecklists(),
      () => request('/content/checklists'),
      (res) => Array.isArray(res.checklists) && res.checklists.length > 0
    ),
  getArticles: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/content/articles${query ? `?${query}` : ''}`).catch(() =>
      isSupabaseConfigured() ? getSupabaseArticles() : Promise.reject(new Error('Failed to load articles'))
    );
  },
  getArticleById: (id) => request(`/content/articles/${encodeURIComponent(id)}`),
  getGuides: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/content/guides${query ? `?${query}` : ''}`);
  },
  getGuideById: (id) => request(`/content/guides/${encodeURIComponent(id)}`),
  getAwarenessBookmarks: () => request('/content/bookmarks'),
  toggleAwarenessBookmark: (itemType, itemId) =>
    request('/content/bookmarks/toggle', {
      method: 'POST',
      body: JSON.stringify({ itemType, itemId })
    })
};
