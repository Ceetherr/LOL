export const BACKUP_KEYS = {
  snippets: 'blood_playground_snippets_v1',
  lessons: 'blood_completed_lessons_v1',
  challenges: 'blood_completed_challenges_v1',
  projects: 'blood_completed_projects_v1',
  review: 'blood_review_state_v1',
  guided: 'blood_guided_steps_v1',
  tourDone: 'blood_zero_tour_done_v1',
  audio: 'blood_audio_prefs_v1',
  lang: 'blood_lang_v1',
} as const;

export interface SavedSnippetBackup {
  id: string;
  name: string;
  code: string;
  savedAt: number;
}

export interface ProgressBackupPayload {
  schema: 'blood-learn-backup-v1';
  exportedAt: string;
  data: {
    snippets: SavedSnippetBackup[];
    completedLessons: string[];
    completedChallenges: string[];
    completedProjects?: string[];
    completedGuided: string[];
    reviewState?: Record<string, unknown> | null;
    zeroTourDone: boolean;
    audioPrefs: Record<string, unknown> | null;
    lang: 'en' | 'fa' | null;
  };
}

export interface BackupCounts {
  snippets: number;
  lessons: number;
  challenges: number;
  projects: number;
  guided: number;
  tourDone: boolean;
}

function readJsonArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function readSnippets(): SavedSnippetBackup[] {
  try {
    const raw = localStorage.getItem(BACKUP_KEYS.snippets);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedSnippetBackup =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.code === 'string' &&
        typeof item.savedAt === 'number'
    );
  } catch {
    return [];
  }
}

function readObject(key: string): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function getCurrentBackupCounts(): BackupCounts {
  let tourDone = false;
  try {
    tourDone = localStorage.getItem(BACKUP_KEYS.tourDone) === 'true';
  } catch {
    tourDone = false;
  }
  return {
    snippets: readSnippets().length,
    lessons: readJsonArray(BACKUP_KEYS.lessons).length,
    challenges: readJsonArray(BACKUP_KEYS.challenges).length,
    projects: readJsonArray(BACKUP_KEYS.projects).length,
    guided: readJsonArray(BACKUP_KEYS.guided).length,
    tourDone,
  };
}

export function buildBackupPayload(): ProgressBackupPayload {
  let lang: 'en' | 'fa' | null = null;
  let tourDone = false;
  try {
    const rawLang = localStorage.getItem(BACKUP_KEYS.lang);
    if (rawLang === 'en' || rawLang === 'fa') lang = rawLang;
    tourDone = localStorage.getItem(BACKUP_KEYS.tourDone) === 'true';
  } catch {
    // ignore storage access issues
  }

  return {
    schema: 'blood-learn-backup-v1',
    exportedAt: new Date().toISOString(),
    data: {
      snippets: readSnippets(),
      completedLessons: readJsonArray(BACKUP_KEYS.lessons),
      completedChallenges: readJsonArray(BACKUP_KEYS.challenges),
      completedProjects: readJsonArray(BACKUP_KEYS.projects),
      completedGuided: readJsonArray(BACKUP_KEYS.guided),
      reviewState: readObject(BACKUP_KEYS.review),
      zeroTourDone: tourDone,
      audioPrefs: readObject(BACKUP_KEYS.audio),
      lang,
    },
  };
}

