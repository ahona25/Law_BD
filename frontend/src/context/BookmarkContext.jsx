import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const { isAuthenticated, user } = useAuth();

  const [savedLaws, setSavedLaws] = useState(() => {
    try {
      const saved = localStorage.getItem('lawbd_saved_laws');
      return saved ? JSON.parse(saved) : ['law-land-disputes', 'law-cheque-dishonour'];
    } catch {
      return ['law-land-disputes', 'law-cheque-dishonour'];
    }
  });

  const [savedLawyers, setSavedLawyers] = useState(() => {
    try {
      const saved = localStorage.getItem('lawbd_saved_lawyers');
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  const [savedTerms, setSavedTerms] = useState(() => {
    try {
      const saved = localStorage.getItem('lawbd_saved_terms');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedArticles, setSavedArticles] = useState(() => {
    try {
      const saved = localStorage.getItem('lawbd_saved_articles');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedGuides, setSavedGuides] = useState(() => {
    try {
      const saved = localStorage.getItem('lawbd_saved_guides');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Sync bookmarks from backend/Supabase when a registered user logs in
  useEffect(() => {
    if (isAuthenticated && user) {
      api.getSavedItems()
        .then((res) => {
          if (res.success) {
            if (Array.isArray(res.savedLaws) && res.savedLaws.length > 0) {
              setSavedLaws(prev => Array.from(new Set([...prev, ...res.savedLaws])));
            }
            if (Array.isArray(res.savedLawyers) && res.savedLawyers.length > 0) {
              setSavedLawyers(prev => Array.from(new Set([...prev, ...res.savedLawyers])));
            }
          }
        })
        .catch(() => {});

      api.getAwarenessBookmarks()
        .then((res) => {
          if (res.success) {
            if (Array.isArray(res.savedTerms)) setSavedTerms(res.savedTerms);
            if (Array.isArray(res.savedArticles)) setSavedArticles(res.savedArticles);
            if (Array.isArray(res.savedGuides)) setSavedGuides(res.savedGuides);
          }
        })
        .catch(() => {});
    }
  }, [isAuthenticated, user?.id]);

  useEffect(() => {
    localStorage.setItem('lawbd_saved_laws', JSON.stringify(savedLaws));
  }, [savedLaws]);

  useEffect(() => {
    localStorage.setItem('lawbd_saved_lawyers', JSON.stringify(savedLawyers));
  }, [savedLawyers]);

  useEffect(() => {
    localStorage.setItem('lawbd_saved_terms', JSON.stringify(savedTerms));
  }, [savedTerms]);

  useEffect(() => {
    localStorage.setItem('lawbd_saved_articles', JSON.stringify(savedArticles));
  }, [savedArticles]);

  useEffect(() => {
    localStorage.setItem('lawbd_saved_guides', JSON.stringify(savedGuides));
  }, [savedGuides]);

  const toggleLawBookmark = async (lawId) => {
    setSavedLaws((prev) => {
      const exists = prev.includes(lawId);
      return exists ? prev.filter((id) => id !== lawId) : [...prev, lawId];
    });

    if (isAuthenticated) {
      try {
        await api.toggleLawBookmark(lawId);
      } catch (err) {
        console.warn('Backend bookmark sync error:', err.message);
      }
    }
  };

  const toggleLawyerBookmark = async (lawyerId) => {
    const id = Number(lawyerId);
    setSavedLawyers((prev) => {
      const exists = prev.includes(id);
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });

    if (isAuthenticated) {
      try {
        await api.toggleLawyerBookmark(id);
      } catch (err) {
        console.warn('Backend lawyer bookmark sync error:', err.message);
      }
    }
  };

  const toggleAwarenessItem = async (itemType, rawId) => {
    const id = String(rawId);
    const updater = (prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

    if (itemType === 'term') setSavedTerms(updater);
    else if (itemType === 'article') setSavedArticles(updater);
    else if (itemType === 'guide') setSavedGuides(updater);

    if (isAuthenticated) {
      try {
        await api.toggleAwarenessBookmark(itemType, id);
      } catch (err) {
        console.warn('Backend awareness bookmark sync error:', err.message);
      }
    }
  };

  const toggleTermBookmark = (termId) => toggleAwarenessItem('term', termId);
  const toggleArticleBookmark = (articleId) => toggleAwarenessItem('article', articleId);
  const toggleGuideBookmark = (guideId) => toggleAwarenessItem('guide', guideId);

  const totalAwarenessSaved = savedTerms.length + savedArticles.length + savedGuides.length;

  return (
    <BookmarkContext.Provider
      value={{
        savedLaws,
        savedLawyers,
        savedTerms,
        savedArticles,
        savedGuides,
        totalAwarenessSaved,
        isSavedDrawerOpen,
        setIsSavedDrawerOpen,
        toggleLawBookmark,
        toggleLawyerBookmark,
        toggleTermBookmark,
        toggleArticleBookmark,
        toggleGuideBookmark
      }}
    >
      {children}
    </BookmarkContext.Provider>
  );
}

export const useBookmarks = () => useContext(BookmarkContext);
