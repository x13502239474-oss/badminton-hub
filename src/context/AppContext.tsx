import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { NewsProvider, MatchProvider } from '../providers';
import { DEFAULT_USER_STATE, loadUserState, saveUserState } from '../store/userStore';
import type { Match, NewsArticle, TrainingGoal, TrainingLog, UserPersistedState } from '../types/domain';

interface AppContextValue {
  userState: UserPersistedState;
  isLoaded: boolean;
  isOnline: boolean;
  allMatches: Match[];
  allNews: NewsArticle[];
  toggleLessonComplete: (lessonId: string) => void;
  toggleLessonFavorite: (lessonId: string) => void;
  markLessonVisited: (lessonId: string, title: string) => void;
  toggleMatchFavorite: (matchId: string) => void;
  toggleNewsFavorite: (newsId: string) => void;
  toggleMyEquipment: (equipmentId: string) => void;
  toggleCompareEquipment: (equipmentId: string) => { ok: boolean; reason?: string };
  clearCompareEquipment: () => void;
  addTrainingLog: (log: Omit<TrainingLog, 'id' | 'createdAt'>) => void;
  deleteTrainingLog: (id: string) => void;
  updateTrainingGoal: (goal: TrainingGoal) => void;
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  recordRecentView: (type: 'lesson' | 'match' | 'news' | 'equipment', id: string, title: string) => void;
  importCustomData: (payload: { matches?: Match[]; news?: NewsArticle[] }) => { addedMatches: number; addedNews: number };
  exportAllUserData: () => string;
  importFullUserBackup: (jsonStr: string) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userState, setUserState] = useState<UserPersistedState>(DEFAULT_USER_STATE);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncedRssNews, setSyncedRssNews] = useState<NewsArticle[]>([]);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    let mounted = true;
    loadUserState().then((loaded) => {
      if (mounted) {
        setUserState(loaded);
        setIsLoaded(true);
      }
    });
    NewsProvider.loadSyncedRss().then((items) => {
      if (mounted && items.length > 0) {
        setSyncedRssNews(items);
      }
    });
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      mounted = false;
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const updateState = (updater: (prev: UserPersistedState) => UserPersistedState) => {
    setUserState((prev) => {
      const next = updater(prev);
      saveUserState(next);
      return next;
    });
  };

  const allMatches = useMemo(
    () => MatchProvider.getAllMatches(userState.customMatches),
    [userState.customMatches]
  );

  const allNews = useMemo(
    () => NewsProvider.getAllNews([...syncedRssNews, ...userState.customNews]),
    [syncedRssNews, userState.customNews]
  );

  const toggleLessonComplete = (lessonId: string) => {
    updateState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const toggleLessonFavorite = (lessonId: string) => {
    updateState((prev) => {
      const exists = prev.favoriteLessonIds.includes(lessonId);
      return {
        ...prev,
        favoriteLessonIds: exists
          ? prev.favoriteLessonIds.filter((id) => id !== lessonId)
          : [lessonId, ...prev.favoriteLessonIds],
      };
    });
  };

  const recordRecentView = (
    type: 'lesson' | 'match' | 'news' | 'equipment',
    id: string,
    title: string
  ) => {
    updateState((prev) => {
      const filtered = prev.recentViewed.filter((r) => !(r.type === type && r.id === id));
      return {
        ...prev,
        recentViewed: [{ type, id, title, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 20),
      };
    });
  };

  const markLessonVisited = (lessonId: string, title: string) => {
    updateState((prev) => {
      const recentLessonIds = [
        lessonId,
        ...prev.recentLessonIds.filter((id) => id !== lessonId),
      ].slice(0, 12);
      const filtered = prev.recentViewed.filter((r) => !(r.type === 'lesson' && r.id === lessonId));
      return {
        ...prev,
        recentLessonIds,
        recentViewed: [
          { type: 'lesson' as const, id: lessonId, title, viewedAt: new Date().toISOString() },
          ...filtered,
        ].slice(0, 20),
      };
    });
  };

  const toggleMatchFavorite = (matchId: string) => {
    updateState((prev) => {
      const exists = prev.favoriteMatchIds.includes(matchId);
      return {
        ...prev,
        favoriteMatchIds: exists
          ? prev.favoriteMatchIds.filter((id) => id !== matchId)
          : [matchId, ...prev.favoriteMatchIds],
      };
    });
  };

  const toggleNewsFavorite = (newsId: string) => {
    updateState((prev) => {
      const exists = prev.favoriteNewsIds.includes(newsId);
      return {
        ...prev,
        favoriteNewsIds: exists
          ? prev.favoriteNewsIds.filter((id) => id !== newsId)
          : [newsId, ...prev.favoriteNewsIds],
      };
    });
  };

  const toggleMyEquipment = (equipmentId: string) => {
    updateState((prev) => {
      const exists = prev.myEquipmentIds.includes(equipmentId);
      return {
        ...prev,
        myEquipmentIds: exists
          ? prev.myEquipmentIds.filter((id) => id !== equipmentId)
          : [equipmentId, ...prev.myEquipmentIds],
      };
    });
  };

  const toggleCompareEquipment = (equipmentId: string) => {
    const exists = userState.compareEquipmentIds.includes(equipmentId);
    if (!exists && userState.compareEquipmentIds.length >= 4) {
      return { ok: false, reason: '最多同时对比 4 款装备，请先移除其中一款。' };
    }
    updateState((prev) => ({
      ...prev,
      compareEquipmentIds: prev.compareEquipmentIds.includes(equipmentId)
        ? prev.compareEquipmentIds.filter((id) => id !== equipmentId)
        : [...prev.compareEquipmentIds, equipmentId],
    }));
    return { ok: true };
  };

  const clearCompareEquipment = () => {
    updateState((prev) => ({ ...prev, compareEquipmentIds: [] }));
  };

  const addTrainingLog = (log: Omit<TrainingLog, 'id' | 'createdAt'>) => {
    const newLog: TrainingLog = {
      ...log,
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    updateState((prev) => ({
      ...prev,
      trainingLogs: [newLog, ...prev.trainingLogs],
    }));
  };

  const deleteTrainingLog = (id: string) => {
    updateState((prev) => ({
      ...prev,
      trainingLogs: prev.trainingLogs.filter((l) => l.id !== id),
    }));
  };

  const updateTrainingGoal = (goal: TrainingGoal) => {
    updateState((prev) => ({ ...prev, trainingGoal: goal }));
  };

  const addSearchHistory = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    updateState((prev) => ({
      ...prev,
      searchHistory: [clean, ...prev.searchHistory.filter((t) => t !== clean)].slice(0, 10),
    }));
  };

  const clearSearchHistory = () => {
    updateState((prev) => ({ ...prev, searchHistory: [] }));
  };

  const importCustomData = (payload: { matches?: Match[]; news?: NewsArticle[] }) => {
    const validMatches = Array.isArray(payload.matches)
      ? payload.matches.filter((m) => m && m.match_id && m.tournament_id)
      : [];
    const validNews = Array.isArray(payload.news)
      ? payload.news.filter((n) => n && n.news_id && n.title)
      : [];
    updateState((prev) => ({
      ...prev,
      customMatches: [
        ...prev.customMatches.filter((m) => !validMatches.some((vm) => vm.match_id === m.match_id)),
        ...validMatches,
      ],
      customNews: [
        ...prev.customNews.filter((n) => !validNews.some((vn) => vn.news_id === n.news_id)),
        ...validNews,
      ],
    }));
    return { addedMatches: validMatches.length, addedNews: validNews.length };
  };

  const exportAllUserData = () => {
    return JSON.stringify(
      {
        app: 'Badminton Hub 羽球学院',
        version: '1.0',
        exportedAt: new Date().toISOString(),
        data: userState,
      },
      null,
      2
    );
  };

  const importFullUserBackup = (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      const data = parsed.data || parsed;
      if (!data || typeof data !== 'object') return false;
      updateState((prev) => ({
        ...prev,
        ...data,
        trainingGoal: { ...prev.trainingGoal, ...(data.trainingGoal || {}) },
      }));
      return true;
    } catch {
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        userState,
        isLoaded,
        isOnline,
        allMatches,
        allNews,
        toggleLessonComplete,
        toggleLessonFavorite,
        markLessonVisited,
        toggleMatchFavorite,
        toggleNewsFavorite,
        toggleMyEquipment,
        toggleCompareEquipment,
        clearCompareEquipment,
        addTrainingLog,
        deleteTrainingLog,
        updateTrainingGoal,
        addSearchHistory,
        clearSearchHistory,
        recordRecentView,
        importCustomData,
        exportAllUserData,
        importFullUserBackup,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