export function downloadBackupFile(): BackupCounts {
  const payload = buildBackupPayload();
  const dateTag = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `blood-progress-${dateTag}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  return {
    snippets: payload.data.snippets.length,
    lessons: payload.data.completedLessons.length,
    challenges: payload.data.completedChallenges.length,
    projects: payload.data.completedProjects?.length ?? 0,
    guided: payload.data.completedGuided.length,
    tourDone: payload.data.zeroTourDone,
  };
}

function dedupeStrings(arr: string[]): string[] {
  return Array.from(new Set(arr.filter((x) => typeof x === 'string' && x.trim().length > 0)));
}

function sanitizeSnippets(input: unknown): SavedSnippetBackup[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter(
      (item): item is SavedSnippetBackup =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as SavedSnippetBackup).id === 'string' &&
        typeof (item as SavedSnippetBackup).name === 'string' &&
        typeof (item as SavedSnippetBackup).code === 'string'
    )
    .map((item) => ({
      id: item.id,
      name: item.name.slice(0, 80),
      code: item.code.slice(0, 20000),
      savedAt: typeof item.savedAt === 'number' && Number.isFinite(item.savedAt) ? item.savedAt : Date.now(),
    }));
}

export function importBackupJson(
  rawJson: string,
  mode: 'merge' | 'replace'
): { ok: true; counts: BackupCounts } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Invalid JSON file.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Backup file must contain a JSON object.' };
  }

  const obj = parsed as Partial<ProgressBackupPayload>;
  if (obj.schema !== 'blood-learn-backup-v1' || !obj.data || typeof obj.data !== 'object') {
    return { ok: false, error: 'Unrecognized backup format (expected blood-learn-backup-v1).' };
  }

  const incoming = obj.data;
  const incomingSnippets = sanitizeSnippets(incoming.snippets);
  const incomingLessons = Array.isArray(incoming.completedLessons)
    ? dedupeStrings(incoming.completedLessons)
    : [];
  const incomingChallenges = Array.isArray(incoming.completedChallenges)
    ? dedupeStrings(incoming.completedChallenges)
    : [];
  const incomingProjects = Array.isArray(incoming.completedProjects)
    ? dedupeStrings(incoming.completedProjects)
    : [];
  const incomingGuided = Array.isArray(incoming.completedGuided)
    ? dedupeStrings(incoming.completedGuided)
    : [];

  let nextSnippets: SavedSnippetBackup[];
  let nextLessons: string[];
  let nextChallenges: string[];
  let nextProjects: string[];
  let nextGuided: string[];
  let nextTourDone: boolean;

  if (mode === 'replace') {
    nextSnippets = incomingSnippets.slice(0, 30);
    nextLessons = incomingLessons;
    nextChallenges = incomingChallenges;
    nextProjects = incomingProjects;
    nextGuided = incomingGuided;
    nextTourDone = Boolean(incoming.zeroTourDone);
  } else {
    const existingSnippets = readSnippets();
    const map = new Map<string, SavedSnippetBackup>();
    for (const s of [...incomingSnippets, ...existingSnippets]) {
      map.set(s.id, s);
    }
    nextSnippets = Array.from(map.values())
      .sort((a, b) => b.savedAt - a.savedAt)
      .slice(0, 30);
    nextLessons = dedupeStrings([...readJsonArray(BACKUP_KEYS.lessons), ...incomingLessons]);
    nextChallenges = dedupeStrings([
      ...readJsonArray(BACKUP_KEYS.challenges),
      ...incomingChallenges,
    ]);
    nextProjects = dedupeStrings([
      ...readJsonArray(BACKUP_KEYS.projects),
      ...incomingProjects,
    ]);
    nextGuided = dedupeStrings([...readJsonArray(BACKUP_KEYS.guided), ...incomingGuided]);
    nextTourDone =
      localStorage.getItem(BACKUP_KEYS.tourDone) === 'true' || Boolean(incoming.zeroTourDone);
  }

  try {
    localStorage.setItem(BACKUP_KEYS.snippets, JSON.stringify(nextSnippets));
    localStorage.setItem(BACKUP_KEYS.lessons, JSON.stringify(nextLessons));
    localStorage.setItem(BACKUP_KEYS.challenges, JSON.stringify(nextChallenges));
    localStorage.setItem(BACKUP_KEYS.projects, JSON.stringify(nextProjects));
    localStorage.setItem(BACKUP_KEYS.guided, JSON.stringify(nextGuided));
    localStorage.setItem(BACKUP_KEYS.tourDone, nextTourDone ? 'true' : 'false');
    if (incoming.reviewState && typeof incoming.reviewState === 'object' && !Array.isArray(incoming.reviewState)) {
      if (mode === 'replace') {
        localStorage.setItem(BACKUP_KEYS.review, JSON.stringify(incoming.reviewState));
      } else {
        const mergedReview = { ...(readObject(BACKUP_KEYS.review) || {}), ...incoming.reviewState };
        localStorage.setItem(BACKUP_KEYS.review, JSON.stringify(mergedReview));
      }
    }
    if (incoming.audioPrefs && typeof incoming.audioPrefs === 'object') {
      localStorage.setItem(BACKUP_KEYS.audio, JSON.stringify(incoming.audioPrefs));
    }
    if (incoming.lang === 'en' || incoming.lang === 'fa') {
      localStorage.setItem(BACKUP_KEYS.lang, incoming.lang);
    }
  } catch {
    return { ok: false, error: 'Could not write imported data to browser storage.' };
  }

  // Notify live components to re-read localStorage cleanly
  window.dispatchEvent(new CustomEvent('blood-backup-imported'));

  return {
    ok: true,
    counts: {
      snippets: nextSnippets.length,
      lessons: nextLessons.length,
      challenges: nextChallenges.length,
      projects: nextProjects.length,
      guided: nextGuided.length,
      tourDone: nextTourDone,
    },
  };
}
