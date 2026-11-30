import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return (
    typeof SUPABASE_URL === 'string' &&
    SUPABASE_URL.trim().length > 0 &&
    !SUPABASE_URL.includes('your-supabase') &&
    typeof SUPABASE_ANON_KEY === 'string' &&
    SUPABASE_ANON_KEY.trim().length > 0 &&
    !SUPABASE_ANON_KEY.includes('your-anon-key')
  );
};

// Create client if configured, otherwise fallback to null or dummy
export const supabase = isSupabaseConfigured()
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

/**
 * Normalizes Supabase database row (snake_case) to match frontend camelCase expectations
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

  if (minFee) {
    query = query.gte('fee_video', Number(minFee));
  }

  if (maxFee) {
    query = query.lte('fee_video', Number(maxFee));
  }

  if (search && search.trim()) {
    const q = search.trim();
    query = query.or(`name.ilike.%${q}%,chamber_address.ilike.%${q}%,qualification.ilike.%${q}%,bar_council_no.ilike.%${q}%`);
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

  // In-memory filter for specialty array if specified
  if (specialty && specialty !== 'All Specialties' && specialty !== 'all') {
    const sLower = specialty.toLowerCase();
    results = results.filter(l =>
      l.specialties && l.specialties.some(s => s.toLowerCase().includes(sLower))
    );
  }

  return {
    success: true,
    count: results.length,
    lawyers: results
  };
}

/**
 * Fetch a single lawyer by ID directly from Supabase
 */
export async function getSupabaseLawyerById(id) {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('lawyers')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  if (!data) return null;

  return {
    success: true,
    lawyer: normalizeLawyer(data)
  };
}
