import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  Search,
  Filter,
  Bookmark,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  Video,
  Phone,
  Scale,
  Building2,
  SlidersHorizontal,
  ChevronRight,
  Users,
  Check,
  X,
  TrendingUp,
  Briefcase,
  Layers,
  GraduationCap,
  Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useTheme } from '../context/ThemeContext';
import { ALL_64_DISTRICTS, BANGLADESH_DIVISIONS } from '../data/courtsData';
import { api } from '../services/api';

const SPECIALTIES_LIST = [
  'All Specialties',
  'Anticipatory Bail',
  'Bail & Remand',
  'Banking & Finance',
  'Cheque Dishonour',
  'Child Custody',
  'Civil Law',
  'Commercial Law',
  'Constitutional Law',
  'Contract Enforcement',
  'Corporate & Company Law',
  'Criminal Appeals',
  'Criminal Law',
  'Cyber Security Act 2023',
  'Cybercrime',
  'Digital Safety',
  'Domestic Violence',
  'Dower & Denmohur',
  'Family & Divorce',
  'Fundamental Rights',
  'High Court Appeals',
  'Industrial Disputes',
  'Labour & Workplace',
  'Land & Property',
  'Land Crime Act 2023',
  'Matrimonial Disputes',
  'Mutation & Khatian',
  'Public Interest Litigation (PIL)',
  'Sessions Trial',
  'Title Suits',
  'Writ Petitions'
];

const DIVISIONS_LIST = [
  'All Locations',
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh'
];

const COURT_LEVELS_LIST = [
  { value: 'Supreme Court', label: 'Supreme Court (High Court Division)' },
  { value: 'District', label: 'District & Sessions Judge Court' },
  { value: 'Cyber', label: 'Cyber Tribunal' },
  { value: 'Labour', label: 'Labour Court' }
];

const SUGGESTION_TYPE_CONFIG = {
  advocate:      { label: 'Advocate',      labelBn: 'আইনজীবী',     cls: 'bg-emerald-100 text-emerald-800', darkCls: 'bg-emerald-950/90 text-emerald-300 border border-emerald-700/60' },
  specialty:     { label: 'Specialty',     labelBn: 'বিশেষজ্ঞতা',   cls: 'bg-amber-100 text-amber-800',     darkCls: 'bg-amber-950/80 text-amber-300 border border-amber-700/50' },
  district:      { label: 'District',      labelBn: 'জেলা',         cls: 'bg-blue-100 text-blue-700',       darkCls: 'bg-blue-950/80 text-blue-300 border border-blue-700/50' },
  division:      { label: 'Division',      labelBn: 'বিভাগ',        cls: 'bg-purple-100 text-purple-700',   darkCls: 'bg-purple-950/80 text-purple-300 border border-purple-700/50' },
  court:         { label: 'Court Level',   labelBn: 'আদালত',        cls: 'bg-teal-100 text-teal-800',       darkCls: 'bg-teal-950/80 text-teal-300 border border-teal-700/50' },
  qualification: { label: 'Chamber/Qual',  labelBn: 'চেম্বার/ডিগ্রি', cls: 'bg-slate-100 text-slate-700',     darkCls: 'bg-slate-800 text-slate-300 border border-slate-700' }
};

function HighlightMatch({ text = '', query = '', isDark }) {
  if (!query || !text) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <mark className={`rounded px-0.5 font-bold ${isDark ? 'bg-emerald-500/30 text-emerald-200' : 'bg-amber-200 text-slate-900'}`}>
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </span>
  );
}

