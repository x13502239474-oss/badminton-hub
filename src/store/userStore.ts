import { openDB } from 'idb';
import type { IDBPDatabase } from 'idb';
import type { UserPersistedState } from '../types/domain';

const DB_NAME = 'badminton-hub-db';
const DB_VERSION = 1;
const STORE_NAME = 'user_state';
const STATE_KEY = 'primary';
const LS_FALLBACK_KEY = 'badminton_hub_user_state_v1';

export const DEFAULT_USER_STATE: UserPersistedState = {
  completedLessonIds: [],
  favoriteLessonIds: [],
  recentLessonIds: [],
  favoriteMatchIds: ['match-2026-wtf-ws-f'],
  favoriteNewsIds: [],
  myEquipmentIds: [],
  compareEquipmentIds: ['eq-yonex-astrox-100zz', 'eq-yonex-astrox-88dpro'],
  trainingLogs: [],
  trainingGoal: {
    weeklySessions: 3,
    minutesPerSession: 90,
    currentStage: '基础定型',
    targetSkills: ['正手高远球', '六点步法', '网前搓放'],
  },
  searchHistory: [],
  recentViewed: [],
  customMatches: [],
  customNews: [],
};

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb() {
  if (typeof indexedDB === 'undefined') return null;
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      },
    });
  }
  return dbPromise;
}

export async function loadUserState(): Promise<UserPersistedState> {
  try {
    const db = getDb();
    if (db) {
      const instance = await db;
      const saved = (await instance.get(STORE_NAME, STATE_KEY)) as Partial<UserPersistedState> | undefined;
      if (saved) {
        return {
          ...DEFAULT_USER_STATE,
          ...saved,
          trainingGoal: {
            ...DEFAULT_USER_STATE.trainingGoal,
            ...(saved.trainingGoal || {}),
          },
        };
      }
    }
  } catch {
    // fallback to localStorage
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserPersistedState>;
      return {
        ...DEFAULT_USER_STATE,
        ...parsed,
        trainingGoal: {
          ...DEFAULT_USER_STATE.trainingGoal,
          ...(parsed.trainingGoal || {}),
        },
      };
    }
  } catch {
    // ignore corrupted storage
  }

  return DEFAULT_USER_STATE;
}

export async function saveUserState(state: UserPersistedState): Promise<void> {
  try {
    localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
  } catch {
    // ignore quota error
  }
  try {
    const db = getDb();
    if (db) {
      const instance = await db;
      await instance.put(STORE_NAME, state, STATE_KEY);
    }
  } catch {
    // ignore idb error
  }
}
