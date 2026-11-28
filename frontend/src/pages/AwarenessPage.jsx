import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Search,
  ListChecks,
  Bookmark,
  ChevronRight,
  ShieldCheck,
  Scale,
  Lightbulb,
  Sparkles,
  Users,
  PhoneCall,
  Clock,
  X,
  AlertTriangle,
  ExternalLink,
  Lock,
  Filter
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';

const DEFAULT_CATEGORIES = [
  { id: 'Criminal Law', bn: 'ফৌজদারি আইন' },
  { id: 'Civil Law', bn: 'দেওয়ানি আইন' },
  { id: 'Family Law', bn: 'পারিবারিক আইন' },
  { id: 'Land & Property', bn: 'ভূমি ও সম্পত্তি' },
  { id: 'Constitutional Law', bn: 'সাংবিধানিক আইন' },
  { id: 'Cybercrime', bn: 'সাইবার অপরাধ' },
  { id: 'Labour Law', bn: 'শ্রম আইন' },
  { id: 'Consumer Rights', bn: 'ভোক্তা অধিকার' },
  { id: 'Human Rights', bn: 'মানবাধিকার' },
  { id: "Women's Rights", bn: 'নারী ও শিশু অধিকার' }
];

export default function AwarenessPage() {
  const { lang } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const {
    savedTerms,
    savedArticles,
    savedGuides,
    totalAwarenessSaved,
    toggleTermBookmark,
    toggleArticleBookmark,
    toggleGuideBookmark
  } = useBookmarks();

  const [activeTab, setActiveTab] = useState('dictionary'); // 'dictionary' | 'articles' | 'guides' | 'saved'
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [dictionaryTerms, setDictionaryTerms] = useState([]);
  const [articles, setArticles] = useState([]);
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [guestBookmarkNotice, setGuestBookmarkNotice] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getAwarenessCategories().catch(() => ({ success: false })),
      api.getDictionary().catch(() => ({ success: false, terms: [] })),
      api.getArticles().catch(() => ({ success: false, articles: [] })),
      api.getGuides().catch(() => ({ success: false, guides: [] }))
    ])
      .then(([catRes, dictRes, artRes, guideRes]) => {
        if (catRes.success && Array.isArray(catRes.categories) && catRes.categories.length > 0) {
          setCategories(catRes.categories);
        }
        if (dictRes.success && Array.isArray(dictRes.terms)) setDictionaryTerms(dictRes.terms);
        if (artRes.success && Array.isArray(artRes.articles)) setArticles(artRes.articles);
        if (guideRes.success && Array.isArray(guideRes.guides)) setGuides(guideRes.guides);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleBookmarkAction = (e, itemType, itemId) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      setGuestBookmarkNotice(true);
      setTimeout(() => setGuestBookmarkNotice(false), 5000);
      return;
    }
    if (itemType === 'term') toggleTermBookmark(itemId);
    else if (itemType === 'article') toggleArticleBookmark(itemId);
    else if (itemType === 'guide') toggleGuideBookmark(itemId);
  };

  // Unified bilingual search + category filtering
  const filteredTerms = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const raw = searchTerm.trim();
    return dictionaryTerms.filter((t) => {
      const catOk = activeCategory === 'All' || t.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.term?.toLowerCase().includes(q) ||
        t.bangla?.includes(raw) ||
        t.category?.toLowerCase().includes(q) ||
        t.citation?.toLowerCase().includes(q) ||
        t.definition?.toLowerCase().includes(q) ||
        t.definitionBn?.includes(raw) ||
        t.example?.toLowerCase().includes(q) ||
        t.exampleBn?.includes(raw)
      );
    });
  }, [dictionaryTerms, activeCategory, searchTerm]);

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const raw = searchTerm.trim();
    return articles.filter((a) => {
      const catOk = activeCategory === 'All' || a.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        a.title?.toLowerCase().includes(q) ||
        a.bangla_title?.includes(raw) ||
        a.category?.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.excerptBn?.includes(raw) ||
        a.summary?.toLowerCase().includes(q) ||
        a.practicalExample?.toLowerCase().includes(q)
      );
    });
  }, [articles, activeCategory, searchTerm]);

  const filteredGuides = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const raw = searchTerm.trim();
    return guides.filter((g) => {
      const catOk = activeCategory === 'All' || g.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        g.title?.toLowerCase().includes(q) ||
        g.bangla_title?.includes(raw) ||
        g.category?.toLowerCase().includes(q) ||
        g.summary?.toLowerCase().includes(q) ||
        g.summaryBn?.includes(raw) ||
        g.whenToUse?.toLowerCase().includes(q) ||
        g.steps?.some((s) => s.title?.toLowerCase().includes(q) || s.titleBn?.includes(raw))
      );
    });
  }, [guides, activeCategory, searchTerm]);

  const bookmarkedTerms = useMemo(
    () => dictionaryTerms.filter((t) => savedTerms.includes(String(t.id))),
    [dictionaryTerms, savedTerms]
  );
  const bookmarkedArticles = useMemo(
    () => articles.filter((a) => savedArticles.includes(String(a.id))),
    [articles, savedArticles]
  );
  const bookmarkedGuides = useMemo(
    () => guides.filter((g) => savedGuides.includes(String(g.id))),
    [guides, savedGuides]
  );

  const getCategoryLabel = (catId) => {
    const found = categories.find((c) => c.id === catId);
    if (!found) return catId;
    return lang === 'bn' ? found.bn || found.id : found.id;
  };

  return (
    <div className={`min-h-screen py-10 sm:py-12 ${isDark ? 'bg-[#04120D]' : 'bg-[#F8FAF9]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Hero Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-bdGreen-900 via-bdGreen-800 to-bdGreen-950 text-white p-6 sm:p-10 shadow-lg border border-emerald-700/40 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-200 text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5 text-bdRed-400" />
                <span>
                  {lang === 'bn'
                    ? 'নাগরিক আইনি সচেতনতা ও শিক্ষা প্ল্যাটফর্ম'
                    : 'Citizen Legal Education & Empowerment Hub'}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                {lang === 'bn' ? 'আইনি সচেতনতা ও শিক্ষা কেন্দ্র' : 'Legal Awareness & Educational Hub'}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                {lang === 'bn'
                  ? 'সাধারণ মানুষের জন্য সহজ বাংলা ও ইংরেজিতে বাংলাদেশের আইন, নাগরিক অধিকার, বাস্তব উদাহরণ এবং ধাপে ধাপে আইনি গাইড — সরকারি আইনি সূত্রসহ।'
                  : 'Understand Bangladesh law in plain English and Bangla—with everyday examples, bilingual legal dictionary, citizen rights articles, and step-by-step legal guides grounded in official statutes.'}
              </p>
            </div>

            {/* Live Hub Stats */}
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 text-center border border-white/10">
                <span className="block font-serif text-2xl font-bold text-white">{dictionaryTerms.length}</span>
                <span className="text-[11px] text-emerald-200 font-medium">
                  {lang === 'bn' ? 'আইনি শব্দ' : 'Legal Terms'}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 text-center border border-white/10">
                <span className="block font-serif text-2xl font-bold text-white">{articles.length}</span>
                <span className="text-[11px] text-emerald-200 font-medium">
                  {lang === 'bn' ? 'অধিকার আর্টিকেল' : 'Rights Articles'}
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 text-center border border-white/10">
                <span className="block font-serif text-2xl font-bold text-white">{guides.length}</span>
                <span className="text-[11px] text-emerald-200 font-medium">
                  {lang === 'bn' ? 'ধাপে ধাপে গাইড' : 'Legal Guides'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Guest Bookmark Notice */}
        {guestBookmarkNotice && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-amber-900 font-medium">
              <Lock className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'আর্টিকেল, শব্দকোষ বা গাইড সংরক্ষণ করতে অনুগ্রহ করে লগইন বা নিবন্ধন করুন।'
                  : 'Sign in or create a free account to save useful terms, articles, and guides to your profile.'}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link to="/login" className="px-4 py-1.5 rounded-xl bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold">
                {lang === 'bn' ? 'লগইন' : 'Sign In'}
              </Link>
              <Link to="/register" className="px-4 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-bold">
                {lang === 'bn' ? 'নিবন্ধন' : 'Register'}
              </Link>
            </div>
          </div>
        )}

        {/* Unified Bilingual Search & 10 Legal Categories Filter Box */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'বাংলা বা ইংরেজিতে খুঁজুন (যেমন: FIR, জিডি, জামিন, দেনমোহর, নামজারি, সাইবার, ভোক্তা অধিকার)...'
                  : 'Search terms, rights articles, or guides in Bangla or English (e.g. FIR, জামিন, Denmohur, Land, Cyber, Bail)...'
              }
              className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-bdGreen-800"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 10 Legal Category Pills */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span className="flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-bdGreen-700" />
                {lang === 'bn' ? 'আইনি ক্যাটাগরি অনুযায়ী ফিল্টার করুন (১০টি বিভাগ):' : 'Filter by Legal Category (10 Areas):'}
              </span>
              {activeCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="text-bdRed-600 hover:underline cursor-pointer normal-case"
                >
                  {lang === 'bn' ? 'ফিল্টার মুছুন' : 'Reset Category'}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
                  activeCategory === 'All'
                    ? 'bg-bdGreen-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {lang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? 'bg-bdGreen-800 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-bdGreen-900'
                  }`}
                >
                  <span>{lang === 'bn' ? cat.bn || cat.id : cat.id}</span>
                  {typeof cat.totalCount === 'number' && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        activeCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-500'
                      }`}
                    >
                      {cat.totalCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto text-xs font-bold uppercase tracking-wider gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('dictionary')}
            className={`py-3.5 px-5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'dictionary'
                ? 'border-bdGreen-800 text-bdGreen-900 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Scale className="w-4 h-4 text-bdGreen-700" />
            <span>{lang === 'bn' ? 'আইনি শব্দকোষ' : 'Legal Dictionary'} ({filteredTerms.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('articles')}
            className={`py-3.5 px-5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'articles'
                ? 'border-bdGreen-800 text-bdGreen-900 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4 text-bdGreen-700" />
            <span>{lang === 'bn' ? 'নাগরিক অধিকার ও আর্টিকেল' : 'Citizen Rights & Articles'} ({filteredArticles.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`py-3.5 px-5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'guides'
                ? 'border-bdGreen-800 text-bdGreen-900 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ListChecks className="w-4 h-4 text-bdGreen-700" />
            <span>{lang === 'bn' ? 'ধাপে ধাপে গাইড' : 'Step-by-Step Guides'} ({filteredGuides.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`py-3.5 px-5 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'saved'
                ? 'border-bdRed-600 text-bdRed-700 bg-white rounded-t-xl'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Bookmark className="w-4 h-4 text-bdRed-600" />
            <span>{lang === 'bn' ? 'সংরক্ষিত' : 'Saved'} ({totalAwarenessSaved})</span>
          </button>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-56 bg-slate-200/70 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* === TAB 1: BILINGUAL LEGAL DICTIONARY === */}
            {activeTab === 'dictionary' && (
              filteredTerms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredTerms.map((term) => {
                    const isSaved = savedTerms.includes(String(term.id));
                    return (
                      <Link
                        key={term.id}
                        to={`/awareness/term/${term.id}`}
                        className="group bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-bdGreen-700 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-bdGreen-800 border border-emerald-200 mb-1.5">
                                {getCategoryLabel(term.category)}
                              </span>
                              <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 group-hover:text-bdGreen-800 transition-colors">
                                {term.term}
                              </h3>
                              <p className="text-sm font-bold text-bdGreen-800 font-bangla">{term.bangla}</p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => handleBookmarkAction(e, 'term', term.id)}
                              title={isSaved ? 'Remove bookmark' : 'Save legal term'}
                              className={`p-2 rounded-xl border transition-colors shrink-0 cursor-pointer ${
                                isSaved
                                  ? 'bg-rose-50 border-bdRed-500/40 text-bdRed-600'
                                  : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-bdGreen-800'
                              }`}
                            >
                              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          {term.citation && (
                            <p className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5 text-bdGreen-700 shrink-0" />
                              <span className="truncate">{term.citation}</span>
                            </p>
                          )}

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                            {lang === 'bn' ? term.definitionBn || term.definition : term.definition}
                          </p>

                          {(term.example || term.exampleBn) && (
                            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 text-[11px] text-slate-700 flex items-start gap-2">
                              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">
                                <strong>{lang === 'bn' ? 'উদাহরণ: ' : 'Example: '}</strong>
                                {lang === 'bn' ? term.exampleBn || term.example : term.example}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-bdGreen-800">
                          <span>{lang === 'bn' ? 'বিস্তারিত ব্যাখ্যা, উদাহরণ ও সূত্র পড়ুন' : 'Read full explanation & example'}</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center space-y-2">
                  <Scale className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'bn' ? 'কোনো আইনি শব্দ খুঁজে পাওয়া যায়নি' : 'No matching legal terms found'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn' ? 'অন্য শব্দ বা ক্যাটাগরি নির্বাচন করে চেষ্টা করুন।' : 'Try clearing your search or selecting "All Categories".'}
                  </p>
                </div>
              )
            )}

            {/* === TAB 2: CITIZEN RIGHTS & ARTICLES === */}
            {activeTab === 'articles' && (
              filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredArticles.map((art) => {
                    const isSaved = savedArticles.includes(String(art.id));
                    return (
                      <Link
                        key={art.id}
                        to={`/awareness/article/${art.id}`}
                        className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:border-bdGreen-700 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-bdGreen-800 border border-emerald-200 font-bold uppercase text-[10px]">
                              {getCategoryLabel(art.category)}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {art.readTime || '5 min read'}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => handleBookmarkAction(e, 'article', art.id)}
                                title={isSaved ? 'Remove bookmark' : 'Save article'}
                                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                                  isSaved
                                    ? 'bg-rose-50 border-bdRed-500/40 text-bdRed-600'
                                    : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-bdGreen-800'
                                }`}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                              </button>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-bdGreen-800 leading-snug transition-colors">
                              {lang === 'bn' ? art.bangla_title || art.title : art.title}
                            </h3>
                            <p className="text-xs font-semibold text-bdGreen-800 font-bangla mt-1">
                              {lang === 'bn' ? art.title : art.bangla_title}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {lang === 'bn' ? art.excerptBn || art.excerpt : art.excerpt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-medium">{art.author}</span>
                          <span className="text-bdGreen-800 font-bold flex items-center gap-1 group-hover:underline">
                            <span>{lang === 'bn' ? 'সম্পূর্ণ আর্টিকেল পড়ুন' : 'Read Full Article'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center space-y-2">
                  <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'bn' ? 'এই ফিল্টারে কোনো আর্টিকেল নেই' : 'No matching articles found'}
                  </p>
                </div>
              )
            )}

            {/* === TAB 3: STEP-BY-STEP PRACTICAL LEGAL GUIDES === */}
            {activeTab === 'guides' && (
              filteredGuides.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredGuides.map((guide) => {
                    const isSaved = savedGuides.includes(String(guide.id));
                    return (
                      <Link
                        key={guide.id}
                        to={`/awareness/guide/${guide.id}`}
                        className="group bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:border-bdGreen-700 hover:shadow-md transition-all flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-bdGreen-800 border border-emerald-200 font-bold uppercase text-[10px]">
                                {getCategoryLabel(guide.category)}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px]">
                                {guide.steps?.length || 0} {lang === 'bn' ? 'টি ধাপ' : 'Steps'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => handleBookmarkAction(e, 'guide', guide.id)}
                              title={isSaved ? 'Remove bookmark' : 'Save legal guide'}
                              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                                isSaved
                                  ? 'bg-rose-50 border-bdRed-500/40 text-bdRed-600'
                                  : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-bdGreen-800'
                              }`}
                            >
                              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                            </button>
                          </div>

                          <div>
                            <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-bdGreen-800 leading-snug transition-colors">
                              {lang === 'bn' ? guide.bangla_title || guide.title : guide.title}
                            </h3>
                            <p className="text-xs font-semibold text-bdGreen-800 font-bangla mt-1">
                              {lang === 'bn' ? guide.title : guide.bangla_title}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                            {lang === 'bn' ? guide.summaryBn || guide.summary : guide.summary}
                          </p>

                          {guide.requiredDocuments?.length > 0 && (
                            <p className="text-[11px] text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                              <strong className="text-slate-700">
                                {lang === 'bn' ? 'প্রয়োজনীয় নথি: ' : 'Documents needed: '}
                              </strong>
                              {guide.requiredDocuments.slice(0, 2).join(', ')}
                              {guide.requiredDocuments.length > 2 ? ` +${guide.requiredDocuments.length - 2} more` : ''}
                            </p>
                          )}
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-medium flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {guide.estimatedTime}
                          </span>
                          <span className="text-bdGreen-800 font-bold flex items-center gap-1 group-hover:underline">
                            <span>{lang === 'bn' ? 'ধাপে ধাপে গাইড খুলুন' : 'Open Step-by-Step Guide'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center space-y-2">
                  <ListChecks className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-sm font-bold text-slate-700">
                    {lang === 'bn' ? 'এই ফিল্টারে কোনো গাইড নেই' : 'No matching legal guides found'}
                  </p>
                </div>
              )
            )}

            {/* === TAB 4: SAVED & BOOKMARKED === */}
            {activeTab === 'saved' && (
              !isAuthenticated ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 max-w-xl mx-auto">
                  <Lock className="w-10 h-10 text-bdGreen-800 mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-slate-900">
                    {lang === 'bn' ? 'সংরক্ষিত তালিকা দেখতে লগইন করুন' : 'Sign In to Save Terms, Articles & Guides'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {lang === 'bn'
                      ? 'নিবন্ধিত ব্যবহারকারীরা প্রয়োজনীয় আইনি শব্দ, নাগরিক অধিকার আর্টিকেল এবং ধাপে ধাপে গাইড বুকমার্ক করে যেকোনো সময় দ্রুত দেখতে পারেন।'
                      : 'Registered Law_BD users can bookmark useful legal terms, rights articles, and step-by-step guides synced directly to their account.'}
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <Link to="/login" className="px-5 py-2.5 rounded-xl bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold">
                      {lang === 'bn' ? 'লগইন করুন' : 'Sign In'}
                    </Link>
                    <Link to="/register" className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">
                      {lang === 'bn' ? 'নতুন অ্যাকাউন্ট খুলুন' : 'Create Account'}
                    </Link>
                  </div>
                </div>
              ) : totalAwarenessSaved === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
                  <Bookmark className="w-10 h-10 text-slate-300 mx-auto" />
                  <h3 className="text-base font-bold text-slate-800">
                    {lang === 'bn' ? 'এখনো কিছু সংরক্ষণ করা হয়নি' : 'You haven’t saved any items yet'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {lang === 'bn'
                      ? 'যেকোনো আইনি শব্দ, আর্টিকেল বা গাইডের বুকমার্ক আইকনে ক্লিক করে এখানে সংরক্ষণ করুন।'
                      : 'Click the bookmark icon on any dictionary term, article, or step-by-step guide to save it here.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookmarkedGuides.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-serif font-bold text-base text-slate-900">
                        {lang === 'bn' ? 'সংরক্ষিত ধাপে ধাপে গাইড' : 'Saved Step-by-Step Guides'} ({bookmarkedGuides.length})
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookmarkedGuides.map((g) => (
                          <Link
                            key={g.id}
                            to={`/awareness/guide/${g.id}`}
                            className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 flex items-center justify-between gap-3"
                          >
                            <div>
                              <span className="text-[10px] font-bold uppercase text-amber-700">{g.category}</span>
                              <h4 className="font-bold text-sm text-slate-900 mt-0.5">
                                {lang === 'bn' ? g.bangla_title || g.title : g.title}
                              </h4>
                            </div>
                            <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {bookmarkedArticles.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-serif font-bold text-base text-slate-900">
                        {lang === 'bn' ? 'সংরক্ষিত আর্টিকেল' : 'Saved Citizen Rights Articles'} ({bookmarkedArticles.length})
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookmarkedArticles.map((a) => (
                          <Link
                            key={a.id}
                            to={`/awareness/article/${a.id}`}
                            className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 flex items-center justify-between gap-3"
                          >
                            <div>
                              <span className="text-[10px] font-bold uppercase text-blue-700">{a.category}</span>
                              <h4 className="font-bold text-sm text-slate-900 mt-0.5">
                                {lang === 'bn' ? a.bangla_title || a.title : a.title}
                              </h4>
                            </div>
                            <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {bookmarkedTerms.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-serif font-bold text-base text-slate-900">
                        {lang === 'bn' ? 'সংরক্ষিত আইনি শব্দকোষ' : 'Saved Dictionary Terms'} ({bookmarkedTerms.length})
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {bookmarkedTerms.map((t) => (
                          <Link
                            key={t.id}
                            to={`/awareness/term/${t.id}`}
                            className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 flex items-center justify-between gap-3"
                          >
                            <div>
                              <span className="text-[10px] font-bold uppercase text-bdGreen-700">{t.category}</span>
                              <h4 className="font-bold text-sm text-slate-900 mt-0.5">
                                {t.term} — <span className="font-bangla text-bdGreen-800">{t.bangla}</span>
                              </h4>
                            </div>
                            <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </>
        )}

        {/* Related Services Banner (Ask AI Assistant, Find a Lawyer, Emergency Helplines) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-bdGreen-800 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">
                {lang === 'bn' ? 'এআই লিগ্যাল অ্যাসিস্ট্যান্ট' : 'Ask AI Legal Assistant'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? 'আপনার সুনির্দিষ্ট ঘটনা বাংলা বা ইংরেজিতে লিখুন এবং ধাপে ধাপে সহজ আইনি ব্যাখ্যা পান।'
                  : 'Describe your real-life situation in Bangla or English for instant, easy-to-follow statutory guidance.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/ai-assistant')}
              className="w-full py-2.5 rounded-xl bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {lang === 'bn' ? 'এআই অ্যাসিস্ট্যান্ট চালু করুন' : 'Open AI Assistant'}
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-bdGreen-800 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">
                {lang === 'bn' ? 'নিবন্ধিত আইনজীবী খুঁজুন' : 'Find a Verified Lawyer'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? '৬৪ জেলার ৩০০+ বাংলাদেশ বার কাউন্সিল সনদপ্রাপ্ত বিশেষজ্ঞ আইনজীবীর সাথে সরাসরি পরামর্শ নিন।'
                  : 'Connect with 300+ Bangladesh Bar Council verified advocates across all 64 districts and 30 specialties.'}
              </p>
            </div>
            <Link
              to="/lawyers"
              className="w-full py-2.5 text-center rounded-xl bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold transition-colors"
            >
              {lang === 'bn' ? 'আইনজীবী ডিরেক্টরি দেখুন' : 'Browse Advocates'}
            </Link>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-bdRed-600 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-slate-900">
                {lang === 'bn' ? 'জরুরি হটলাইন ও ফ্রি আইনি সহায়তা' : '24/7 Emergency & Free Legal Aid'}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {lang === 'bn'
                  ? 'জাতীয় জরুরি সেবা ৯৯৯, নারী ও শিশু ১০৯ এবং সরকারি ফ্রি আইনি সহায়তা ১৬৪৩০ নম্বরে যোগাযোগ করুন।'
                  : 'Access official Bangladesh helplines: 999 Emergency, 109 Women/Children, 1098 Child, and 16430 Free Legal Aid.'}
              </p>
            </div>
            <Link
              to="/emergency"
              className="w-full py-2.5 text-center rounded-xl bg-bdRed-600 hover:bg-bdRed-500 text-white text-xs font-bold transition-colors"
            >
              {lang === 'bn' ? 'জরুরি হটলাইন দেখুন' : 'View Emergency Helplines'}
            </Link>
          </div>
        </div>

        {/* Official Sources & Educational Disclaimer Footer */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-bdGreen-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-bdGreen-700" />
              {lang === 'bn' ? 'যাচাইকৃত সরকারি আইনি উৎসসমূহ:' : 'Official Bangladesh Government Legal Sources:'}
            </span>
            <div className="flex flex-wrap gap-2 text-[11px] font-bold">
              <a href="http://bdlaws.minlaw.gov.bd/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-bdGreen-800 hover:underline">
                <span>Laws of Bangladesh (bdlaws)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-300">·</span>
              <a href="https://nlaso.gov.bd/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-bdGreen-800 hover:underline">
                <span>NLASO (16430)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-300">·</span>
              <a href="https://gd.police.gov.bd/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-bdGreen-800 hover:underline">
                <span>Bangladesh Police Online GD</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-300">·</span>
              <a href="https://land.gov.bd/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-bdGreen-800 hover:underline">
                <span>Ministry of Land</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-bdRed-600 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-800">
                {lang === 'bn' ? 'শিক্ষামূলক ঘোষণা: ' : 'Educational Notice: '}
              </strong>
              {lang === 'bn'
                ? 'এই কেন্দ্রের সকল তথ্য সাধারণ নাগরিকদের আইনি সচেতনতা ও শিক্ষার জন্য প্রণীত; এটি ব্যক্তিগত মামলার জন্য নিবন্ধিত আইনজীবীর পেশাদার আইনি পরামর্শের বিকল্প নয়।'
                : 'Information published in the Legal Awareness & Educational Hub is strictly for citizen legal education and awareness based on official Bangladesh statutes, and does not substitute formal legal advice from a Bangladesh Bar Council enrolled advocate.'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
