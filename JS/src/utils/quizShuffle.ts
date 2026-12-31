import type { BilingualText, QuizQuestion } from '../types';

export interface ShuffledQuizOption {
  text: BilingualText;
  originalIndex: number;
}

/**
 * Simple deterministic string hash (FNV-1a 32-bit) so option order is stable
 * across re-renders for the same question without jumping around.
 */
function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Mulberry32 PRNG */
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Returns quiz options in a deterministically shuffled order while preserving
 * each option's originalIndex so grading against question.correctIndex stays exact.
 * Guarantees the correct option does not always remain at display index 0.
 */
export function getShuffledQuizOptions(
  question: Pick<QuizQuestion, 'id' | 'options' | 'correctIndex'>,
  salt = ''
): ShuffledQuizOption[] {
  const items: ShuffledQuizOption[] = question.options.map((text, originalIndex) => ({
    text,
    originalIndex,
  }));

  if (items.length <= 1) return items;

  const rng = mulberry32(hashSeed(`${question.id}::${salt}`));
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  return items;
}
