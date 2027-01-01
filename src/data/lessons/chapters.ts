import type { BloodChapterMeta } from './types';

export const BLOOD_CHAPTERS: BloodChapterMeta[] = [
  {
    id: 1,
    code: 'CH.01',
    title: { en: 'Orientation', fa: 'آشنایی و شروع' },
    subtitle: {
      en: 'What programming is, installing Blood, first output, running code, and reading errors.',
      fa: 'برنامه‌نویسی چیه، نصب ابزار واقعی Blood، اولین خروجی، اجرای کد و خوندن خطاها.',
    },
  },
  {
    id: 2,
    code: 'CH.02',
    title: { en: 'Fundamentals', fa: 'مبانی زبان' },
    subtitle: {
      en: 'Comments, let, numbers, booleans, text, operators, if, match, loops, and functions.',
      fa: 'توضیح در کد، let، عددها، منطقی‌ها، متن، عملگرها، شرط، match، حلقه و تابع.',
    },
  },
  {
    id: 3,
    code: 'CH.03',
    title: { en: 'Data Modeling', fa: 'مدل‌سازی داده‌ها' },
    subtitle: {
      en: 'Tuples, structs, updates, methods, enums, Option, if is / let else, and @derive.',
      fa: 'تاپل، struct، به‌روزرسانی، متد، enum، Option، if is / let else و @derive.',
    },
  },
  {
    id: 4,
    code: 'CH.04',
    title: { en: 'Ownership & Memory', fa: 'مالکیت و حافظه' },
    subtitle: {
      en: 'Copy vs move, borrowing, call-site mut/move, .clone(), use_after_move, and linear.',
      fa: 'کپی یا انتقال، قرض‌دادن، mut و move کنار فراخوانی، .clone()، خطای استفاده بعد از انتقال و linear.',
    },
  },
  {
    id: 5,
    code: 'CH.05',
    title: { en: 'Collections & Text', fa: 'مجموعه‌ها و متن' },
    subtitle: {
      en: 'Vec, safe indexing, Map, Set, slices, std.text helpers, and Bytes/chars.',
      fa: 'Vec، خوندن امن، Map، Set، اسلایس، ابزارهای std.text و Bytes/chars.',
    },
  },
  {
    id: 6,
    code: 'CH.06',
    title: { en: 'Errors & Cleanup', fa: 'خطاها و پاک‌سازی' },
    subtitle: {
      en: 'fails/fail, ?, ??, try/catch, standard error types, defer, and errdefer.',
      fa: 'fails/fail، ؟، ؟؟، try/catch، نوع‌خطاهای استاندارد، defer و errdefer.',
    },
  },
  {
    id: 7,
    code: 'CH.07',
    title: { en: 'Effects & Verification', fa: 'اثرات و آزمون' },
    subtitle: {
      en: 'needs, Stdio.Null, MemFs, unit tests, TempDir, SimClock, Log.Sim, and pkg/verify.',
      fa: 'needs، Stdio.Null، MemFs، تست واحد، TempDir، SimClock، Log.Sim و pkg/verify.',
    },
  },
  {
    id: 8,
    code: 'CH.08',
    title: { en: 'Real Programs', fa: 'برنامه‌های واقعی' },
    subtitle: {
      en: 'Namespaces, pub/priv, match guards & |, dbg, CLI I/O, HTTP TestServer, and JSON.',
      fa: 'namespace، pub/priv، شرط در match و |، dbg، ورودی/خروجی CLI، HTTP TestServer و JSON.',
    },
  },
  {
    id: 9,
    code: 'CH.09',
    title: { en: 'Going Pro', fa: 'مسیر حرفه‌ای' },
    subtitle: {
      en: 'Generics, traits & impl, closures, services/layers, concurrency, @budget, and packages.',
      fa: 'جنریک‌ها، trait و impl، کلوژرها، service/layer، همزمانی، @budget و ساختار پروژه.',
    },
  },
  {
    id: 10,
    code: 'CH.10',
    title: { en: 'Capstones', fa: 'پروژه‌های پایانی' },
    subtitle: {
      en: 'End-to-end programs combining data modeling, collections, errors, MemFs tests, and HTTP.',
      fa: 'برنامه‌های کامل از صفر تا صد با مدل‌سازی داده، مجموعه، مدیریت خطا، تست MemFs و HTTP.',
    },
  },
];
