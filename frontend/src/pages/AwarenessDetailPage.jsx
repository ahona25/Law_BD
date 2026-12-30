import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Scale,
  ListChecks,
  Bookmark,
  CheckCircle2,
  Circle,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  FileText,
  Sparkles,
  Users,
  Printer,
  Share2,
  Check,
  Clock,
  ShieldCheck,
  ChevronRight,
  Lock
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';

export default function AwarenessDetailPage() {
  const { type, id } = useParams(); // type: 'term' | 'article' | 'guide'
  const { lang } = useLanguage();
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const {
    savedTerms,
    savedArticles,
    savedGuides,
    toggleTermBookmark,
    toggleArticleBookmark,
    toggleGuideBookmark
  } = useBookmarks();

  const [item, setItem] = useState(null);
  const [relatedTerms, setRelatedTerms] = useState([]);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [relatedGuides, setRelatedGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [authHint, setAuthHint] = useState(false);
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    setError(null);
    setCompletedSteps({});

    const load = async () => {
      try {
        if (type === 'term') {
          const res = await api.getDictionaryTermById(id);
          if (res.success && res.term) {
            setItem(res.term);
            setRelatedArticles(res.relatedArticles || []);
            setRelatedGuides(res.relatedGuides || []);
            setRelatedTerms([]);
          } else {
            setError('Term not found');
          }
        } else if (type === 'article') {
          const res = await api.getArticleById(id);
          if (res.success && res.article) {
            setItem(res.article);
            setRelatedGuides(res.relatedGuides || []);
            setRelatedTerms(res.relatedTerms || []);
            setRelatedArticles([]);
          } else {
            setError('Article not found');
          }
        } else if (type === 'guide') {
          const res = await api.getGuideById(id);
          if (res.success && res.guide) {
            setItem(res.guide);
            setRelatedTerms(res.relatedTerms || []);
            setRelatedArticles(res.relatedArticles || []);
            setRelatedGuides([]);
          } else {
            setError('Legal guide not found');
          }
        } else {
          setError('Invalid awareness content type');
        }
      } catch (err) {
        setError(err.message || 'Failed to load content');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [type, id]);

  const isSaved = (() => {
    const sid = String(id);
    if (type === 'term') return savedTerms.includes(sid);
    if (type === 'article') return savedArticles.includes(sid);
    if (type === 'guide') return savedGuides.includes(sid);
    return false;
  })();

  const handleBookmarkClick = () => {
    if (!isAuthenticated) {
      setAuthHint(true);
      setTimeout(() => setAuthHint(false), 5000);
      return;
    }
    if (type === 'term') toggleTermBookmark(id);
    else if (type === 'article') toggleArticleBookmark(id);
    else if (type === 'guide') toggleGuideBookmark(id);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const toggleStepDone = (idx) => {
    setCompletedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${isDark ? 'bg-[#04120D]' : 'bg-[#F8FAF9]'}`}>
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-bdGreen-800 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-slate-500">
            {lang === 'bn' ? 'আইনি তথ্য লোড হচ্ছে...' : 'Loading verified legal education content...'}
          </p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${isDark ? 'bg-[#04120D]' : 'bg-[#F8FAF9]'}`}>
        <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
          <h2 className="font-serif text-xl font-bold text-slate-900">
            {lang === 'bn' ? 'তথ্যটি পাওয়া যায়নি' : 'Educational Resource Not Found'}
          </h2>
          <p className="text-xs text-slate-500">{error}</p>
          <Link
            to="/awareness"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-bdGreen-800 hover:bg-bdGreen-700 text-white rounded-xl text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'আইনি সচেতনতা কেন্দ্রে ফিরে যান' : 'Back to Awareness Hub'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const typeMeta = {
    term: {
      badge: lang === 'bn' ? 'দ্বিভাষিক আইনি শব্দকোষ' : 'Bilingual Legal Dictionary',
      icon: <Scale className="w-4 h-4" />
    },
    article: {
      badge: lang === 'bn' ? 'নাগরিক অধিকার আর্টিকেল' : 'Citizen Rights Article',
      icon: <BookOpen className="w-4 h-4" />
    },
    guide: {
      badge: lang === 'bn' ? 'ধাপে ধাপে আইনি গাইড' : 'Step-by-Step Legal Guide',
      icon: <ListChecks className="w-4 h-4" />
    }
  }[type];

  const primaryTitle =
    type === 'term'
      ? (lang === 'bn' ? item.bangla || item.term : item.term)
      : (lang === 'bn' ? item.bangla_title || item.title : item.title);

  const secondaryTitle =
    type === 'term'
      ? (lang === 'bn' ? item.term : item.bangla)
      : (lang === 'bn' ? item.title : item.bangla_title);

  const aiPrompt =
    item.aiPrompt ||
    `Explain "${item.title || item.term}" under Bangladesh law in simple step-by-step terms.`;

  const specialtyParam = item.relatedSpecialty || item.category || 'Criminal Law';

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const totalSteps = type === 'guide' && Array.isArray(item.steps) ? item.steps.length : 0;

  return (
    <div className={`min-h-screen py-10 ${isDark ? 'bg-[#04120D]' : 'bg-[#F8FAF9]'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Navigation & Actions */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/awareness"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-bdGreen-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'bn' ? 'আইনি সচেতনতা কেন্দ্রে ফিরে যান' : 'Back to Legal Awareness Hub'}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleBookmarkClick}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                isSaved
                  ? 'bg-rose-50 border-bdRed-500/40 text-bdRed-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-bdGreen-800 hover:text-bdGreen-800'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              <span>
                {isSaved
                  ? (lang === 'bn' ? 'সংরক্ষিত' : 'Saved')
                  : (lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save / Bookmark')}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-bdGreen-800 text-xs font-bold transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : (lang === 'bn' ? 'শেয়ার' : 'Share')}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-bdGreen-800 text-xs font-bold transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lang === 'bn' ? 'প্রিন্ট' : 'Print'}</span>
            </button>
          </div>
        </div>

        {/* Guest Bookmark Notice */}
        {authHint && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-amber-900 font-medium">
              <Lock className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                {lang === 'bn'
                  ? 'আইনি শব্দ, আর্টিকেল ও গাইড স্থায়ীভাবে সংরক্ষণ করতে অনুগ্রহ করে লগইন বা নিবন্ধন করুন।'
                  : 'Please sign in or register to save and sync bookmarks to your account.'}
              </span>
            </div>
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-xl bg-bdGreen-800 hover:bg-bdGreen-700 text-white text-xs font-bold shrink-0 self-start sm:self-auto"
            >
              {lang === 'bn' ? 'লগইন করুন' : 'Sign In'}
            </Link>
          </div>
        )}

        {/* Hero Title Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bdGreen-800 text-white text-[11px] font-bold uppercase tracking-wider">
              {typeMeta.icon}
              <span>{typeMeta.badge}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-bdGreen-900 border border-emerald-200 text-[11px] font-bold">
              {item.category}
            </span>
            {item.readTime && (
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium ml-auto">
                <Clock className="w-3.5 h-3.5" />
                {item.readTime}
              </span>
            )}
            {item.estimatedTime && (
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium ml-auto">
                <Clock className="w-3.5 h-3.5" />
                {item.estimatedTime}
              </span>
            )}
          </div>

          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {primaryTitle}
            </h1>
            {secondaryTitle && (
              <p className="text-base sm:text-lg font-bold text-bdGreen-800 font-bangla mt-1.5">
                {secondaryTitle}
              </p>
            )}
          </div>

          {item.citation && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
              <ShieldCheck className="w-4 h-4 text-bdGreen-700 shrink-0" />
              <span>{item.citation}</span>
            </div>
          )}

          {item.author && (
            <p className="text-xs text-slate-400 font-medium">
              {item.author} {item.date ? `· ${item.date}` : ''}
            </p>
          )}
        </div>

        {/* === TERM CONTENT === */}
        {type === 'term' && (
          <>
            {/* Simple Meaning — Bilingual Side-by-Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-2.5">
                <h2 className="font-serif font-bold text-base text-bdGreen-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-bdGreen-700" />
                  <span>Plain English Meaning & Explanation</span>
                </h2>
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">{item.definition}</p>
                {item.simpleExplanation && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">{item.simpleExplanation}</p>
                )}
              </div>

              <div className="bg-emerald-50/40 rounded-3xl p-6 border border-emerald-200/70 shadow-xs space-y-2.5">
                <h2 className="font-bangla font-bold text-base text-bdGreen-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-bdGreen-700" />
                  <span>সহজ বাংলায় অর্থ ও ব্যাখ্যা</span>
                </h2>
                <p className="text-sm font-semibold text-slate-800 font-bangla leading-relaxed">
                  {item.definitionBn || item.definition}
                </p>
                {item.simpleExplanationBn && (
                  <p className="text-xs sm:text-sm text-slate-700 font-bangla leading-relaxed pt-1">
                    {item.simpleExplanationBn}
                  </p>
                )}
              </div>
            </div>

            {/* Real-Life Practical Example */}
            {(item.example || item.exampleBn) && (
              <div
                className={`rounded-3xl p-6 sm:p-7 border space-y-3 ${
                  isDark
                    ? 'bg-amber-950/45 border-amber-500/35'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <h2 className={`font-serif font-bold text-base sm:text-lg flex items-center gap-2 ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                  <Lightbulb className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  <span>{lang === 'bn' ? 'বাস্তব জীবনের উদাহরণ (সহজে বুঝুন)' : 'Real-Life Practical Example'}</span>
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {lang === 'bn' ? item.exampleBn || item.example : item.example}
                </p>
                {item.example && item.exampleBn && (
                  <p className={`text-xs pt-2 border-t font-bangla leading-relaxed ${isDark ? 'border-amber-500/25 text-slate-300' : 'border-amber-200/80 text-slate-700'}`}>
                    {lang === 'bn' ? item.example : item.exampleBn}
                  </p>
                )}
              </div>
            )}

            {/* Procedure Steps */}
            {Array.isArray(item.procedure) && item.procedure.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-4">
                <h2 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-bdGreen-800" />
                  <span>{lang === 'bn' ? 'আইনি প্রক্রিয়ার ধাপসমূহ' : 'How This Works in Practice'}</span>
                </h2>
                <ol className="space-y-3">
                  {item.procedure.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                      <span className="w-6 h-6 rounded-full bg-bdGreen-800 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}

        {/* === ARTICLE CONTENT === */}
        {type === 'article' && (
          <>
            {/* Overview Summary */}
            <div className="bg-emerald-50/40 rounded-3xl p-6 border border-emerald-200/70 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-bdGreen-800">
                {lang === 'bn' ? 'মূল সারসংক্ষেপ' : 'Key Takeaway for Citizens'}
              </h2>
              <p className="text-sm text-slate-800 leading-relaxed font-medium">
                {lang === 'bn' ? item.summaryBn || item.summary || item.excerpt : item.summary || item.excerpt}
              </p>
            </div>

            {/* Structured Article Sections */}
            {Array.isArray(item.sections) && item.sections.length > 0 && (
              <div className="space-y-4">
                {item.sections.map((sec, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-emerald-100 text-bdGreen-900 font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900">
                        {lang === 'bn' ? sec.headingBn || sec.heading : sec.heading}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-9">
                      {lang === 'bn' ? sec.bodyBn || sec.body : sec.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Practical Everyday Example */}
            {(item.practicalExample || item.practicalExampleBn) && (
              <div
                className={`rounded-3xl p-6 sm:p-7 border space-y-2.5 ${
                  isDark
                    ? 'bg-amber-950/45 border-amber-500/35'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <h2 className={`font-serif font-bold text-base sm:text-lg flex items-center gap-2 ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                  <Lightbulb className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  <span>{lang === 'bn' ? 'বাস্তব জীবনের উদাহরণ' : 'Everyday Practical Example'}</span>
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {lang === 'bn' ? item.practicalExampleBn || item.practicalExample : item.practicalExample}
                </p>
              </div>
            )}
          </>
        )}

        {/* === STEP-BY-STEP GUIDE CONTENT === */}
        {type === 'guide' && (
          <>
            {/* When to Use Box */}
            <div className="bg-emerald-50/50 rounded-3xl p-6 border border-emerald-200 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-bdGreen-800">
                {lang === 'bn' ? 'কখন এই গাইড ব্যবহার করবেন' : 'When to Use This Guide'}
              </h2>
              <p className="text-sm text-slate-800 font-medium leading-relaxed">
                {lang === 'bn' ? item.whenToUseBn || item.whenToUse : item.whenToUse}
              </p>
            </div>

            {/* Interactive Step-by-Step Checklist */}
            {Array.isArray(item.steps) && item.steps.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <h2 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
                    <ListChecks className="w-5 h-5 text-bdGreen-800" />
                    <span>{lang === 'bn' ? 'ধাপে ধাপে করণীয় তালিকা' : 'Interactive Step-by-Step Procedure'}</span>
                  </h2>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-bdGreen-800 border border-emerald-200 text-xs font-bold">
                    {completedCount}/{totalSteps} {lang === 'bn' ? 'সম্পন্ন' : 'Completed'}
                  </span>
                </div>

                <div className="space-y-4">
                  {item.steps.map((step, idx) => {
                    const done = Boolean(completedSteps[idx]);
                    return (
                      <div
                        key={idx}
                        onClick={() => toggleStepDone(idx)}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                          done
                            ? 'bg-emerald-50/60 border-emerald-300'
                            : 'bg-slate-50/60 border-slate-200 hover:border-bdGreen-700/50'
                        }`}
                      >
                        <button type="button" className="mt-0.5 shrink-0" aria-label={`Mark step ${idx + 1} done`}>
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-bdGreen-700" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400" />
                          )}
                        </button>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-bdGreen-800 text-white">
                              {lang === 'bn' ? `ধাপ ${idx + 1}` : `Step ${idx + 1}`}
                            </span>
                            <h3 className={`font-bold text-sm sm:text-base ${done ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                              {lang === 'bn' ? step.titleBn || step.title : step.title}
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                            {lang === 'bn' ? step.descBn || step.desc : step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Practical Example */}
            {(item.practicalExample || item.practicalExampleBn) && (
              <div
                className={`rounded-3xl p-6 border space-y-2 ${
                  isDark
                    ? 'bg-amber-950/45 border-amber-500/35'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                <h2 className={`font-serif font-bold text-base flex items-center gap-2 ${isDark ? 'text-amber-300' : 'text-amber-900'}`}>
                  <Lightbulb className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                  <span>{lang === 'bn' ? 'বাস্তব জীবনের উদাহরণ' : 'Real-Life Scenario Example'}</span>
                </h2>
                <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {lang === 'bn' ? item.practicalExampleBn || item.practicalExample : item.practicalExample}
                </p>
              </div>
            )}
          </>
        )}

        {/* Required Documents (Terms & Guides) */}
        {Array.isArray(item.requiredDocuments) && item.requiredDocuments.length > 0 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h2 className="font-serif font-bold text-base sm:text-lg text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-bdGreen-800" />
              <span>{lang === 'bn' ? 'প্রয়োজনীয় কাগজপত্রের তালিকা' : 'Required Documents Checklist'}</span>
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {item.requiredDocuments.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-bdGreen-700 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Official Legal References */}
        {Array.isArray(item.officialReferences) && item.officialReferences.length > 0 && (
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h2 className="font-serif font-bold text-base text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-bdGreen-800" />
              <span>{lang === 'bn' ? 'সরকারি ও আইনগত সূত্রসমূহ' : 'Verified Official Bangladesh Legal References'}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {item.officialReferences.map((ref, idx) => (
                <a
                  key={idx}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-bdGreen-900 border border-emerald-200 text-xs font-bold transition-colors"
                >
                  <span>{ref.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Related Services CTA: Ask AI Assistant & Find a Lawyer */}
        <div className="no-print bg-gradient-to-br from-bdGreen-900 to-bdGreen-800 text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'পরবর্তী আইনি সহায়তা' : 'Need Further Help With This Topic?'}</span>
            </span>
            <h3 className="font-serif text-xl font-bold">
              {lang === 'bn'
                ? 'এআই লিগ্যাল অ্যাসিস্ট্যান্টকে প্রশ্ন করুন বা বিশেষজ্ঞ আইনজীবী খুঁজুন'
                : 'Ask Law_BD AI Assistant or Consult a Verified Advocate'}
            </h3>
            <p className="text-xs text-emerald-100/90 leading-relaxed">
              {lang === 'bn'
                ? 'আপনার ব্যক্তিগত পরিস্থিতি অনুযায়ী তাৎক্ষণিক নির্দেশনা পান অথবা বাংলাদেশ বার কাউন্সিল নিবন্ধিত আইনজীবীর অ্যাপয়েন্টমেন্ট নিন।'
                : 'Get step-by-step guidance tailored to your situation, or connect directly with a Bangladesh Bar Council enrolled advocate.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate(`/ai-assistant?prompt=${encodeURIComponent(aiPrompt)}`)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-bdGreen-900 hover:bg-emerald-50 font-bold text-xs shadow-sm transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-bdGreen-700" />
              <span>{lang === 'bn' ? 'এআই অ্যাসিস্ট্যান্টকে জিজ্ঞাসা করুন' : 'Ask AI Assistant'}</span>
            </button>
            <Link
              to={`/lawyers?specialty=${encodeURIComponent(specialtyParam)}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-bdRed-600 hover:bg-bdRed-500 text-white font-bold text-xs shadow-sm transition-all"
            >
              <Users className="w-4 h-4" />
              <span>{lang === 'bn' ? 'বিশেষজ্ঞ আইনজীবী খুঁজুন' : 'Find a Lawyer'}</span>
            </Link>
          </div>
        </div>

        {/* Related Reading Links */}
        {(relatedTerms.length > 0 || relatedArticles.length > 0 || relatedGuides.length > 0) && (
          <div className="no-print bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h2 className="font-serif font-bold text-base text-slate-900">
              {lang === 'bn' ? 'সম্পর্কিত আইনি তথ্য ও গাইড' : 'Related Terms, Articles & Guides'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {relatedGuides.map((g) => (
                <Link
                  key={`rg-${g.id}`}
                  to={`/awareness/guide/${g.id}`}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 bg-slate-50/50 transition-all flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-amber-700">
                      {lang === 'bn' ? 'ধাপে ধাপে গাইড' : 'Step-by-Step Guide'}
                    </span>
                    <p className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">
                      {lang === 'bn' ? g.bangla_title || g.title : g.title}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                </Link>
              ))}
              {relatedArticles.map((a) => (
                <Link
                  key={`ra-${a.id}`}
                  to={`/awareness/article/${a.id}`}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 bg-slate-50/50 transition-all flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-blue-700">
                      {lang === 'bn' ? 'নাগরিক অধিকার আর্টিকেল' : 'Rights Article'}
                    </span>
                    <p className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">
                      {lang === 'bn' ? a.bangla_title || a.title : a.title}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                </Link>
              ))}
              {relatedTerms.map((t) => (
                <Link
                  key={`rt-${t.id}`}
                  to={`/awareness/term/${t.id}`}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-bdGreen-700 bg-slate-50/50 transition-all flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase text-bdGreen-700">
                      {lang === 'bn' ? 'আইনি শব্দকোষ' : 'Dictionary Term'}
                    </span>
                    <p className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">
                      {lang === 'bn' ? t.bangla || t.term : t.term}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-bdGreen-800 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Clear Educational vs Professional Legal Advice Disclaimer */}
        <div className="p-5 rounded-2xl bg-rose-50/60 border border-bdRed-500/25 flex items-start gap-3 text-xs text-slate-700 leading-relaxed">
          <AlertTriangle className="w-5 h-5 text-bdRed-600 shrink-0 mt-0.5" />
          <div>
            <strong className="text-bdRed-700 block mb-0.5">
              {lang === 'bn'
                ? 'আইনি শিক্ষা বনাম পেশাদার আইনি পরামর্শ (সতর্কীকরণ):'
                : 'Educational Information vs. Professional Legal Advice:'}
            </strong>
            {lang === 'bn'
              ? 'এই পৃষ্ঠার তথ্যগুলো বাংলাদেশের প্রচলিত আইন ও সরকারি সূত্রের ভিত্তিতে সাধারণ নাগরিকদের আইনি সচেতনতা ও শিক্ষার উদ্দেশ্যে তৈরি করা হয়েছে। এটি কোনো নির্দিষ্ট মামলার জন্য নিবন্ধিত আইনজীবীর পেশাদার আইনি পরামর্শের বিকল্প নয়। আদালতে মামলা বা আইনি পদক্ষেপ নেওয়ার আগে অবশ্যই বাংলাদেশ বার কাউন্সিল সনদপ্রাপ্ত আইনজীবীর পরামর্শ নিন।'
              : 'All content in the Law_BD Educational Hub is compiled from verified Bangladesh statutes and official government sources strictly for public legal awareness and citizen education. It does not constitute formal legal representation or case-specific advice. Always consult a Bangladesh Bar Council enrolled advocate before filing court proceedings.'}
          </div>
        </div>
      </div>
    </div>
  );
}
