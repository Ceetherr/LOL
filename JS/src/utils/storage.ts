import type {
  AudioPrefs,
  BackupPayload,
  Lang,
  PlaygroundSnippet,
  ReviewItemState,
  ReviewStateMap,
} from '../types';

export const STORAGE_KEYS = {
  lang: 'js_lang_v1',
  lessons: 'js_completed_lessons_v1',
  steps: 'js_completed_steps_v1',
  challenges: 'js_completed_challenges_v1',
  projects: 'js_completed_projects_v1',
  review: 'js_review_state_v1',
  snippets: 'js_playground_snippets_v1',
  audio: 'js_audio_prefs_v1',
  lastLesson: 'js_last_lesson_v1',
} as const;

export const SYNC_EVENT = 'js-lol-sync';

export const DEFAULT_AUDIO_PREFS: AudioPrefs = {
  enabled: false,
  volume: 0.25,
  keyClicks: true,
  chimes: true,
};

// Leitner / SM-2 inspired intervals: box 1: 10m, box 2: 1d, box 3: 3d, box 4: 7d
export const BOX_INTERVAL_MS: Record<1 | 2 | 3 | 4, number> = {
  1: 10 * 60 * 1000,
  2: 24 * 60 * 60 * 1000,
  3: 3 * 24 * 60 * 60 * 1000,
  4: 7 * 24 * 60 * 60 * 1000,
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key } }));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function getLang(): Lang {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.lang);
    if (raw === 'en' || raw === 'fa') return raw;
    if (raw === '"en"') return 'en';
    if (raw === '"fa"') return 'fa';
  } catch {
    // fallback
  }
  return 'fa';
}

export function setLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: STORAGE_KEYS.lang } }));
  } catch {
    // ignore
  }
}

export function getLastLessonId(fallback: string): string {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.lastLesson);
    if (raw && raw.trim()) return raw;
  } catch {
    // ignore
  }
  return fallback;
}

export function setLastLessonId(id: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.lastLesson, id);
  } catch {
    // ignore
  }
}

export function getStringList(key: string): string[] {
  const data = readJSON<unknown>(key, []);
  if (!Array.isArray(data)) return [];
  return Array.from(new Set(data.filter((item): item is string => typeof item === 'string')));
}

export function markCompleted(key: string, id: string): string[] {
  const current = getStringList(key);
  if (!current.includes(id)) {
    const next = [...current, id];
    writeJSON(key, next);
    return next;
  }
  return current;
}

export function unmarkCompleted(key: string, id: string): string[] {
  const current = getStringList(key);
  const next = current.filter((item) => item !== id);
  writeJSON(key, next);
  return next;
}

export function toggleCompleted(
  key: string,
  id: string
): { next: string[]; completed: boolean } {
  const current = getStringList(key);
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  writeJSON(key, next);
  return { next, completed: !exists };
}