function buildLawyerSuggestions(query, allLawyers, lang) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  const suggestions = [];
  const seen = new Set();

  const push = (item) => {
    const key = `${item.type}::${item.keyValue || item.value}`;
    if (!seen.has(key)) {
      seen.add(key);
      suggestions.push(item);
    }
  };

  // 1. Direct Advocate matches (name, Bar Council roll no, qualification, chamber)
  const matchedAdvocates = [];
  allLawyers.forEach((lawyer) => {
    const nameLower = (lawyer.name || '').toLowerCase();
    const barLower = (lawyer.barCouncilNo || '').toLowerCase();
    const qualLower = (lawyer.qualification || '').toLowerCase();
    const chamberLower = (lawyer.chamberAddress || '').toLowerCase();
    const distLower = (lawyer.district || '').toLowerCase();
    const specHit = (lawyer.specialties || []).some((s) => s.toLowerCase().includes(q));

    let rank = 0;
    if (nameLower.startsWith(q)) rank = 100;
    else if (nameLower.includes(q)) rank = 80;
    else if (barLower.includes(q)) rank = 70;
    else if (specHit) rank = 55;
    else if (distLower.includes(q)) rank = 45;
    else if (qualLower.includes(q) || chamberLower.includes(q)) rank = 35;

    if (rank > 0) {
      matchedAdvocates.push({ lawyer, rank: rank + (lawyer.rating || 0) });
    }
  });

  matchedAdvocates
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 5)
    .forEach(({ lawyer }) => {
      push({
        type: 'advocate',
        label: lawyer.name,
        sublabel: `${lawyer.district || lawyer.division} · ${(lawyer.specialties || []).slice(0, 2).join(', ')} · ★ ${lawyer.rating} · ${lawyer.feeDisplay}`,
        value: lawyer.name,
        keyValue: `adv-${lawyer.id}`,
        lawyerId: lawyer.id,
        initials: lawyer.initials || 'AD',
        verified: lawyer.verified,
        action: { navigateTo: `/lawyers/${lawyer.id}` }
      });
    });

  // 2. Specialty matches (all 30 legal specialties)
  SPECIALTIES_LIST.slice(1).forEach((spec) => {
    if (spec.toLowerCase().includes(q)) {
      const count = allLawyers.filter((l) =>
        (l.specialties || []).some((s) => s.toLowerCase().includes(spec.toLowerCase()))
      ).length;
      push({
        type: 'specialty',
        label: spec,
        sublabel: lang === 'bn'
          ? `${spec} বিশেষজ্ঞ আইনজীবী ফিল্টার করুন (${count} জন)`
          : `Filter advocates specializing in ${spec} (${count} available)`,
        value: spec,
        action: { filterKey: 'specialty', filterValue: spec }
      });
    }
  });

  // 3. District matches (all 64 districts, English + Bangla)
  ALL_64_DISTRICTS.forEach((d) => {
    if (d.name.toLowerCase().includes(q) || (d.nameBn && d.nameBn.includes(query.trim()))) {
      push({
        type: 'district',
        label: lang === 'bn' ? `${d.nameBn} (${d.name})` : `${d.name} District`,
        sublabel: lang === 'bn'
          ? `${d.name} জেলার নিবন্ধিত আইনজীবী দেখুন`
          : `Find enrolled advocates in ${d.name} District`,
        value: d.name,
        action: { filterKey: 'district', filterValue: d.name }
      });
    }
  });

  // 4. Division matches (8 divisions)
  BANGLADESH_DIVISIONS.forEach((div) => {
    if (div.name.toLowerCase().includes(q) || (div.bangla && div.bangla.includes(query.trim()))) {
      push({
        type: 'division',
        label: lang === 'bn' ? `${div.bangla} (${div.name})` : `${div.name} Division`,
        sublabel: lang === 'bn'
          ? `${div.name} বিভাগের সকল আইনজীবী দেখুন`
          : `Show all advocates in ${div.name} Division`,
        value: div.name,
        action: { filterKey: 'division', filterValue: div.name }
      });
    }
  });

  // 5. Court Level matches
  COURT_LEVELS_LIST.forEach((c) => {
    if (c.label.toLowerCase().includes(q) || c.value.toLowerCase().includes(q)) {
      push({
        type: 'court',
        label: c.label,
        sublabel: lang === 'bn'
          ? `${c.label}-এ প্র্যাকটিসরত আইনজীবী`
          : `Advocates practicing at ${c.label}`,
        value: c.value,
        action: { filterKey: 'court', filterValue: c.value }
      });
    }
  });

  // 6. Qualification / Chamber keyword matches
  const qualKeywords = [
    'Barrister-at-Law',
    'Senior Advocate',
    'Dhaka University',
    'Chittagong University',
    'Rajshahi University',
    'Lincoln\'s Inn',
    'Middle Temple',
    'Gray\'s Inn',
    'Inner Temple',
    'S.C.B.B., Ramna',
    'Motijheel'
  ];
  qualKeywords.forEach((kw) => {
    if (kw.toLowerCase().includes(q)) {
      push({
        type: 'qualification',
        label: kw,
        sublabel: lang === 'bn'
          ? `"${kw}" সংশ্লিষ্ট আইনজীবী খুঁজুন`
          : `Search advocates matching "${kw}"`,
        value: kw,
        action: { searchText: kw }
      });
    }
  });

  const ORDER = { advocate: 0, specialty: 1, district: 2, division: 3, court: 4, qualification: 5 };
  suggestions.sort((a, b) => (ORDER[a.type] ?? 9) - (ORDER[b.type] ?? 9));
  return suggestions.slice(0, 10);
}

