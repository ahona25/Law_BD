import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Scale,
  Search,
  Bookmark,
  ArrowRight,
  ShieldAlert,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  X,
  SlidersHorizontal,
  BookOpen,
  Gavel,
  Tag,
  Folder,
  FileText,
  Hash,
  TrendingUp
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarkContext';
import { ALL_30_LEGAL_CATEGORIES } from '../data/categoriesData';
import { api } from '../services/api';
import SequentialSidebar from '../components/SequentialSidebar';

// ─── Status options config ─────────────────────────────────────────────────
const STATUS_OPTIONS = [
  {
    value: 'all',
    label: 'All Legal Status',
    label_bn: 'সকল আইনি অবস্থা',
    color: 'text-slate-600',
    dot: 'bg-slate-400',
    desc: 'Show every statute regardless of status'
  },
  {
    value: 'current',
    label: 'Current / Enacted',
    label_bn: 'বর্তমান / কার্যকর আইন',
    color: 'text-emerald-700',
    dot: 'bg-emerald-500',
    desc: 'Laws actively in force today'
  },
  {
    value: 'amended',
    label: 'Amended',
    label_bn: 'সংশোধিত আইন',
    color: 'text-amber-700',
    dot: 'bg-amber-500',
    desc: 'Laws that have been modified since enactment'
  },
  {
    value: 'repealed',
    label: 'Repealed',
    label_bn: 'বাতিল আইন',
    color: 'text-rose-700',
    dot: 'bg-rose-500',
    desc: 'Laws no longer in force'
  },
];

