export const REVIEW_STORAGE_KEY = 'blood_review_state_v1';

export interface ReviewCardState {
  box: 1 | 2 | 3 | 4;
  nextDueAt: number;
  correct: number;
  missed: number;
  lastResult: 'correct' | 'missed';
  lastReviewedAt: number;
}

export type ReviewStateMap = Record<string, ReviewCardState>;

// Leitner-style intervals in hours/days for offline spaced repetition
const BOX_INTERVAL_MS: Record<1 | 2 | 3 | 4, number> = {
  1: 10 * 60 * 1000, // 10 minutes
  2: 24 * 60 * 60 * 1000, // 1 day
  3: 3 * 24 * 60 * 60 * 1000, // 3 days
  4: 7 * 24 * 60 * 60 * 1000, // 7 days
};

export function loadReviewState(): ReviewStateMap {
  try {
    const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as ReviewStateMap;
  } catch {
    return {};
  }
}

export function saveReviewState(state: ReviewStateMap): void {
  try {
    localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordReviewAnswer(lessonId: string, correct: boolean, now = Date.now()): ReviewStateMap {
  const state = loadReviewState();
  const prev = state[lessonId];

  let nextBox: 1 | 2 | 3 | 4;
  if (correct) {
    if (!prev) nextBox = 2;
    else nextBox = Math.min(4, prev.box + 1) as 1 | 2 | 3 | 4;
  } else {
    nextBox = 1;
  }

  const nextState: ReviewStateMap = {
    ...state,
    [lessonId]: {
      box: nextBox,
      nextDueAt: now + BOX_INTERVAL_MS[nextBox],
      correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
      missed: (prev?.missed ?? 0) + (correct ? 0 : 1),
      lastResult: correct ? 'correct' : 'missed',
      lastReviewedAt: now,
    },
  };

  saveReviewState(nextState);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('blood-review-updated'));
  }
  return nextState;
}

export function resetReviewState(): void {
  try {
    localStorage.removeItem(REVIEW_STORAGE_KEY);
  } catch {
    // Ignore
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('blood-review-updated'));
  }
}

export function getDueLessonIds(
  allLessonIds: string[],
  state: ReviewStateMap,
  now = Date.now()
): string[] {
  const due: Array<{ id: string; priority: number; nextDueAt: number }> = [];
  for (const id of allLessonIds) {
    const card = state[id];
    if (!card) {
      // Unseen cards are eligible for review after due/missed ones
      continue;
    }
    if (card.nextDueAt <= now || card.lastResult === 'missed') {
      due.push({
        id,
        priority: card.lastResult === 'missed' ? 0 : 1,
        nextDueAt: card.nextDueAt,
      });
    }
  }
  due.sort((a, b) => a.priority - b.priority || a.nextDueAt - b.nextDueAt);
  return due.map((d) => d.id);
}

export function buildReviewQueue(
  allLessonIds: string[],
  state: ReviewStateMap,
  limit = 8,
  now = Date.now()
): string[] {
  const dueIds = getDueLessonIds(allLessonIds, state, now);
  const picked = new Set<string>(dueIds);
  const queue = [...dueIds];

  // Fill with unseen cards next
  for (const id of allLessonIds) {
    if (queue.length >= limit) break;
    if (!state[id] && !picked.has(id)) {
      queue.push(id);
      picked.add(id);
    }
  }

  // Fill any remaining slots with earliest scheduled cards for extra practice
  if (queue.length < limit) {
    const rest = allLessonIds
      .filter((id) => !picked.has(id))
      .sort((a, b) => (state[a]?.nextDueAt ?? 0) - (state[b]?.nextDueAt ?? 0));
    for (const id of rest) {
      if (queue.length >= limit) break;
      queue.push(id);
    }
  }

  return queue.slice(0, limit);
}

export function getReviewStats(
  allLessonIds: string[],
  state: ReviewStateMap,
  now = Date.now()
) {
  let seen = 0;
  let mastered = 0;
  let due = 0;
  let missed = 0;

  for (const id of allLessonIds) {
    const card = state[id];
    if (!card) continue;
    seen += 1;
    if (card.box >= 3 && card.lastResult === 'correct') mastered += 1;
    if (card.lastResult === 'missed') missed += 1;
    if (card.nextDueAt <= now || card.lastResult === 'missed') due += 1;
  }

  return {
    total: allLessonIds.length,
    seen,
    unseen: allLessonIds.length - seen,
    mastered,
    due,
    missed,
  };
}

export function formatBoxInterval(box: 1 | 2 | 3 | 4, lang: 'en' | 'fa'): string {
  switch (box) {
    case 1:
      return lang === 'fa' ? 'جعبه ۱ · ۱۰ دقیقه' : 'box 1 · 10m';
    case 2:
      return lang === 'fa' ? 'جعبه ۲ · ۱ روز' : 'box 2 · 1d';
    case 3:
      return lang === 'fa' ? 'جعبه ۳ · ۳ روز' : 'box 3 · 3d';
    case 4:
      return lang === 'fa' ? 'جعبه ۴ · ۷ روز' : 'box 4 · 7d';
  }
}