export function getReviewState(): ReviewStateMap {
  const data = readJSON<unknown>(STORAGE_KEYS.review, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data as ReviewStateMap;
}

export function recordReviewAnswer(
  lessonId: string,
  questionId: string,
  correct: boolean
): ReviewStateMap {
  const state = getReviewState();
  const prev = state[questionId];
  const now = Date.now();
  let box: 1 | 2 | 3 | 4 = 1;
  let streak = 0;
  let lapses = prev?.lapses ?? 0;

  if (correct) {
    if (!prev) {
      box = 2;
      streak = 1;
    } else {
      box = Math.min(4, prev.box + 1) as 1 | 2 | 3 | 4;
      streak = prev.streak + 1;
    }
  } else {
    box = 1;
    streak = 0;
    lapses += 1;
  }

  const nextItem: ReviewItemState = {
    lessonId,
    questionId,
    box,
    nextDue: now + BOX_INTERVAL_MS[box],
    streak,
    lapses,
    lastReviewed: now,
  };

  const nextState: ReviewStateMap = { ...state, [questionId]: nextItem };
  writeJSON(STORAGE_KEYS.review, nextState);
  return nextState;
}

export function getSavedSnippets(): PlaygroundSnippet[] {
  const data = readJSON<unknown>(STORAGE_KEYS.snippets, []);
  if (!Array.isArray(data)) return [];
  return data as PlaygroundSnippet[];
}

export function saveSnippet(snippet: PlaygroundSnippet): PlaygroundSnippet[] {
  const current = getSavedSnippets();
  const idx = current.findIndex((s) => s.id === snippet.id);
  const next =
    idx >= 0
      ? current.map((s) => (s.id === snippet.id ? snippet : s))
      : [snippet, ...current];
  writeJSON(STORAGE_KEYS.snippets, next);
  return next;
}

export function deleteSnippet(id: string): PlaygroundSnippet[] {
  const next = getSavedSnippets().filter((s) => s.id !== id);
  writeJSON(STORAGE_KEYS.snippets, next);
  return next;
}

export function getAudioPrefs(): AudioPrefs {
  const data = readJSON<Partial<AudioPrefs>>(STORAGE_KEYS.audio, {});
  return {
    enabled: Boolean(data.enabled),
    volume: typeof data.volume === 'number' ? Math.max(0, Math.min(1, data.volume)) : DEFAULT_AUDIO_PREFS.volume,
    keyClicks: data.keyClicks !== false,
    chimes: data.chimes !== false,
  };
}

export function setAudioPrefs(prefs: AudioPrefs): void {
  writeJSON(STORAGE_KEYS.audio, prefs);
}

export function buildBackupPayload(): BackupPayload {
  return {
    app: 'js-learn-out-loud',
    version: 1,
    exportedAt: new Date().toISOString(),
    data: {
      js_lang_v1: getLang(),
      js_completed_lessons_v1: getStringList(STORAGE_KEYS.lessons),
      js_completed_steps_v1: getStringList(STORAGE_KEYS.steps),
      js_completed_challenges_v1: getStringList(STORAGE_KEYS.challenges),
      js_completed_projects_v1: getStringList(STORAGE_KEYS.projects),
      js_review_state_v1: getReviewState(),
      js_playground_snippets_v1: getSavedSnippets(),
      js_audio_prefs_v1: getAudioPrefs(),
      js_last_lesson_v1: getLastLessonId(''),
    },
  };
}

export function downloadBackupFile(): void {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const dateStr = new Date().toISOString().slice(0, 10);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `js-progress-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function importBackupPayload(
  rawJson: string,
  mode: 'merge' | 'replace'
): { ok: boolean; error?: string; stats: { lessons: number; challenges: number; projects: number; snippets: number } } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return {
      ok: false,
      error: 'Invalid JSON file.',
      stats: { lessons: 0, challenges: 0, projects: 0, snippets: 0 },
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    return {
      ok: false,
      error: 'Backup payload must be an object.',
      stats: { lessons: 0, challenges: 0, projects: 0, snippets: 0 },
    };
  }

  const candidate = (parsed as Partial<BackupPayload>).data ?? (parsed as Record<string, unknown>);
  if (!candidate || typeof candidate !== 'object') {
    return {
      ok: false,
      error: 'No backup data found.',
      stats: { lessons: 0, challenges: 0, projects: 0, snippets: 0 },
    };
  }

  const data = candidate as Partial<BackupPayload['data']>;

  const mergeList = (key: string, incoming: unknown): string[] => {
    const clean = Array.isArray(incoming)
      ? incoming.filter((v): v is string => typeof v === 'string')
      : [];
    if (mode === 'replace') return Array.from(new Set(clean));
    return Array.from(new Set([...getStringList(key), ...clean]));
  };

  const lessons = mergeList(STORAGE_KEYS.lessons, data.js_completed_lessons_v1);
  const steps = mergeList(STORAGE_KEYS.steps, data.js_completed_steps_v1);
  const challenges = mergeList(STORAGE_KEYS.challenges, data.js_completed_challenges_v1);
  const projects = mergeList(STORAGE_KEYS.projects, data.js_completed_projects_v1);

  const incomingReview =
    data.js_review_state_v1 && typeof data.js_review_state_v1 === 'object'
      ? data.js_review_state_v1
      : {};
  const review =
    mode === 'replace'
      ? incomingReview
      : { ...getReviewState(), ...incomingReview };

  const incomingSnippets = Array.isArray(data.js_playground_snippets_v1)
    ? data.js_playground_snippets_v1
    : [];
  const snippetMap = new Map<string, PlaygroundSnippet>();
  if (mode === 'merge') {
    getSavedSnippets().forEach((s) => snippetMap.set(s.id, s));
  }
  incomingSnippets.forEach((s) => {
    if (s && typeof s.id === 'string' && Array.isArray(s.files)) {
      snippetMap.set(s.id, s);
    }
  });
  const snippets = Array.from(snippetMap.values());

  writeJSON(STORAGE_KEYS.lessons, lessons);
  writeJSON(STORAGE_KEYS.steps, steps);
  writeJSON(STORAGE_KEYS.challenges, challenges);
  writeJSON(STORAGE_KEYS.projects, projects);
  writeJSON(STORAGE_KEYS.review, review);
  writeJSON(STORAGE_KEYS.snippets, snippets);

  if (data.js_lang_v1 === 'en' || data.js_lang_v1 === 'fa') {
    setLang(data.js_lang_v1);
  }
  if (data.js_audio_prefs_v1 && typeof data.js_audio_prefs_v1 === 'object') {
    setAudioPrefs({ ...DEFAULT_AUDIO_PREFS, ...data.js_audio_prefs_v1 });
  }
  if (typeof data.js_last_lesson_v1 === 'string' && data.js_last_lesson_v1.trim()) {
    setLastLessonId(data.js_last_lesson_v1);
  }

  return {
    ok: true,
    stats: {
      lessons: lessons.length,
      challenges: challenges.length,
      projects: projects.length,
      snippets: snippets.length,
    },
  };
}

export function resetLessonsProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.lessons);
    window.localStorage.removeItem(STORAGE_KEYS.lastLesson);
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: STORAGE_KEYS.lessons } }));
}

export function resetAllProgress(): void {
  Object.values(STORAGE_KEYS).forEach((key) => {
    if (key !== STORAGE_KEYS.lang) {
      window.localStorage.removeItem(key);
    }
  });
  window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { key: 'reset' } }));
}
