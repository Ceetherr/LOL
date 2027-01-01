/**
 * Single pinned source of truth for the Blood language snapshot taught in this course.
 * Never hardcode version numbers elsewhere — import from here.
 */
export const BLOOD_VERSION = 'v0.0.30';

export const BLOOD_OFFICIAL_REPO = 'https://github.com/anomalyco/blood';
export const BLOOD_LLMS_TXT_URL = 'https://blood-lang.org/llms.txt';
export const BLOOD_SITE_URL = 'https://blood-lang.org';

export const BLOOD_STATUS_COPY = {
  en: {
    preAlphaBanner: `Blood is pre-alpha; lessons written for ${BLOOD_VERSION}.`,
    simulatorShort: `Browser simulator (${BLOOD_VERSION})`,
    simulatorTitle: 'Simulator vs Real Blood',
    simulatorBody: `This page runs an educational browser simulator modeled after Blood ${BLOOD_VERSION} — not the real Blood compiler. Core syntax runs here, while system/verification features (TempDir, SimClock, Log.Sim, pkg/http, pkg/verify, concurrency, FFI) are marked "Real Blood only" with exact CLI commands.`,
    realOnlyBadge: `Real Blood only · ${BLOOD_VERSION}`,
    verifiedBadge: `verified · ${BLOOD_VERSION}`,
    unverifiedBadge: `unverified · ${BLOOD_VERSION}`,
    cliHintPrefix: 'Run with the real Blood CLI:',
    cliGuideHint: 'Offline docs inside the compiler: blood guide / blood map --sig',
  },
  fa: {
    preAlphaBanner: `زبان Blood هنوز pre-alpha هست؛ درس‌ها برای نسخه ${BLOOD_VERSION} نوشته شدن.`,
    simulatorShort: `شبیه‌ساز مرورگر (${BLOOD_VERSION})`,
    simulatorTitle: 'شبیه‌ساز در برابر Blood واقعی',
    simulatorBody: `اینجا یه شبیه‌ساز آموزشی توی مرورگره که بر اساس Blood نسخه ${BLOOD_VERSION} ساخته شده، نه کامپایلر واقعی. سینتکس‌های اصلی همین‌جا اجرا می‌شن، ولی قابلیت‌های سیستمی و تأیید (مثل TempDir، SimClock، Log.Sim، pkg/http، pkg/verify، همزمانی و FFI) با برچسب «فقط در Blood واقعی» و دستورهای CLI مشخص شدن.`,
    realOnlyBadge: `فقط در Blood واقعی · ${BLOOD_VERSION}`,
    verifiedBadge: `تأییدشده · ${BLOOD_VERSION}`,
    unverifiedBadge: `تأییدنشده · ${BLOOD_VERSION}`,
    cliHintPrefix: 'اجرا با CLI واقعی Blood:',
    cliGuideHint: 'مستندات آفلاین داخل کامپایلر: blood guide / blood map --sig',
  },
} as const;

export const BLOOD_DIAGNOSTIC_DOCS: Record<string, { en: string; fa: string }> = {
  unbound_name: {
    en: 'Blood could not find this name. For example, `println` does not exist — use `std.sys.Stdio.write_out("...\\n")?`. Bare `Some`/`None` in expressions also fail; write `.Some`/`.None`.',
    fa: 'اسم پیدا نشد. مثلاً `println` توی Blood وجود نداره — از `std.sys.Stdio.write_out("...\\n")?` استفاده کنید. توی عبارت‌ها هم به جای `Some`/`None` بنویسید `.Some`/`.None`.',
  },
  service_wiring: {
    en: 'You called a service without declaring it in `needs { ... }` or supplying it in `provide { ... }`. Example: `service_wiring: this call needs std.sys.Stdio`.',
    fa: 'یه سرویس بیرونی رو صدا زدید بدون اینکه توی `needs { ... }` یا `provide { ... }` اعلامش کنید.',
  },
  old_syntax: {
    en: 'Blood removed older syntax like `let mut`. Local `let` bindings are mutable by default; `mut` and `move` belong at call sites (`f(mut x)`, `f(move x)`).',
    fa: 'این نوشتار قدیمی دیگه توی Blood قبول نمی‌شه (مثلاً `let mut`). متغیرهای `let` پیش‌فرض قابل تغییرن و `mut`/`move` فقط سرِ جای صدا زدن تابع میان.',
  },
  use_after_move: {
    en: 'This value was transferred with `move` to another call, so it can no longer be used here. Pass it by borrow (default) or `.clone()` it first.',
    fa: 'این مقدار با `move` به یه جای دیگه منتقل شده و دیگه اینجا در دسترس نیست. یا بدون `move` (borrow) بفرستیدش یا قبلش `.clone()` بگیرید.',
  },
  linear_not_consumed: {
    en: 'A `linear` resource must be consumed exactly once (moved or closed) before leaving scope.',
    fa: 'مقدارهای `linear` حتماً باید دقیقاً یک‌بار قبل از خروج از اسکوپ مصرف یا بسته بشن.',
  },
  jump_out_of_defer: {
    en: 'Control flow cannot jump out of a `defer` or `errdefer` cleanup block.',
    fa: 'نمی‌شه با `return` یا `break` از وسط بلوک `defer` یا `errdefer` بیرون پرید.',
  },
  type_mismatch: {
    en: 'The value type does not match what this slot or function expects.',
    fa: 'نوع مقدار با چیزی که این متغیر یا تابع انتظار داره یکی نیست.',
  },
  syntax_error: {
    en: 'A syntax rule was broken — such as a missing quote, missing `}`, block comment `/* */`, or leading `.` in an enum declaration.',
    fa: 'یه قانون نوشتاری رعایت نشده — مثلاً کوتیشن یا `}` باز مونده، کامنت `/* */` نوشته شده، یا توی تعریف `enum` قبل از اسم حالت نقطه گذاشته شده.',
  },
  match_exhaustive: {
    en: 'Every variant of an enum must be handled in `match`, or covered with a wildcard `_ =>` arm.',
    fa: 'همه حالت‌های یک `enum` باید توی `match` پوشش داده بشن یا یه شاخه `_ =>` اضافه کنید.',
  },
  invalid_error_type: {
    en: 'A failure type listed in `fails { ... }` must be discardable.',
    fa: 'نوع خطای نوشته‌شده توی `fails { ... }` باید قابل رها کردن (discardable) باشه.',
  },
  bounds_check: {
    en: 'You indexed outside the valid range of a `Vec` or slice. Use `.get_cloned(i)` or `.get_view(i)` when absence is normal.',
    fa: 'ایندکس خارج از محدوده `Vec` یا برش (slice) بود. وقتی ممکنه آیتمی نباشه از `.get_cloned(i)` استفاده کنید.',
  },
  SilentCatch: {
    en: 'A `catch` arm swallowed every failure silently. Name expected failure types and forward the rest with `_ => ?`.',
    fa: 'یه شاخه `catch` همه خطاها رو بی‌صدا بلعید. خطاهای مورد انتظار رو با اسم بگیرید و بقیه رو با `_ => ?` پاس بدید.',
  },
  unsupported: {
    en: `This browser view is an educational simulator (${BLOOD_VERSION}), not the real Blood compiler. Run this code locally with \`blood check\` / \`blood run\`.`,
    fa: `اینجا فقط یه شبیه‌ساز آموزشی توی مرورگره (${BLOOD_VERSION})، نه کامپایلر واقعی Blood. برای این قابلیت از \`blood check\` / \`blood run\` روی سیستم خودتون استفاده کنید.`,
  },
};
