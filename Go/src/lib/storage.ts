import type { Lang, ReviewItemState, SavedSnippet } from '../types';

export const STORAGE_KEYS = {
  lang: 'go_lang_v1',
  guidedSteps: 'go_guided_steps_v1',
  completedLessons: 'go_completed_lessons_v1',
  completedChallenges: 'go_completed_challenges_v1',
  completedProjects: 'go_completed_projects_v1',
  reviewState: 'go_review_state_v1',
  playgroundSnippets: 'go_playground_snippets_v1',
  audioPrefs: 'go_audio_prefs_v1',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

export function loadLang(): Lang {
  const val = readStorage<string>(STORAGE_KEYS.lang, 'fa');
  return val === 'en' ? 'en' : 'fa';
}

export function saveLang(lang: Lang): void {
  writeStorage(STORAGE_KEYS.lang, lang);
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  lang: Lang;
  guidedSteps: string[];
  completedLessons: string[];
  completedChallenges: string[];
  completedProjects: string[];
  reviewState: Record<string, ReviewItemState>;
  playgroundSnippets: SavedSnippet[];
  audioEnabled: boolean;
}

export function exportAllProgress(): BackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    lang: loadLang(),
    guidedSteps: readStorage<string[]>(STORAGE_KEYS.guidedSteps, []),
    completedLessons: readStorage<string[]>(STORAGE_KEYS.completedLessons, []),
    completedChallenges: readStorage<string[]>(STORAGE_KEYS.completedChallenges, []),
    completedProjects: readStorage<string[]>(STORAGE_KEYS.completedProjects, []),
    reviewState: readStorage<Record<string, ReviewItemState>>(STORAGE_KEYS.reviewState, {}),
    playgroundSnippets: readStorage<SavedSnippet[]>(STORAGE_KEYS.playgroundSnippets, []),
    audioEnabled: readStorage<boolean>(STORAGE_KEYS.audioPrefs, false),
  };
}

export function importAllProgress(payload: BackupPayload): void {
  if (payload.lang === 'fa' || payload.lang === 'en') {
    saveLang(payload.lang);
  }
  if (Array.isArray(payload.guidedSteps)) {
    writeStorage(STORAGE_KEYS.guidedSteps, payload.guidedSteps);
  }
  if (Array.isArray(payload.completedLessons)) {
    writeStorage(STORAGE_KEYS.completedLessons, payload.completedLessons);
  }
  if (Array.isArray(payload.completedChallenges)) {
    writeStorage(STORAGE_KEYS.completedChallenges, payload.completedChallenges);
  }
  if (Array.isArray(payload.completedProjects)) {
    writeStorage(STORAGE_KEYS.completedProjects, payload.completedProjects);
  }
  if (payload.reviewState && typeof payload.reviewState === 'object') {
    writeStorage(STORAGE_KEYS.reviewState, payload.reviewState);
  }
  if (Array.isArray(payload.playgroundSnippets)) {
    writeStorage(STORAGE_KEYS.playgroundSnippets, payload.playgroundSnippets);
  }
  if (typeof payload.audioEnabled === 'boolean') {
    writeStorage(STORAGE_KEYS.audioPrefs, payload.audioEnabled);
  }
}

export const BOX_INTERVALS_MS: Record<1 | 2 | 3 | 4, number> = {
  1: 10 * 60 * 1000,
  2: 24 * 60 * 60 * 1000,
  3: 3 * 24 * 60 * 60 * 1000,
  4: 7 * 24 * 60 * 60 * 1000,
};
