import type { Chapter, Lesson } from '../types';
import { CH01_FOUNDATIONS } from './chapters/ch01_foundations';
import { CH02_VARIABLES } from './chapters/ch02_variables';
import { CH03_TYPES_OPERATORS } from './chapters/ch03_types_operators';
import { CH04_STRINGS_RUNES } from './chapters/ch04_strings_runes';
import { CH05_CONTROL_FLOW } from './chapters/ch05_control_flow';
import { CH06_COLLECTIONS } from './chapters/ch06_collections';
import { CH07_FUNCTIONS } from './chapters/ch07_functions';
import { CH08_STRUCTS_INTERFACES } from './chapters/ch08_structs_interfaces';
import { CH09_ERRORS_PACKAGES } from './chapters/ch09_errors_packages';
import { CH10_CONCURRENCY } from './chapters/ch10_concurrency';

export const CHAPTERS: Chapter[] = [
  CH01_FOUNDATIONS,
  CH02_VARIABLES,
  CH03_TYPES_OPERATORS,
  CH04_STRINGS_RUNES,
  CH05_CONTROL_FLOW,
  CH06_COLLECTIONS,
  CH07_FUNCTIONS,
  CH08_STRUCTS_INTERFACES,
  CH09_ERRORS_PACKAGES,
  CH10_CONCURRENCY,
];

export const ALL_LESSONS: Lesson[] = CHAPTERS.flatMap((ch) => ch.lessons);

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getChapterForLesson(lessonId: string): Chapter | undefined {
  return CHAPTERS.find((ch) => ch.lessons.some((l) => l.id === lessonId));
}
