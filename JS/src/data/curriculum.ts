import { PRIMER_CARDS, QUICK_STEPS } from './curriculumBasics';
import { CH01_LESSONS, CH01_META } from './chapters/ch01_start';
import { CH02_LESSONS, CH02_META } from './chapters/ch02_values';
import { CH03_LESSONS, CH03_META } from './chapters/ch03_decisions_loops';
import { CH04_LESSONS, CH04_META } from './chapters/ch04_functions';
import { CH05_LESSONS, CH05_META } from './chapters/ch05_text_numbers_dates';
import { CH06_LESSONS, CH06_META } from './chapters/ch06_collections';
import { CH07_LESSONS, CH07_META } from './chapters/ch07_objects_classes';
import { CH08_LESSONS, CH08_META } from './chapters/ch08_errors_quality';
import { CH09_LESSONS, CH09_META } from './chapters/ch09_async';
import { CH10_LESSONS, CH10_META } from './chapters/ch10_dom';
import { CH11_LESSONS, CH11_META } from './chapters/ch11_browser';
import { CH12_LESSONS, CH12_META } from './chapters/ch12_capstone';

export { PRIMER_CARDS, QUICK_STEPS };

export const CHAPTERS = [
  CH01_META,
  CH02_META,
  CH03_META,
  CH04_META,
  CH05_META,
  CH06_META,
  CH07_META,
  CH08_META,
  CH09_META,
  CH10_META,
  CH11_META,
  CH12_META,
];

export const LESSONS = [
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
  ...CH11_LESSONS,
  ...CH12_LESSONS,
];
