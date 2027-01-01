import { BLOOD_CHAPTERS } from './chapters';
import { CH01_LESSONS } from './ch01';
import { CH02_LESSONS } from './ch02';
import { CH03_LESSONS } from './ch03';
import { CH04_LESSONS } from './ch04';
import { CH05_LESSONS } from './ch05';
import { CH06_LESSONS } from './ch06';
import { CH07_LESSONS } from './ch07';
import { CH08_LESSONS } from './ch08';
import { CH09_LESSONS } from './ch09';
import { CH10_LESSONS } from './ch10';
import type { BloodChapterMeta, FullBloodLesson } from './types';

export { BLOOD_CHAPTERS };
export type { BloodChapterMeta, FullBloodLesson };

export const ALL_BLOOD_LESSONS: FullBloodLesson[] = [
  ...CH01_LESSONS,
  ...CH02_LESSONS,
  ...CH03_LESSONS,
  ...CH04_LESSONS,
  ...CH05_LESSONS,
  ...CH06_LESSONS,
  ...CH07_LESSONS,
  ...CH08_LESSONS,
  ...CH09_LESSONS,
  ...CH10_LESSONS,
];

export function getLessonById(id: string): FullBloodLesson | undefined {
  return ALL_BLOOD_LESSONS.find((l) => l.id === id);
}

export function getLessonsByChapter(chapterId: number): FullBloodLesson[] {
  return ALL_BLOOD_LESSONS.filter((l) => l.chapter === chapterId);
}

export function getChapterMeta(chapterId: number): BloodChapterMeta | undefined {
  return BLOOD_CHAPTERS.find((c) => c.id === chapterId);
}