// ─── Status Badge ──────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const map = {
    current: 'bg-emerald-100 text-emerald-800',
    active: 'bg-emerald-100 text-emerald-800',
    enacted: 'bg-emerald-100 text-emerald-800',
    amended: 'bg-amber-100 text-amber-800',
    repealed: 'bg-rose-100 text-rose-800',
  };
  const cls = map[(status || 'current').toLowerCase()] || 'bg-slate-100 text-slate-700';
  return (
    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded tracking-wide ${cls}`}>
      {status || 'current'}
    </span>
  );
}

// ─── Custom Status Dropdown ────────────────────────────────────────────────
function StatusDropdown({ value, onChange, lang }) {
  const [open, setOpen] = useState(false);
  const selected = STATUS_OPTIONS.find(o => o.value === value) || STATUS_OPTIONS[0];

  const handleSelect = (val) => {
    onChange(val);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white
                   text-xs font-semibold text-slate-700 hover:border-bdGreen-800 focus:outline-none
                   focus:border-bdGreen-800 transition-colors shadow-xs min-w-[180px] justify-between
                   dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${selected.dot} shrink-0`} />
          <span>{lang === 'bn' ? selected.label_bn : selected.label}</span>
        </span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          {/* Overlay to close on outside click */}
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div
            role="listbox"
            className="absolute right-0 top-full mt-1 z-30 bg-white dark:bg-slate-800 border
                       border-slate-200 dark:border-slate-600 rounded-2xl shadow-xl overflow-hidden
                       min-w-[220px]"
          >
            {STATUS_OPTIONS.map(opt => {
              const isActive = opt.value === value;
              return (
                <button
                  key={opt.value}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-slate-50
                              dark:hover:bg-slate-700 transition-colors border-b border-slate-100
                              dark:border-slate-700 last:border-0
                              ${isActive ? 'bg-emerald-50 dark:bg-emerald-900/30' : ''}`}
                >
                  <span className={`mt-1 w-2 h-2 rounded-full ${opt.dot} shrink-0`} />
                  <span>
                    <span className={`block text-xs font-bold ${opt.color} dark:brightness-125`}>
                      {lang === 'bn' ? opt.label_bn : opt.label}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5 dark:text-slate-500">
                      {opt.desc}
                    </span>
                  </span>
                  {isActive && (
                    <span className="ml-auto text-bdGreen-800 dark:text-emerald-400 font-bold text-xs">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Icon map for suggestion types ─────────────────────────────────────────
const SUGGESTION_ICONS = {
  law:        <Scale className="w-4 h-4 text-bdGreen-800 dark:text-emerald-400 shrink-0" />,
  category:   <Folder className="w-4 h-4 text-blue-500 shrink-0" />,
  subcategory:<Tag className="w-4 h-4 text-purple-500 shrink-0" />,
  keyword:    <Hash className="w-4 h-4 text-amber-500 shrink-0" />,
  act:        <BookOpen className="w-4 h-4 text-teal-500 shrink-0" />,
  snippet:    <FileText className="w-4 h-4 text-slate-400 shrink-0" />,
};

const TYPE_LABEL = {
  law:        { text: 'Law',       cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
  category:   { text: 'Domain',   cls: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  subcategory:{ text: 'Incident', cls: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' },
  keyword:    { text: 'Keyword',  cls: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  act:        { text: 'Act',      cls: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300' },
  snippet:    { text: 'Match',    cls: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300' },
};

// ─── Highlight matching characters ─────────────────────────────────────────
function Highlight({ text = '', query = '' }) {
  if (!query || !text) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <mark className="bg-amber-200 dark:bg-amber-700/60 text-inherit rounded px-0.5">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </span>
  );
}

// ─── Suggestion Dropdown ────────────────────────────────────────────────────
function SearchSuggestions({ suggestions, query, onSelect, activeIdx, lang }) {
  if (!suggestions.length) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white dark:bg-slate-800
                 border border-slate-200 dark:border-slate-600 rounded-2xl shadow-2xl
                 overflow-hidden"
      role="listbox"
      aria-label="Search suggestions"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-700/60
                      border-b border-slate-100 dark:border-slate-600">
        <span className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          <TrendingUp className="w-3 h-3" />
          {lang === 'bn' ? 'পরামর্শ' : 'Suggestions'} ({suggestions.length})
        </span>
        <span className="text-[10px] text-slate-400 dark:text-slate-500">
          ↑↓ navigate · Enter to select · Esc to close
        </span>
      </div>

      {/* Suggestion rows */}
      {suggestions.map((s, idx) => {
        const { text: typeText, cls: typeCls } = TYPE_LABEL[s.type] || TYPE_LABEL.snippet;
        const isActive = idx === activeIdx;
        return (
          <button
            key={`${s.type}-${s.value}-${idx}`}
            role="option"
            aria-selected={isActive}
            onClick={() => onSelect(s)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                        border-b border-slate-50 dark:border-slate-700/50 last:border-0
                        ${isActive
                          ? 'bg-emerald-50 dark:bg-emerald-900/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-700/40'}`}
          >
            {/* Icon */}
            <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center
                            justify-center shrink-0">
              {SUGGESTION_ICONS[s.type]}
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                <Highlight text={s.label} query={query} />
              </div>
              {s.sublabel && (
                <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                  {s.sublabel}
                </div>
              )}
            </div>

            {/* Type badge */}
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${typeCls}`}>
              {typeText}
            </span>
          </button>
        );
      })}

      {/* Footer hint */}
      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-700/60 border-t border-slate-100
                      dark:border-slate-700 text-[10px] text-slate-400 dark:text-slate-500">
        {lang === 'bn'
          ? 'Enter চাপুন বা উপরের যেকোনো পরামর্শ ক্লিক করুন'
          : 'Press Enter to search all results, or click a suggestion above'}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function LawsPage() {
  const { lang } = useLanguage();
  const { savedLaws, toggleLawBookmark } = useBookmarks();
  const [searchParams, setSearchParams] = useSearchParams();

  const [laws, setLaws] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // ── Autocomplete state ──────────────────────────────────────────────────
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [suggestLoading, setSuggestLoading] = useState(false);
  const suggestTimer = useRef(null);
  const searchBoxRef = useRef(null);
  const suggestRef = useRef(null);

  const currentCategory   = searchParams.get('category')    || 'all';
  const currentSubcategory = searchParams.get('subcategory') || '';
  const currentSearch     = searchParams.get('q')           || '';
  const currentStatus     = searchParams.get('status')      || 'all';

  const [searchInput, setSearchInput] = useState(currentSearch);

  // Sync local input if URL param changes from outside (e.g. sidebar click)
  useEffect(() => { setSearchInput(currentSearch); setShowSuggestions(false); }, [currentSearch]);

  // ── Close suggestions on outside click ─────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if (
        searchBoxRef.current && !searchBoxRef.current.contains(e.target) &&
        suggestRef.current   && !suggestRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
        setActiveIdx(-1);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // ── Debounced suggestion fetch ─────────────────────────────────────────
  const fetchSuggestions = useCallback((val) => {
    clearTimeout(suggestTimer.current);
    if (val.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    setSuggestLoading(true);
    suggestTimer.current = setTimeout(async () => {
      try {
        const res = await api.suggestLaws(val.trim());
        if (res.success) {
          setSuggestions(res.suggestions || []);
          setShowSuggestions((res.suggestions || []).length > 0);
          setActiveIdx(-1);
        }
      } catch {
        setSuggestions([]);
      } finally {
        setSuggestLoading(false);
      }
    }, 220);
  }, []);

  // ── Handle suggestion selection ─────────────────────────────────────────
  const handleSuggestionSelect = useCallback((s) => {
    setShowSuggestions(false);
    setActiveIdx(-1);
    const params = new URLSearchParams(searchParams);

    if (s.type === 'category' && s.categoryId) {
      const p = new URLSearchParams();
      if (currentStatus !== 'all') p.set('status', currentStatus);
      p.set('category', s.categoryId);
      setSearchParams(p);
      setSearchInput('');
    } else if (s.type === 'subcategory' && s.categoryId) {
      const p = new URLSearchParams();
      if (currentStatus !== 'all') p.set('status', currentStatus);
      p.set('category', s.categoryId);
      p.set('subcategory', s.value);
      setSearchParams(p);
      setSearchInput('');
    } else if ((s.type === 'law' || s.type === 'act' || s.type === 'snippet') && s.lawId) {
      setSearchInput(s.label);
      params.set('q', s.label);
      setSearchParams(params);
    } else {
      setSearchInput(s.value);
      params.set('q', s.value);
      setSearchParams(params);
    }
  }, [searchParams, currentStatus, setSearchParams]);

  // ── Keyboard navigation ─────────────────────────────────────────────────
  const handleKeyDown = useCallback((e) => {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(i - 1, -1));
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      handleSuggestionSelect(suggestions[activeIdx]);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setActiveIdx(-1);
    }
  }, [showSuggestions, suggestions, activeIdx, handleSuggestionSelect]);

  // ── Fetch laws whenever any filter changes ──────────────────────────────
  useEffect(() => {
    setLoading(true);
    api.getLaws({
      q: currentSearch,
      category: currentCategory,
      subcategory: currentSubcategory,
      status: currentStatus
    })
      .then(res => { if (res.success) setLaws(res.laws); })
      .catch(err => { console.error('Failed to load laws:', err); setLaws([]); })
      .finally(() => setLoading(false));
  }, [currentCategory, currentSubcategory, currentSearch, currentStatus]);

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleSearch = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    setActiveIdx(-1);
    const params = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      params.set('q', searchInput.trim());
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  const handleCategorySelect = useCallback((catId, subcategory = null) => {
    const params = new URLSearchParams();
    // Preserve status filter when switching categories
    if (currentStatus && currentStatus !== 'all') params.set('status', currentStatus);
    if (catId && catId !== 'all') params.set('category', catId);
    if (subcategory) params.set('subcategory', subcategory);
    setSearchParams(params);
  }, [currentStatus, setSearchParams]);

  const handleStatusChange = useCallback((status) => {
    const params = new URLSearchParams(searchParams);
    if (status === 'all') {
      params.delete('status');
    } else {
      params.set('status', status);
    }
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const clearAllFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const removeFilter = (key) => {
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    if (key === 'q') setSearchInput('');
    setSearchParams(params);
  };

  const matchedCategoryObj = ALL_30_LEGAL_CATEGORIES.find(c => c.id === currentCategory);
  const selectedStatusObj  = STATUS_OPTIONS.find(o => o.value === currentStatus) || STATUS_OPTIONS[0];

  // Build active-filter pill list
  const activeFilters = [];
  if (currentCategory !== 'all')
    activeFilters.push({ key: 'category', label: matchedCategoryObj?.name || currentCategory });
  if (currentSubcategory)
    activeFilters.push({ key: 'subcategory', label: `Incident: ${currentSubcategory}` });
  if (currentSearch)
    activeFilters.push({ key: 'q', label: `Search: "${currentSearch}"` });
  if (currentStatus !== 'all')
    activeFilters.push({ key: 'status', label: selectedStatusObj.label });

  return (
    <div className="min-h-screen bg-[#F8FAF9] dark:bg-slate-900 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Page Header ─────────────────────────────────────────────── */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-bdGreen-800 dark:text-emerald-400 uppercase tracking-wider mb-1.5">
              <Scale className="w-4 h-4" />
              <span>{lang === 'bn' ? 'বাংলাদেশ কোড আইন সংগ্রহশালা' : 'Official Bangladesh Law Library'}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {lang === 'bn' ? 'বাংলাদেশের আইন ও বিধিমালার পূর্ণাঙ্গ লাইব্রেরি' : 'Comprehensive Bangladesh Legal Repository'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Explore official acts, ordinances, constitutional provisions, penalties, and procedural timelines organized across 30 legal domains.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSidebarExpanded(!sidebarExpanded)}
              className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800
                         border border-slate-200 dark:border-slate-600 hover:border-emerald-500
                         text-slate-700 dark:text-slate-200 text-xs font-bold transition-all shadow-xs"
            >
              {sidebarExpanded
                ? <PanelLeftClose className="w-4 h-4 text-bdGreen-800 dark:text-emerald-400" />
                : <PanelLeftOpen  className="w-4 h-4 text-bdGreen-800 dark:text-emerald-400" />}
              <span>{sidebarExpanded ? 'Hide 30 Sidebar' : 'Show 30 Sidebar'}</span>
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bdGreen-800 text-white text-xs font-bold"
            >
              <Layers className="w-4 h-4" />
              <span>30 Domains (1-30)</span>
            </button>
          </div>
        </div>

        {/* ── Master Layout ───────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Sequential Sidebar */}
          {sidebarExpanded && (
            <div className="hidden lg:block lg:col-span-4 sticky top-28 h-[calc(100vh-140px)]">
              <SequentialSidebar
                embedded={true}
                activeCategoryId={currentCategory}
                onSelectCategory={handleCategorySelect}
              />
            </div>
          )}

          {/* Right: Search + Filter + Results */}
          <div className={`${sidebarExpanded ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-5`}>

            {/* ── Search & Filter Bar ──────────────────────────────────── */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 sm:p-5 border border-slate-200
                            dark:border-slate-700 shadow-xs space-y-4">

              {/* Row 1: Search input + button */}
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1" ref={searchBoxRef}>
                  {/* Search icon or spinner */}
                  {suggestLoading
                    ? <div className="w-5 h-5 border-2 border-bdGreen-800 border-t-transparent rounded-full animate-spin absolute left-3.5 top-1/2 -translate-y-1/2" />
                    : <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  }
                  <input
                    ref={searchBoxRef}
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      fetchSuggestions(e.target.value);
                    }}
                    onFocus={() => {
                      if (searchInput.trim().length >= 2 && suggestions.length > 0) {
                        setShowSuggestions(true);
                      }
                    }}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    placeholder={
                      lang === 'bn'
                        ? 'আইনের নাম, ধারা বা ঘটনা দিয়ে খুঁজুন (যেমন: medical, জমি, cheque, bail)...'
                        : 'Search by law name, section, keyword or incident (e.g. medical, land, cheque, bail)...'
                    }
                    className="w-full pl-11 pr-10 py-3 rounded-2xl border border-slate-200 dark:border-slate-600
                               bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400
                               focus:outline-none focus:border-bdGreen-800 dark:focus:border-emerald-500 text-xs sm:text-sm transition-colors"
                    aria-autocomplete="list"
                    aria-expanded={showSuggestions}
                    aria-controls="law-suggestions"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setSuggestions([]);
                        setShowSuggestions(false);
                        removeFilter('q');
                      }}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}

                  {/* ── Autocomplete Suggestions Dropdown ─────────────── */}
                  {showSuggestions && (
                    <div ref={suggestRef} id="law-suggestions">
                      <SearchSuggestions
                        suggestions={suggestions}
                        query={searchInput}
                        onSelect={handleSuggestionSelect}
                        activeIdx={activeIdx}
                        lang={lang}
                      />
                    </div>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-bdGreen-800 hover:bg-bdGreen-700 text-white font-bold rounded-2xl
                             text-xs sm:text-sm transition-colors shrink-0 shadow-xs"
                >
                  {lang === 'bn' ? 'অনুসন্ধান' : 'Search'}
                </button>
              </form>

              {/* Row 2: Active filter pills + Status dropdown */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3
                              border-t border-slate-100 dark:border-slate-700 text-xs">

                {/* Active filter pills */}
                <div className="flex flex-wrap items-center gap-2 min-h-[28px]">
                  <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500 font-semibold">
                    <SlidersHorizontal className="w-3 h-3" />
                    {lang === 'bn' ? 'সক্রিয় ফিল্টার:' : 'Active Filters:'}
                  </span>

                  {activeFilters.length === 0 ? (
                    <span className="text-slate-400 dark:text-slate-500 italic">
                      {lang === 'bn' ? 'সমস্ত ৩০টি আইনি ডোমেইন দেখাচ্ছে' : 'Showing all 30 legal domains'}
                    </span>
                  ) : (
                    <>
                      {activeFilters.map(f => (
                        <span
                          key={f.key}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold
                            ${f.key === 'category' ? 'bg-emerald-100 dark:bg-emerald-900/40 text-bdGreen-900 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700'
                            : f.key === 'status'   ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-700'
                            : f.key === 'q'        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
                            :                        'bg-rose-50 dark:bg-rose-900/30 text-bdRed-700 dark:text-rose-300 border border-rose-200 dark:border-rose-700'}`}
                        >
                          <span>{f.label}</span>
                          <button
                            onClick={() => removeFilter(f.key)}
                            className="hover:text-red-600 ml-0.5 leading-none"
                            aria-label={`Remove ${f.key} filter`}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                      <button
                        onClick={clearAllFilters}
                        className="text-slate-400 dark:text-slate-500 hover:text-bdRed-600 dark:hover:text-rose-400 text-[10px] font-semibold underline underline-offset-2 ml-1"
                      >
                        {lang === 'bn' ? 'সব মুছুন' : 'Clear all'}
                      </button>
                    </>
                  )}
                </div>

                {/* ── Status Dropdown ─────────────────────────────────── */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-400 dark:text-slate-500 font-semibold hidden sm:block">
                    {lang === 'bn' ? 'অবস্থা:' : 'Status:'}
                  </span>
                  <StatusDropdown
                    value={currentStatus}
                    onChange={handleStatusChange}
                    lang={lang}
                  />
                </div>
              </div>
            </div>

            {/* ── Category Domain Banner ───────────────────────────────── */}
            {matchedCategoryObj && (
              <div className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-emerald-200
                              dark:border-emerald-700/50 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-bdGreen-800 text-white">
                      Jurisdiction #{String(matchedCategoryObj.seq).padStart(2, '0')}
                    </span>
                    <h2 className="font-bold text-base text-slate-900 dark:text-white">
                      {matchedCategoryObj.name} ({matchedCategoryObj.bangla})
                    </h2>
                  </div>
                  <button onClick={clearAllFilters} className="text-xs text-bdRed-600 font-bold hover:underline">
                    Reset to All
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  <strong>Primary Statute:</strong> {matchedCategoryObj.primaryAct}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {matchedCategoryObj.subcategories.map((sub, sIdx) => {
                    const isSubSelected = currentSubcategory === sub;
                    return (
                      <button
                        key={sIdx}
                        onClick={() => handleCategorySelect(matchedCategoryObj.id, isSubSelected ? null : sub)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all
                          ${isSubSelected
                            ? 'bg-bdRed-500 text-white shadow-xs'
                            : 'bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-slate-700 dark:text-slate-300'}`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Results Count Bar ────────────────────────────────────── */}
            {!loading && (
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
                <span className="font-semibold">
                  {laws.length === 0
                    ? (lang === 'bn' ? 'কোনো আইন পাওয়া যায়নি' : 'No results found')
                    : lang === 'bn'
                      ? `${laws.length}টি আইন পাওয়া গেছে`
                      : `${laws.length} statute${laws.length !== 1 ? 's' : ''} found`}
                </span>
                {currentStatus !== 'all' && (
                  <span className={`flex items-center gap-1.5 font-semibold ${selectedStatusObj.color}`}>
                    <span className={`w-2 h-2 rounded-full ${selectedStatusObj.dot}`} />
                    {lang === 'bn' ? selectedStatusObj.label_bn : selectedStatusObj.label}
                  </span>
                )}
              </div>
            )}

            {/* ── Laws Grid ───────────────────────────────────────────── */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-72 bg-slate-200/60 dark:bg-slate-700/40 animate-pulse rounded-3xl" />
                ))}
              </div>
            ) : laws.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {laws.map(law => {
                  const isSaved = savedLaws.includes(law.id);
                  return (
                    <div
                      key={law.id}
                      className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200
                                 dark:border-slate-700 shadow-xs hover:shadow-md transition-all flex flex-col justify-between
                                 hover:border-emerald-200 dark:hover:border-emerald-700/50"
                    >
                      <div>
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-50
                                             dark:bg-emerald-900/30 text-bdGreen-800 dark:text-emerald-400
                                             border border-emerald-200 dark:border-emerald-700/50">
                              {law.category_label || law.category}
                            </span>
                            <StatusBadge status={law.status} />
                          </div>
                          <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 shrink-0">
                            {law.act_no_year}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="font-bold text-base text-slate-900 dark:text-white mb-2 leading-snug">
                          <Link
                            to={`/laws/${law.id}`}
                            className="hover:text-bdGreen-800 dark:hover:text-emerald-400 transition-colors"
                          >
                            {lang === 'bn' ? law.bangla_title || law.title : law.title}
                          </Link>
                        </h2>

                        {/* Acts */}
                        {law.acts?.length > 0 && (
                          <div className="mb-3 text-[11px] font-mono text-slate-500 dark:text-slate-400
                                          bg-slate-50 dark:bg-slate-700/50 px-2.5 py-1.5 rounded-xl
                                          border border-slate-100 dark:border-slate-600 flex items-start gap-1.5">
                            <BookOpen className="w-3 h-3 mt-0.5 shrink-0 text-bdGreen-800 dark:text-emerald-500" />
                            <span className="line-clamp-2">{law.acts.join(' · ')}</span>
                          </div>
                        )}

                        {/* Summary */}
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed mb-4">
                          {lang === 'bn' ? law.simple_summary_bn || law.simple_summary : law.simple_summary}
                        </p>

                        {/* Penalties */}
                        <div className="p-3 rounded-2xl bg-rose-50/60 dark:bg-rose-900/20 border
                                        border-rose-100 dark:border-rose-800/40 text-xs text-slate-700
                                        dark:text-slate-300 mb-4">
                          <strong className="text-bdRed-600 dark:text-rose-400 font-semibold flex items-center gap-1 mb-0.5">
                            <ShieldAlert className="w-3.5 h-3.5" />
                            <span>{lang === 'bn' ? 'আইনি দণ্ড ও শাস্তি:' : 'Statutory Penalties & Remedies:'}</span>
                          </strong>
                          <span className="line-clamp-2">
                            {lang === 'bn' ? law.penalties_bn || law.penalties : law.penalties}
                          </span>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                        <button
                          onClick={() => toggleLawBookmark(law.id)}
                          className={`font-semibold transition-colors ${isSaved
                            ? 'text-bdRed-600 dark:text-rose-400 font-bold'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}
                        >
                          {isSaved ? '★ Bookmarked' : '☆ Save to Bookmarks'}
                        </button>
                        <Link
                          to={`/laws/${law.id}`}
                          className="px-4 py-2 bg-bdGreen-800 hover:bg-bdGreen-700 text-white rounded-xl
                                     font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                        >
                          <span>{lang === 'bn' ? 'পূর্ণাঙ্গ ধারা ও কার্যপ্রণালী' : 'View Sections & Steps'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* ── Empty State ───────────────────────────────────────── */
              <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border
                              border-slate-200 dark:border-slate-700 p-8 space-y-4">
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                    <Gavel className="w-8 h-8 text-slate-300 dark:text-slate-500 stroke-[1.5]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mb-2">
                    {lang === 'bn'
                      ? 'নির্বাচিত মানদণ্ডে কোনো আইন পাওয়া যায়নি'
                      : 'No laws found for selected criteria'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                    {currentStatus !== 'all'
                      ? `No "${selectedStatusObj.label}" laws match your current filters. Try switching to "All Legal Status" or clearing other filters.`
                      : 'Try clearing the category or incident filter, or select one of the 30 domains from the sidebar.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center pt-2">
                  {currentStatus !== 'all' && (
                    <button
                      onClick={() => handleStatusChange('all')}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold transition-colors"
                    >
                      Show All Statuses
                    </button>
                  )}
                  <button
                    onClick={clearAllFilters}
                    className="px-4 py-2 bg-bdGreen-800 hover:bg-bdGreen-700 text-white rounded-xl text-xs font-semibold transition-colors"
                  >
                    {lang === 'bn' ? 'সকল ফিল্টার সাফ করুন' : 'Clear All Filters'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <SequentialSidebar
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeCategoryId={currentCategory}
        onSelectCategory={handleCategorySelect}
      />
    </div>
  );
}