function AdvocateSuggestionsDropdown({ suggestions, query, activeIdx, onSelect, lang, isDark }) {
  if (!suggestions.length) return null;

  return (
    <div
      className={`absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl shadow-2xl overflow-hidden border ${
        isDark
          ? 'bg-[#071A14] border-emerald-700/60'
          : 'bg-white border-slate-200'
      }`}
      role="listbox"
    >
      {/* Header */}
      <div
        className={`flex items-center justify-between px-4 py-2 border-b ${
          isDark
            ? 'bg-emerald-950/60 border-emerald-800/60'
            : 'bg-slate-50 border-slate-100'
        }`}
      >
        <span
          className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
            isDark ? 'text-emerald-300' : 'text-slate-500'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          {lang === 'bn' ? 'আইনজীবী অনুসন্ধান পরামর্শ' : 'Suggested Advocates & Filters'} ({suggestions.length})
        </span>
        <span className={`hidden sm:inline text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>
          ↑↓ navigate · Enter to select · Esc to close
        </span>
      </div>

      {/* Suggestion Items */}
      <div className="max-h-80 overflow-y-auto">
        {suggestions.map((s, idx) => {
          const cfg = SUGGESTION_TYPE_CONFIG[s.type] || SUGGESTION_TYPE_CONFIG.qualification;
          const isActive = idx === activeIdx;

          return (
            <button
              key={`${s.type}-${s.keyValue || s.value}-${idx}`}
              type="button"
              role="option"
              aria-selected={isActive}
              onMouseDown={(e) => {
                e.preventDefault();
                onSelect(s);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors border-b last:border-0 cursor-pointer ${
                isDark
                  ? `border-emerald-900/40 ${isActive ? 'bg-emerald-900/50' : 'hover:bg-emerald-950/70'}`
                  : `border-slate-100 ${isActive ? 'bg-emerald-50' : 'hover:bg-slate-50'}`
              }`}
            >
              {/* Left Icon or Initials Avatar */}
              {s.type === 'advocate' ? (
                <div className="w-8 h-8 rounded-xl bg-bdGreen-800 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs border border-emerald-600/40">
                  {s.initials}
                </div>
              ) : (
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    isDark ? 'bg-emerald-950/90 border border-emerald-800/60' : 'bg-slate-100'
                  }`}
                >
                  {s.type === 'specialty' && <Briefcase className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />}
                  {s.type === 'district' && <MapPin className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />}
                  {s.type === 'division' && <Layers className={`w-4 h-4 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />}
                  {s.type === 'court' && <Scale className={`w-4 h-4 ${isDark ? 'text-teal-400' : 'text-teal-600'}`} />}
                  {s.type === 'qualification' && <GraduationCap className={`w-4 h-4 ${isDark ? 'text-slate-300' : 'text-slate-600'}`} />}
                </div>
              )}

              {/* Label + Sublabel */}
              <div className="flex-1 min-w-0">
                <div className={`text-xs sm:text-sm font-semibold truncate flex items-center gap-1.5 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  <HighlightMatch text={s.label} query={query} isDark={isDark} />
                  {s.type === 'advocate' && s.verified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  )}
                </div>
                {s.sublabel && (
                  <div className={`text-[11px] truncate mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {s.sublabel}
                  </div>
                )}
              </div>

              {/* Type Badge */}
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${isDark ? cfg.darkCls : cfg.cls}`}>
                {lang === 'bn' ? cfg.labelBn : cfg.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div
        className={`px-4 py-2 border-t text-[10px] flex items-center justify-between ${
          isDark
            ? 'bg-emerald-950/60 border-emerald-800/60 text-slate-400'
            : 'bg-slate-50 border-slate-100 text-slate-400'
        }`}
      >
        <span>
          {lang === 'bn'
            ? 'আইনজীবীর প্রোফাইল দেখতে বা ফিল্টার করতে ক্লিক করুন'
            : 'Click an advocate to view profile, or select a filter to narrow results'}
        </span>
        <ChevronRight className="w-3.5 h-3.5 opacity-60" />
      </div>
    </div>
  );
}

export default function LawyersPage() {
  const { lang, t } = useLanguage();
  const { savedLawyers, toggleLawyerBookmark } = useBookmarks();
  const { isDark } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [lawyers, setLawyers] = useState([]);
  const [allLawyersPool, setAllLawyersPool] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentSpecialty = searchParams.get('specialty') || 'All Specialties';
  const currentDivision = searchParams.get('division') || 'All Locations';
  const currentDistrict = searchParams.get('district') || '';
  const currentCourt = searchParams.get('court') || 'All Court Levels';
  const currentSort = searchParams.get('sortBy') || 'top-rated';
  const currentSearch = searchParams.get('search') || '';

  const [searchInput, setSearchInput] = useState(currentSearch);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const searchBoxRef = useRef(null);

  // Sync search input when URL search param changes
  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

  // Fetch full pool of advocates once for instant autocomplete suggestions across all 300 lawyers
  useEffect(() => {
    api.getLawyers({ sortBy: 'top-rated' })
      .then((res) => {
        if (res.success && Array.isArray(res.lawyers)) {
          setAllLawyersPool(res.lawyers);
        }
      })
      .catch(() => {});
  }, []);

  // Close suggestion dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setActiveSuggestionIdx(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Build real-time autocomplete suggestions
  const suggestions = useMemo(() => {
    const pool = allLawyersPool.length > 0 ? allLawyersPool : lawyers;
    return buildLawyerSuggestions(searchInput, pool, lang);
  }, [searchInput, allLawyersPool, lawyers, lang]);

  useEffect(() => {
    setLoading(true);
    api.getLawyers({
      specialty: currentSpecialty,
      division: currentDivision,
      district: currentDistrict,
      court: currentCourt,
      sortBy: currentSort,
      search: currentSearch
    }).then(res => {
      if (res.success) setLawyers(res.lawyers);
    }).catch(err => {
      console.error('Failed to load lawyers:', err);
    }).finally(() => {
      setLoading(false);
    });
  }, [currentSpecialty, currentDivision, currentDistrict, currentCourt, currentSort, currentSearch]);

  const handleSelectSuggestion = useCallback((suggestion) => {
    setDropdownOpen(false);
    setActiveSuggestionIdx(-1);

    if (suggestion.action?.navigateTo) {
      navigate(suggestion.action.navigateTo);
      return;
    }

    const params = new URLSearchParams(searchParams);
    if (suggestion.action?.filterKey) {
      params.set(suggestion.action.filterKey, suggestion.action.filterValue);
      params.delete('search');
      setSearchInput('');
      setSearchParams(params);
      return;
    }

    if (suggestion.action?.searchText) {
      setSearchInput(suggestion.action.searchText);
      params.set('search', suggestion.action.searchText);
      setSearchParams(params);
    }
  }, [navigate, searchParams, setSearchParams]);

  const handleSearchKeyDown = (e) => {
    if (!dropdownOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestionIdx((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIdx((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter' && activeSuggestionIdx >= 0 && suggestions[activeSuggestionIdx]) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[activeSuggestionIdx]);
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
      setActiveSuggestionIdx(-1);
    }
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setDropdownOpen(false);
    setActiveSuggestionIdx(-1);
    const params = new URLSearchParams(searchParams);
    params.delete('search');
    setSearchParams(params);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setDropdownOpen(false);
    setActiveSuggestionIdx(-1);
    const params = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      params.set('search', searchInput.trim());
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const handleFilterChange = (key, val) => {
    const params = new URLSearchParams(searchParams);
    if (!val || val.startsWith('All') || val === 'all') {
      params.delete(key);
    } else {
      params.set(key, val);
    }
    setSearchParams(params);
  };

  const handleClearAreaFilters = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('district');
    params.delete('division');
    params.delete('court');
    setSearchParams(params);
  };

  const specialtiesList = SPECIALTIES_LIST;
  const divisionsList = DIVISIONS_LIST;

  const hasAreaFilter = Boolean(currentDistrict || (currentDivision && currentDivision !== 'All Locations') || (currentCourt && currentCourt !== 'All Court Levels'));

  return (
    <div className="min-h-screen bg-[#F8FAF9] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-bdGreen-800 uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4 text-bdGreen-700" />
              <span>{lang === 'bn' ? 'বাংলাদেশ বার কাউন্সিল সনদপ্রাপ্ত আইনজীবী ডিরেক্টরি' : 'Bangladesh Bar Council Verified Directory'}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              {t('lawyersTitle')}
            </h1>
            <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
              {t('lawyersSubtitle')}
            </p>
          </div>

          <Link
            to="/courts"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-bdGreen-900 border border-emerald-200/80 rounded-xl text-xs font-bold transition-all shrink-0 self-start md:self-auto shadow-2xs"
          >
            <Building2 className="w-4 h-4 text-bdGreen-800" />
            <span>{lang === 'bn' ? 'আদালত ও বিচারিক অধিক্ষেত্র ডিরেক্টরি' : 'Bangladesh Courts Directory'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Filter Controls Card */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs mb-8 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div ref={searchBoxRef} className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchInput}
                onFocus={() => {
                  if (searchInput.trim().length > 0) setDropdownOpen(true);
                }}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchInput(val);
                  setDropdownOpen(val.trim().length > 0);
                  setActiveSuggestionIdx(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder={lang === 'bn' ? 'আইনজীবীর নাম, চেম্বার, জেলা বা ডিগ্রি দিয়ে খুঁজুন...' : 'Search advocate by name, chamber, district, or qualification...'}
                autoComplete="off"
                role="combobox"
                aria-expanded={dropdownOpen && suggestions.length > 0}
                aria-autocomplete="list"
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-bdGreen-800 text-sm"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {dropdownOpen && suggestions.length > 0 && (
                <AdvocateSuggestionsDropdown
                  suggestions={suggestions}
                  query={searchInput.trim()}
                  activeIdx={activeSuggestionIdx}
                  onSelect={handleSelectSuggestion}
                  lang={lang}
                  isDark={isDark}
                />
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-bdGreen-800 hover:bg-bdGreen-700 text-white font-semibold rounded-xl text-sm transition-colors shrink-0"
            >
              {lang === 'bn' ? 'খুঁজুন' : 'Search'}
            </button>
          </form>



          {/* Dropdown Filters (Specialty, Division, 64 Districts, Court Level, Sort) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                {lang === 'bn' ? 'বিশেষজ্ঞতা:' : 'Specialization:'}
              </label>
              <select
                value={currentSpecialty}
                onChange={(e) => handleFilterChange('specialty', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 font-medium focus:outline-none focus:border-bdGreen-800"
              >
                {specialtiesList.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                {lang === 'bn' ? 'প্রশাসনিক বিভাগ:' : 'Division / Region:'}
              </label>
              <select
                value={currentDivision}
                onChange={(e) => handleFilterChange('division', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 font-medium focus:outline-none focus:border-bdGreen-800"
              >
                {divisionsList.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                {lang === 'bn' ? 'জেলা (৬৪ জেলা):' : 'District (All 64):'}
              </label>
              <select
                value={currentDistrict || 'All Districts'}
                onChange={(e) => handleFilterChange('district', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 font-medium focus:outline-none focus:border-bdGreen-800"
              >
                <option value="All Districts">{lang === 'bn' ? '— সকল জেলা —' : '— All Districts —'}</option>
                {ALL_64_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {lang === 'bn' ? `${d.nameBn} (${d.name})` : d.name}
                  </option>
                ))}
              </select>



            </div>

            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                {lang === 'bn' ? 'আদালতের স্তর:' : 'Court Level:'}
              </label>
              <select
                value={currentCourt}
                onChange={(e) => handleFilterChange('court', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 font-medium focus:outline-none focus:border-bdGreen-800"
              >
                <option value="All Court Levels">All Court Levels</option>
                <option value="Supreme Court">Supreme Court (High Court Division)</option>
                <option value="District">District & Sessions Judge Court</option>
                <option value="Cyber">Cyber Tribunal</option>
                <option value="Labour">Labour Court</option>
              </select>
            </div>




            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                {lang === 'bn' ? 'সর্ট করুন:' : 'Sort By:'}
              </label>
              <select
                value={currentSort}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-800 font-medium focus:outline-none focus:border-bdGreen-800"
              >
                <option value="top-rated">Top Rated</option>
                <option value="most-experienced">Most Experienced</option>
                <option value="lowest-fee">Lowest Consultation Fee</option>
                <option value="most-reviews">Most Client Reviews</option>
              </select>
            </div>
          </div>
        </div>




        {/* ACTIVE SELECTED AREA FILTER BANNER */}
        {hasAreaFilter && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-bdGreen-800 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                <MapPin className="w-4 h-4 text-emerald-300" />
              </div>
              <div>
                <p className="text-xs font-bold text-bdGreen-950">
                  {lang === 'bn' ? 'নির্বাচিত এলাকার আইনজীবীগণ' : 'Advocates in Selected Jurisdiction'}
                </p>
                <p className="text-xs text-slate-600">
                  {lang === 'bn'
                    ? `${currentDistrict ? `${currentDistrict} জেলা` : ''} ${currentDivision && currentDivision !== 'All Locations' ? `(${currentDivision} বিভাগ)` : ''} অধিক্ষেত্রে সনদপ্রাপ্ত বিজ্ঞ আইনজীবীগণ প্রদর্শিত হচ্ছে (মোট ${lawyers.length} জন)`
                    : `Showing verified enrolled advocates for ${currentDistrict ? `${currentDistrict} District` : ''} ${currentDivision && currentDivision !== 'All Locations' ? `(${currentDivision} Division)` : ''} (${lawyers.length} advocates available)`}
                </p>
              </div>
            </div>
            <button
              onClick={handleClearAreaFilters}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all shrink-0 self-start sm:self-auto shadow-2xs"
            >
              {lang === 'bn' ? 'সকল এলাকার আইনজীবী দেখুন' : 'Show All Areas'}
            </button>
          </div>
        )}



        {/* Directory Listing Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-slate-200/60 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : lawyers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lawyers.map((lawyer) => {
              const isSaved = savedLawyers.includes(Number(lawyer.id));

              return (
                <div
                  key={lawyer.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-bdGreen-800 text-white font-bold text-base flex items-center justify-center shrink-0 shadow-xs">
                          {lawyer.initials}
                        </div>
                        <div>


                          <div className="flex items-center gap-1.5">
                            <h2 className="font-bold text-base text-slate-900 leading-tight">
                              <Link to={`/lawyers/${lawyer.id}`} className="hover:text-bdGreen-800">
                                {lawyer.name}
                              </Link>
                            </h2>
                            {lawyer.verified && (
                              <span title="Bar Council Verified">
                                <ShieldCheck className="w-4 h-4 text-bdGreen-600 shrink-0" />
                              </span>
                            )}
                          </div>

                          {/* District & Division badge */}
                          <div className="flex items-center gap-1 mt-1 text-[11px] font-semibold text-bdGreen-900">
                            <MapPin className="w-3 h-3 text-bdRed-500 shrink-0" />
                            <span>{lawyer.district ? `${lawyer.district} District` : lawyer.division}</span>
                            <span className="text-slate-400">·</span>
                            <span className="text-slate-500 font-normal line-clamp-1">{lawyer.division}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleLawyerBookmark(lawyer.id)}
                        className={`p-1.5 rounded-lg transition-colors ${isSaved ? 'text-bdRed-600 bg-rose-50' : 'text-slate-400 hover:text-slate-700'
                          }`}
                        title="Bookmark advocate"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Bar Registration Badge */}
                    <div className="flex items-center justify-between text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 mb-3">
                      <span>Roll: <strong>{lawyer.barCouncilNo}</strong></span>
                      <span>{lawyer.experienceYears} Years Exp</span>
                    </div>

                    {/* Court Level */}
                    <p className="text-[11px] text-slate-600 font-medium mb-3 bg-slate-50 p-2 rounded-xl border border-slate-100 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-bdGreen-800 shrink-0" />
                      <span className="line-clamp-1">{lawyer.courtLevel}</span>
                    </p>

                    {/* Bio */}
                    <p className="text-xs text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                      {lawyer.bio}
                    </p>

                    {/* Specialties */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {lawyer.specialties?.map((spec, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>



                    {/* Chamber Address */}
                    <p className="text-[11px] text-slate-500 flex items-start gap-1.5 mb-4 line-clamp-2">
                      <MapPin className="w-3.5 h-3.5 text-bdRed-500 shrink-0 mt-0.5" />
                      <span>{lawyer.chamberAddress}</span>
                    </p>

                    {/* Ratings & Success metrics */}
                    <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 text-xs text-slate-700 mb-4">
                      <div>
                        <span className="text-slate-400 text-[10px] block">Client Rating:</span>
                        <strong className="text-emerald-700">★ {lawyer.rating} ({lawyer.reviewsCount})</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px] block">Response Time:</span>
                        <strong className="text-slate-800">{lawyer.responseTime || '< 1 hour'}</strong>
                      </div>
                    </div>
                  </div>



                  {/* Card Bottom: Fees & Booking */}
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Consultation:</span>
                        <span className="font-bold text-lg text-bdGreen-900">{lawyer.feeDisplay}</span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-bdGreen-700" />
                        <span>Enrolled Advocate</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to={`/lawyers/${lawyer.id}`}
                        className="py-2.5 text-center bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
                      >
                        View Profile
                      </Link>
                      <Link
                        to={`/booking/${lawyer.id}`}
                        className="py-2.5 text-center bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs"
                      >
                        Book Slot
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
            <User className="w-12 h-12 mx-auto text-slate-300 stroke-[1.5]" />
            <h3 className="text-base font-bold text-slate-800">No advocates matched the selected criteria</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Try choosing "All Specialties" or "All Districts" to view all enrolled Bar Council advocates.
            </p>
            {hasAreaFilter && (
              <button
                onClick={handleClearAreaFilters}
                className="mt-3 px-4 py-2 bg-bdGreen-800 text-white rounded-xl text-xs font-bold"
              >
                Show All Bangladesh Advocates
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
