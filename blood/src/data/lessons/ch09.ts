import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH09_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'generics-basics',
    num: 64,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Generics <T>', fa: 'Blood واقعی: جنریک‌ها <T>' },
    short: { en: 'Generics <T>', fa: 'جنریک <T>' },
    summary: {
      en: 'Write reusable functions and data structures that stay strictly typed for any type `T`.',
      fa: 'توابع و ساختارهای قابل استفادهٔ مجدد بنویس که برای هر نوع `T` همچنان کاملاً تایپ‌شده می‌مونن.',
    },
    concept: { en: 'Generic type parameters', fa: 'پارامتر نوع جنریک' },
    minutes: 10,
    opening: [
      {
        en: 'You have already used generic types like `Vec<u64>` and `Option<str>`. Defining your own `<T>` lets you write one helper instead of duplicating it for every type.',
        fa: 'قبلاً نوع‌های جنریک مثل `Vec<u64>` و `Option<str>` رو دیدی. وقتی خودت `<T>` تعریف کنی، یه بار می‌نویسی و برای هر نوعی ازش استفاده می‌کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Generic identity & wrapper structs', fa: 'تابع و struct جنریک' },
        body: [
          {
            en: 'Full generic type-checking and monomorphization run inside the real Blood `v0.0.30` compiler.',
            fa: 'بررسی کامل نوع‌های جنریک توی کامپایلر واقعی Blood `v0.0.30` انجام می‌شه.',
          },
        ],
        code: `// Real Blood v0.0.30 (CLI: blood check)
namespace gen

struct Pair<T> {
    first: T,
    second: T,
}

fn identity<T>(x: T) -> T {
    x
}`,
      },
    ],
    syntax: 'fn first<T>(a: T, b: T) -> T { a }',
    syntaxParts: [{ token: '<T>', en: 'Type parameter filled in at each call site.', fa: 'پارامتر نوع که موقع فراخوانی پر می‌شه.' }],
    examples: [
      {
        title: { en: 'Generic Pair<T> struct', fa: 'ساختار جنریک Pair<T>' },
        realOnly: true,
        cliCommand: 'blood check',
        code: `// Real Blood v0.0.30 only (CLI: blood check)
namespace gen

struct Boxed<T> {
    value: T,
}`,
        desc: { en: 'User-defined generic structs/functions run in the real Blood compiler.', fa: 'ساختارها و توابع جنریک روی کامپایلر واقعی Blood بررسی می‌شن.' },
      },
    ],
    ref: [{ syntax: 'struct Name<T> { ... }', en: 'Generic struct definition.', fa: 'تعریف struct جنریک.', example: 'struct Pair<T> { a: T, b: T }' }],
    mistake: {
      title: { en: 'Using dynamic untyped values instead of <T>', fa: 'استفاده از نوع مبهم به‌جای <T>' },
      wrong: 'fn id(x: any) -> any { x }',
      right: 'fn id<T>(x: T) -> T { x }',
      en: 'Generics preserve exact types from input to output with zero runtime cost.',
      fa: 'جنریک نوع دقیق رو از ورودی تا خروجی بدون هزینهٔ اضافی نگه می‌داره.',
    },
    walkthrough: [{ line: 4, en: '`Pair<T>` works for `u64`, `str`, or any custom struct.', fa: '`Pair<T>` هم برای `u64` و `str` کار می‌کنه هم برای structهای خودت.' }],
    quiz: [
      {
        q: { en: 'What does `<T>` after a function name mean?', fa: '`<T>` بعد از اسم تابع یعنی چی؟' },
        options: [{ en: 'A generic type parameter', fa: 'یه پارامتر نوع جنریک' }, { en: 'A loop counter', fa: 'یه شمارنده حلقه' }],
        correct: 0,
        why: { en: '`<T>` lets the function work over any type `T`.', fa: '`<T>` می‌ذاره تابع برای هر نوع `T` کار کنه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Add `<T>` after `identity`.', fa: 'بعد از `identity` عبارت `<T>` رو بذار.' },
      broken: 'fn identity(x: T) -> T { x }',
      fixed: 'fn identity<T>(x: T) -> T { x }',
      code: 'unbound_type',
      why: { en: 'Declare every type parameter in `<...>` on the signature.', fa: 'هر پارامتر نوع باید توی `<...>` تعریف بشه.' },
    },
    task: {
      prompt: { en: 'Test `struct Pair<T>` locally using `blood check`.', fa: '`struct Pair<T>` رو روی سیستم خودت با `blood check` امتحان کن.' },
      starter: '// Real Blood only — run locally: blood check',
      solution: 'struct Pair<T> { first: T, second: T }',
      hints: [{ en: 'Put `<T>` right after the struct or function name.', fa: '`<T>` رو دقیقاً بعد از اسم struct یا تابع بذار.' }],
      keyTakeaway: { en: 'Generics eliminate copy-paste without giving up static type safety.', fa: 'جنریک کد تکراری رو حذف می‌کنه بدون اینکه امنیت نوع از دست بره.' },
    },
  }),

  makeBloodLesson({
    id: 'traits-and-impl',
    num: 65,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Traits & impl', fa: 'Blood واقعی: trait و impl' },
    short: { en: 'Traits & impl', fa: 'trait و impl' },
    summary: {
      en: 'Define shared behavior contracts with `trait` and implement them for your types with `impl`.',
      fa: 'قراردادهای رفتاری مشترک رو با `trait` تعریف کن و با `impl` برای نوع‌های خودت پیاده‌سازی‌شون کن.',
    },
    concept: { en: 'Traits & bounds', fa: 'trait و قید نوع' },
    minutes: 10,
    opening: [
      {
        en: 'Traits let generic code ask for specific capabilities on a type—for example, equality (`Eq`) or formatting (`Show`).',
        fa: 'traitها می‌ذارن کد جنریک فقط روی نوع‌هایی کار کنه که یه قابلیت مشخص دارن—مثلاً مقایسه (`Eq`) یا تبدیل به متن (`Show`).',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Declaring and implementing a trait', fa: 'تعریف و پیاده‌سازی trait' },
        body: [
          {
            en: 'Write a small trait describing one clear behavior, then implement it for structs that support it.',
            fa: 'یه trait کوچیک با یه رفتار مشخص بساز و برای structهایی که پشتیبانیش می‌کنن پیاده‌سازی کن.',
          },
        ],
        code: `// Real Blood v0.0.30 (CLI: blood check)
namespace traits_demo

trait Summarize {
    fn summary(self) -> str
}`,
      },
    ],
    syntax: 'trait Summarize {\n    fn summary(self) -> str\n}',
    syntaxParts: [{ token: 'trait Name', en: 'Shared behavioral contract.', fa: 'قرارداد رفتاری مشترک.' }],
    examples: [
      {
        title: { en: 'Trait contract skeleton', fa: 'اسکلت قرارداد trait' },
        realOnly: true,
        cliCommand: 'blood check',
        code: `// Real Blood v0.0.30 only (CLI: blood check)
// Check official Blood docs at blood-lang.org/llms.txt for exact impl syntax.`,
        desc: { en: 'Traits and `impl` blocks require the real Blood compiler.', fa: 'بلوک‌های `trait` و `impl` به کامپایلر واقعی Blood نیاز دارن.' },
      },
    ],
    ref: [{ syntax: 'trait Name { ... }', en: 'Defines a trait contract.', fa: 'تعریف یه قرارداد رفتاری.', example: 'trait Show { ... }' }],
    mistake: {
      title: { en: 'Overloading one trait with unrelated methods', fa: 'شلوغ کردن یه trait با متدهای نامربوط' },
      wrong: 'trait Everything { fn save() ... fn draw() ... fn email() ... }',
      right: 'trait Summarize { fn summary(self) -> str }',
      en: 'Small, focused traits are far easier to implement and compose.',
      fa: 'traitهای کوچیک و تک‌منظوره خیلی راحت‌تر پیاده‌سازی و ترکیب می‌شن.',
    },
    walkthrough: [{ line: 4, en: '`Summarize` requires a single `summary(self) -> str` method.', fa: '`Summarize` فقط یه متد `summary(self) -> str` می‌خواد.' }],
    quiz: [
      {
        q: { en: 'What is the main job of a `trait`?', fa: 'کار اصلی `trait` چیه؟' },
        options: [{ en: 'Describe shared behavior across types', fa: 'تعریف رفتار مشترک بین نوع‌های مختلف' }, { en: 'Allocate heap arrays', fa: 'ساختن آرایه روی heap' }],
        correct: 0,
        why: { en: 'Traits define reusable interfaces for types and generics.', fa: 'traitها واسط‌های قابل اشتراک برای نوع‌ها و جنریک‌ها می‌سازن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `trait` instead of `interface`.', fa: 'به‌جای `interface` از `trait` استفاده کن.' },
      broken: 'interface Show { fn show(self) -> str }',
      fixed: 'trait Show { fn show(self) -> str }',
      code: 'syntax_error',
      why: { en: 'Blood uses `trait`, not `interface`.', fa: 'Blood از `trait` استفاده می‌کنه، نه `interface`.' },
    },
    task: {
      prompt: { en: 'Define and check a small `trait` locally with `blood check`.', fa: 'یه `trait` کوچیک روی سیستم خودت بنویس و با `blood check` بررسیش کن.' },
      starter: '// Real Blood only — run locally: blood check',
      solution: 'trait Summarize { fn summary(self) -> str }',
      hints: [{ en: 'Check `blood-lang.org/llms.txt` for current `impl` syntax in `v0.0.30`.', fa: 'برای نحو دقیق `impl` توی `v0.0.30` فایل `blood-lang.org/llms.txt` رو چک کن.' }],
      keyTakeaway: { en: 'Prefer small single-purpose traits so generic functions stay minimal.', fa: 'traitها رو کوچیک و متمرکز نگه دار تا توابع جنریک ساده بمونن.' },
    },
  }),

  makeBloodLesson({
    id: 'closures',
    num: 66,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Closures', fa: 'Blood واقعی: کلوژرها' },
    short: { en: 'Closures', fa: 'کلوژرها' },
    summary: {
      en: 'Pass small inline functions to helpers like `map`, `filter`, and custom callbacks in real Blood.',
      fa: 'توابع کوچیک و خطی رو به متدهایی مثل `map`، `filter` و callbackهای خودت توی Blood واقعی پاس بده.',
    },
    concept: { en: 'Anonymous functions / closures', fa: 'توابع ناشناس و کلوژر' },
    minutes: 9,
    opening: [
      {
        en: 'Closures let you write a tiny transformation right at the call site and capture nearby local variables without naming a separate top-level function.',
        fa: 'کلوژرها می‌ذارن همون‌جا سر خط فراخوانی یه تابع کوچیک بنویسی و حتی متغیرهای کناری رو هم بگیری، بدون اینکه یه تابع جداگانه تعریف کنی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Closures in real Blood v0.0.30', fa: 'کلوژر در Blood واقعی v0.0.30' },
        body: [
          {
            en: 'Because closure capture and higher-order type inference run in the real compiler, test closure code with `blood check` / `blood run`.',
            fa: 'چون گرفتن متغیرها و استنتاج نوع کلوژرها توی کامپایلر واقعی انجام می‌شه، کدش رو با `blood check` / `blood run` اجرا کن.',
          },
        ],
        code: `// Real Blood v0.0.30 (CLI: blood run)
// Pass closures inline: |x| x * 2`,
      },
    ],
    syntax: '|x| x * 2',
    syntaxParts: [{ token: '|x|', en: 'Closure parameter list.', fa: 'لیست پارامترهای کلوژر.' }],
    examples: [
      {
        title: { en: 'Transforming items inline', fa: 'تبدیل خطی عناصر' },
        realOnly: true,
        cliCommand: 'blood run',
        code: `// Real Blood v0.0.30 only (CLI: blood run)
// Verify exact collection iterator/closure helpers with:
//   blood map --sig 'Vec.*'`,
        desc: { en: 'Closure syntax and capture rules execute in the real Blood toolchain.', fa: 'کلوژرها و قوانین capture فقط روی کامپایلر واقعی اجرا می‌شن.' },
      },
    ],
    ref: [{ syntax: '|x| expr', en: 'Inline closure.', fa: 'کلوژر خطی.', example: '|n| n + 1' }],
    mistake: {
      title: { en: 'Writing JS arrow syntax in Blood', fa: 'نوشتن سینتکس فلش JS در Blood' },
      wrong: '(x) => x * 2',
      right: '|x| x * 2',
      en: 'Blood uses pipe closure parameters (`|x| body`), not JavaScript `=>`.',
      fa: 'Blood برای کلوژر از `|x| body` استفاده می‌کنه، نه `=>` جاوااسکریپت.',
    },
    walkthrough: [{ line: 2, en: 'Confirm exact `Vec` callback methods with `blood map --sig`.', fa: 'متدهای دقیق callback روی `Vec` رو با `blood map --sig` چک کن.' }],
    quiz: [
      {
        q: { en: 'How do closures wrap parameters in Blood?', fa: 'پارامترهای کلوژر توی Blood بین چی قرار می‌گیرن؟' },
        options: [{ en: '|x|', fa: '|x|' }, { en: '=> x <=', fa: '=> x <=' }],
        correct: 0,
        why: { en: 'Closures use `|params| expr`.', fa: 'کلوژرها فرم `|params| expr` دارن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Convert the JS arrow into a Blood closure.', fa: 'فلش JS رو به کلوژر Blood تبدیل کن.' },
      broken: '(x) => x + 1',
      fixed: '|x| x + 1',
      code: 'syntax_error',
      why: { en: 'Use `|x| x + 1` in Blood.', fa: 'توی Blood بنویس `|x| x + 1`.' },
    },
    task: {
      prompt: { en: 'Run `blood map --sig \'Vec.*\'` locally to inspect closure-accepting methods.', fa: 'روی سیستم خودت `blood map --sig \'Vec.*\'` رو اجرا کن تا متدهای کلوژرپذیر رو ببینی.' },
      starter: '// Real Blood only — run locally: blood run',
      solution: '|x| x * 2',
      hints: [{ en: 'Pipe bars `|...|` surround closure inputs.', fa: 'خط‌های عمودی `|...|` دور ورودی کلوژر قرار می‌گیرن.' }],
      keyTakeaway: { en: 'Closures keep short data pipelines readable without extra boilerplate.', fa: 'کلوژرها تبدیل‌های کوتاه رو بدون کد اضافی خوانا نگه می‌دارن.' },
    },
  }),

  makeBloodLesson({
    id: 'services-and-layers',
    num: 67,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Services & layers', fa: 'Blood واقعی: service و لایه‌بندی' },
    short: { en: 'Services & layers', fa: 'service و لایه' },
    summary: {
      en: 'Define your own application capabilities (services) and wire real or mock layers cleanly in `main` and tests.',
      fa: 'قابلیت‌های اختصاصی برنامهٔ خودت (service) رو تعریف کن و توی `main` و تست‌ها لایهٔ واقعی یا شبیه‌ساز رو تمیز وصل کن.',
    },
    concept: { en: 'Custom services & providers', fa: 'سرویس‌های اختصاصی' },
    minutes: 11,
    opening: [
      {
        en: 'You already used built-in services like `std.sys.Stdio` and `std.sys.Fs`. Real Blood lets you define your own services (for example, a user store or notifier) so business logic never hardcodes a database or API client.',
        fa: 'قبلاً سرویس‌های آماده مثل `std.sys.Stdio` و `std.sys.Fs` رو دیدی. توی Blood واقعی می‌تونی سرویس‌های خودت رو هم تعریف کنی تا منطق اصلی به دیتابیس یا کلاینت خاصی قفل نشه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Designing thin capability boundaries', fa: 'طراحی مرزهای باریک برای سرویس‌ها' },
        body: [
          {
            en: 'Declare what the business logic needs, then wire production vs test handlers at the edges.',
            fa: 'توی منطق اصلی فقط اعلام کن چه توانایی‌ای لازمه، و پیاده‌سازی واقعی یا تستی رو فقط توی مرز برنامه وصل کن.',
          },
        ],
        code: `// Real Blood v0.0.30 (CLI: blood check / blood test)
// Define domain service -> declare in needs { ... } -> provide handler in main/test.`,
      },
    ],
    syntax: 'service / effect -> needs { MyService } -> provide { ... }',
    syntaxParts: [{ token: 'service', en: 'Custom capability contract for app boundaries.', fa: 'قرارداد قابلیت اختصاصی در مرز برنامه.' }],
    examples: [
      {
        title: { en: 'Hexagonal effect layering', fa: 'لایه‌بندی بر پایه اثرها' },
        realOnly: true,
        cliCommand: 'blood check',
        code: `// Real Blood v0.0.30 only (CLI: blood check)
// Check current docs at blood-lang.org/llms.txt for exact service/layer declarations.`,
        desc: { en: 'Custom service/layer wiring runs in the real Blood toolchain.', fa: 'اتصال سرویس‌ها و لایه‌های اختصاصی توی کامپایلر واقعی انجام می‌شه.' },
      },
    ],
    ref: [{ syntax: 'needs { MyService }', en: 'Requests an app-defined service.', fa: 'درخواست یه سرویس اختصاصی.', example: 'needs { Clock }' }],
    mistake: {
      title: { en: 'Hardcoding production adapters inside pure logic', fa: 'وابسته کردن منطق اصلی به آداپتور واقعی' },
      wrong: '// Open real DB directly inside discount calculation',
      right: '// Keep discount pure; push service needs to the outer handler',
      en: 'Keep domain logic pure and wire real services once at the program edge.',
      fa: 'منطق اصلی رو خالص نگه دار و سرویس‌های واقعی رو فقط یه بار در لبهٔ برنامه وصل کن.',
    },
    walkthrough: [{ line: 2, en: 'Follow the pattern: define → `needs` → `provide`.', fa: 'الگو همیشه همینه: تعریف → `needs` → `provide`.' }],
    quiz: [
      {
        q: { en: 'Where should real vs test service layers be wired?', fa: 'لایهٔ واقعی و تستی سرویس‌ها کجا باید به هم وصل بشن؟' },
        options: [{ en: 'At the edges (`main` and `test` blocks)', fa: 'توی لبه‌های برنامه (`main` و بلوک‌های `test`)' }, { en: 'Deep inside every math helper', fa: 'داخل هر تابع محاسباتی کوچک' }],
        correct: 0,
        why: { en: 'Wiring at the edge keeps core logic pure and reusable.', fa: 'وصل کردن در لبهٔ برنامه، هستهٔ اصلی رو خالص و تست‌پذیر نگه می‌داره.' },
      },
    ],
    breakFix: {
      prompt: { en: 'List the three-part capability flow in order.', fa: 'ترتیب سه‌مرحله‌ای قابلیت‌ها رو بنویس.' },
      broken: 'provide -> hardcode -> ignore',
      fixed: 'define -> needs -> provide',
      code: 'architecture_tip',
      why: { en: 'Define the service, declare it with `needs`, wire it with `provide`.', fa: 'سرویس رو تعریف کن، با `needs` اعلامش کن، و با `provide` تأمینش کن.' },
    },
    task: {
      prompt: { en: 'Sketch a service boundary in your local Blood project and check it with `blood check`.', fa: 'توی یه پروژه واقعی Blood مرز یه سرویس رو طراحی کن و با `blood check` امتحانش کن.' },
      starter: '// Real Blood only — run locally: blood check',
      solution: '// define -> needs -> provide',
      hints: [{ en: 'Start from the smallest interface your caller needs.', fa: 'از کوچک‌ترین واسطی که صدا‌زننده واقعاً لازم داره شروع کن.' }],
      keyTakeaway: { en: 'Algebraic effects and services turn dependency injection into language syntax.', fa: 'سرویس‌ها تزریق وابستگی رو به یه ساختار ساده و چک‌شده توی خود زبان تبدیل می‌کنن.' },
    },
  }),

  makeBloodLesson({
    id: 'concurrency-tasks',
    num: 68,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood test',
    title: { en: 'Real Blood: Structured concurrency & tasks', fa: 'Blood واقعی: همزمانی ساختاریافته و taskها' },
    short: { en: 'Tasks', fa: 'taskها' },
    summary: {
      en: 'Run concurrent work safely inside scoped tasks (`std.tasks`) so background jobs never leak past their parent.',
      fa: 'کارهای همزمان رو توی taskهای محدود (`std.tasks`) اجرا کن تا هیچ کار پس‌زمینه‌ای بعد از تموم شدن والدش سرگردان نمونه.',
    },
    concept: { en: 'Structured concurrency', fa: 'همزمانی ساختاریافته' },
    minutes: 10,
    opening: [
      {
        en: 'Unstructured threads easily outlive the request that spawned them. Structured concurrency keeps child tasks tied to their parent scope—if the parent ends or cancels, children settle cleanly.',
        fa: 'threadهای بی‌ساختار خیلی راحت از درخواستی که ساختتشون بیشتر زنده می‌مونن. توی همزمانی ساختاریافته، taskهای فرزند به محدودهٔ والد گره خوردن و تمیز بسته می‌شن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Testing concurrent logic with SimClock', fa: 'تست همزمانی با SimClock' },
        body: [
          {
            en: 'Pair `std.tasks` with `std.tasks.SimClock` so concurrent timeouts and races stay reproducible under `blood test`.',
            fa: 'وقتی `std.tasks` رو با `std.tasks.SimClock` ترکیب کنی، تست‌های timeout و همزمانی کاملاً تکرارپذیر می‌شن.',
          },
        ],
        code: `// Real Blood v0.0.30 CLI lookup:
//   blood map --sig 'std.tasks.*'`,
      },
    ],
    syntax: 'blood map --sig \'std.tasks.*\'',
    syntaxParts: [{ token: 'std.tasks', en: 'Structured task spawning and coordination.', fa: 'ایجاد و هماهنگی ساختاریافته taskها.' }],
    examples: [
      {
        title: { en: 'Inspecting std.tasks APIs', fa: 'بررسی APIهای std.tasks' },
        realOnly: true,
        cliCommand: 'blood test',
        code: `// Real Blood v0.0.30 only (CLI: blood test)
// Inspect exact task APIs locally with: blood map --sig 'std.tasks.*'`,
        desc: { en: 'Concurrent task execution requires the real Blood runtime.', fa: 'اجرای taskهای همزمان به زمان اجرای واقعی Blood نیاز داره.' },
      },
    ],
    ref: [{ syntax: 'std.tasks', en: 'Structured concurrency module.', fa: 'ماژول همزمانی ساختاریافته.', example: 'std.tasks.SimClock' }],
    mistake: {
      title: { en: 'Spawning fire-and-forget tasks without scope ownership', fa: 'رها کردن task بدون مالکیت مشخص' },
      wrong: '// Spawn detached background work with no cancellation',
      right: '// Keep tasks owned by a parent scope via std.tasks',
      en: 'Scoped tasks prevent silent leaks and make errors observable.',
      fa: 'taskهای محدود از نشت منابع جلوگیری می‌کنن و خطاها رو قابل دیدن نگه می‌دارن.',
    },
    walkthrough: [{ line: 2, en: 'Check `std.tasks.*` locally for exact `v0.0.30` signatures.', fa: 'امضاهای دقیق `v0.0.30` رو با `std.tasks.*` چک کن.' }],
    quiz: [
      {
        q: { en: 'What is the big benefit of structured concurrency?', fa: 'مزیت اصلی همزمانی ساختاریافته چیه؟' },
        options: [
          { en: 'Child tasks cannot leak past their parent scope', fa: 'taskهای فرزند نمی‌تونن از محدودهٔ والد نشت کنن' },
          { en: 'Eliminates the need for error handling', fa: 'نیاز به مدیریت خطا رو از بین می‌بره' },
        ],
        correct: 0,
        why: { en: 'Scopes tie task lifetime and cancellation cleanly.', fa: 'محدوده‌ها عمر و لغو taskها رو تمیز مدیریت می‌کنن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Use `blood map` to inspect `std.tasks.*`.', fa: 'دستور `blood map` رو برای `std.tasks.*` اصلاح کن.' },
      broken: 'blood run-tasks',
      fixed: "blood map --sig 'std.tasks.*'",
      code: 'cli_usage',
      why: { en: '`blood map --sig` shows exact signatures for `std.tasks`.', fa: '`blood map --sig` امضاهای دقیق `std.tasks` رو نشون می‌ده.' },
    },
    task: {
      prompt: { en: 'Inspect `blood map --sig \'std.tasks.*\'` locally and review cancellation helpers.', fa: 'روی سیستم خودت `blood map --sig \'std.tasks.*\'` رو اجرا کن و ابزارهای لغو تسک رو ببین.' },
      starter: '// Real Blood only — run locally: blood test',
      solution: "// blood map --sig 'std.tasks.*'",
      hints: [{ en: 'Combine `std.tasks` tests with `SimClock`.', fa: 'تست‌های `std.tasks` رو با `SimClock` ترکیب کن.' }],
      keyTakeaway: { en: 'Every background task should have a clear owner scope.', fa: 'هر کار پس‌زمینه باید یه محدودهٔ مالک مشخص داشته باشه.' },
    },
  }),

  makeBloodLesson({
    id: 'budgets-perf',
    num: 69,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Budgets & performance', fa: 'Blood واقعی: بودجه و کارایی' },
    short: { en: 'Budgets & perf', fa: 'بودجه و کارایی' },
    summary: {
      en: 'Keep hot paths fast and explicit using Blood’s ownership rules, slices, and performance checks in the real toolchain.',
      fa: 'مسیرهای حساس برنامه رو با قوانین مالکیت، اسلایس‌ها و ابزارهای بررسی کارایی Blood سریع و کنترل‌شده نگه دار.',
    },
    concept: { en: 'Zero-copy & resource budgets', fa: 'کارایی و بودجه منابع' },
    minutes: 8,
    opening: [
      {
        en: 'Before micro-optimizing, lean on Blood’s natural strengths: borrow by default (avoid extra `.clone()`), keep data in `Vec<T>`, and benchmark with the real compiler rather than guessing.',
        fa: 'قبل از بهینه‌سازی‌های ریز، از نقاط قوت ذاتی Blood استفاده کن: قرض گرفتن پیش‌فرض (پرهیز از `.clone()` اضافه)، نگهداری داده توی `Vec<T>` و اندازه‌گیری روی کامپایلر واقعی به‌جای حدس زدن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Measure with the real compiler', fa: 'اندازه‌گیری روی کامپایلر واقعی' },
        body: [
          {
            en: 'Always verify performance with real `v0.0.30` release builds—browser simulator speed does not reflect native Blood codegen.',
            fa: 'کارایی رو همیشه روی build واقعی `v0.0.30` اندازه بگیر—سرعت شبیه‌ساز مرورگر هیچ ربطی به سرعت کد نیتیو Blood نداره.',
          },
        ],
        code: `// Real Blood v0.0.30 workflow:
// 1. Keep borrowing default; clone only when ownership is needed.
// 2. Build/test with the real Blood compiler.
// 3. Profile before rewriting clear code.`,
      },
    ],
    syntax: 'blood build --release',
    syntaxParts: [{ token: 'blood build', en: 'Produces native compiled output.', fa: 'خروجی کامپایل‌شده نیتیو تولید می‌کنه.' }],
    examples: [
      {
        title: { en: 'Checklist for fast Blood code', fa: 'چک‌لیست کد سریع در Blood' },
        realOnly: true,
        cliCommand: 'blood check',
        code: `// Real Blood v0.0.30 only
// Prefer borrowing params over unnecessary .clone() calls.`,
        desc: { en: 'Native codegen and performance budgets only exist in the real compiler.', fa: 'کد نیتیو و بودجهٔ کارایی فقط توی کامپایلر واقعی معنی دارن.' },
      },
    ],
    ref: [{ syntax: 'f(x)', en: 'Borrows by default with zero copy.', fa: 'قرض گرفتن پیش‌فرض بدون کپی.', example: 'len(items)' }],
    mistake: {
      title: { en: 'Calling .clone() on every parameter by habit', fa: 'زدن .clone() روی همهٔ پارامترها از روی عادت' },
      wrong: 'fn count(xs: Vec<u64>) { let c = xs.clone() ... }',
      right: 'fn count(xs: Vec<u64>) -> u64 { xs.len() }',
      en: 'Borrowing is the default—only clone when you genuinely need a separate owned copy.',
      fa: 'قرض گرفتن پیش‌فرضه—فقط وقتی واقعاً به کپی جداگانه نیاز داری `.clone()` بزن.',
    },
    walkthrough: [{ line: 2, en: 'Borrowing keeps hot loops free of hidden allocations.', fa: 'قرض گرفتن حلقه‌های حساس رو از تخصیص حافظهٔ پنهان دور نگه می‌داره.' }],
    quiz: [
      {
        q: { en: 'Should you measure Blood performance in the browser simulator?', fa: 'آیا باید سرعت Blood رو توی شبیه‌ساز مرورگر اندازه گرفت؟' },
        options: [{ en: 'No—always measure real compiled Blood binaries', fa: 'نه—همیشه خروجی کامپایل‌شده واقعی رو بسنج' }, { en: 'Yes—simulator speed is identical', fa: 'آره—سرعتشون یکیه' }],
        correct: 0,
        why: { en: 'The browser simulator is an interpreter for learning only.', fa: 'شبیه‌ساز مرورگر فقط یه مفسر برای یادگیریه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Remove the unnecessary `.clone()` call.', fa: 'فراخوانی اضافی `.clone()` رو بردار.' },
      broken: 'let n = items.clone().len()',
      fixed: 'let n = items.len()',
      code: 'perf_tip',
      why: { en: 'Reading `.len()` only needs a borrow.', fa: 'خوندن `.len()` فقط یه قرض‌گرفتن می‌خواد، نه کپی کامل.' },
    },
    task: {
      prompt: { en: 'Review one of your real Blood files and remove any unnecessary `.clone()` calls.', fa: 'یه فایل واقعی Blood رو مرور کن و `.clone()`های غیرضروری رو حذف کن.' },
      starter: '// Real Blood only — run locally: blood check',
      solution: '// Prefer borrowing over unnecessary .clone()',
      hints: [{ en: 'If a helper only reads a value, do not clone before passing it.', fa: 'اگه تابع فقط مقدار رو می‌خونه، قبل از پاس دادنش کپی نکن.' }],
      keyTakeaway: { en: 'Borrow first, clone intentionally, and benchmark only native builds.', fa: 'اول قرض بده، آگاهانه کپی کن و فقط build نیتیو رو بنچمارک بگیر.' },
    },
  }),

  makeBloodLesson({
    id: 'project-structure',
    num: 70,
    chapter: 9,
    simulatorRunnable: false,
    cliCommand: 'blood check',
    title: { en: 'Real Blood: Multi-file project layout', fa: 'Blood واقعی: ساختار پروژهٔ چندفایلی' },
    short: { en: 'Project layout', fa: 'ساختار پروژه' },
    summary: {
      en: 'Structure a real Blood repository cleanly into focused namespaces, unit tests, and integration tests.',
      fa: 'یه پروژهٔ واقعی Blood رو تمیز به namespaceهای متمرکز، تست‌های واحد و تست‌های یکپارچه تقسیم کن.',
    },
    concept: { en: 'Packages & modules', fa: 'پکیج‌ها و ماژول‌ها' },
    minutes: 8,
    opening: [
      {
        en: 'Keep pure domain logic in small namespaces, keep tests beside the code they verify (using `MemFs`, `SimClock`, `Stdio.Null`), and keep `main.blood` as a thin wiring shell.',
        fa: 'منطق خالص رو توی namespaceهای کوچیک بذار، تست‌ها رو کنار همون کد (با `MemFs` و `SimClock` و `Stdio.Null`) نگه دار، و `main.blood` رو فقط یه پوستهٔ نازک برای اتصال سرویس‌ها کن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'A clean starter layout', fa: 'یه ساختار شروع تمیز' },
        body: [
          {
            en: 'This layout scales comfortably from a weekend CLI tool to a multi-package service.',
            fa: 'این ساختار از یه ابزار کوچیک خط فرمان تا یه سرویس چندپکیجی به‌خوبی جواب می‌ده.',
          },
        ],
        code: `// my_app/
//   main.blood      — thin wiring shell (pub fn main)
//   model.blood     — structs, enums, pure helpers
//   store.blood     — MemFs/Fs persistence functions
//   tests.blood     — unit & integration tests (blood test)`,
      },
    ],
    syntax: 'blood check && blood test',
    syntaxParts: [{ token: 'main.blood', en: 'Wires real providers and calls core logic.', fa: 'سرویس‌های واقعی رو وصل می‌کنه و منطق اصلی رو صدا می‌زنه.' }],
    examples: [
      {
        title: { en: 'Suggested Blood project tree', fa: 'درخت پیشنهادی پروژهٔ Blood' },
        realOnly: true,
        cliCommand: 'blood check',
        code: `// Keep domain logic pure in model.blood
// Keep I/O behind needs { ... } in store.blood
// Wire providers once in main.blood`,
        desc: { en: 'Multi-file projects compile and link via the real Blood CLI.', fa: 'پروژه‌های چندفایلی توسط CLI واقعی Blood کامپایل و لینک می‌شن.' },
      },
    ],
    ref: [{ syntax: 'blood test', en: 'Runs all tests across the project.', fa: 'اجرای همهٔ تست‌های پروژه.', example: 'blood test' }],
    mistake: {
      title: { en: 'Putting everything inside one giant main()', fa: 'ریختن کل برنامه توی یه main() غول‌پیکر' },
      wrong: '// 800 lines of logic, I/O, and parsing inside main()',
      right: '// Split pure model, I/O module, tests, and thin main',
      en: 'Thin `main` functions make code easy to read, test, and reuse.',
      fa: 'تابع `main` کوتاه باعث می‌شه کد راحت‌تر خونده، تست و دوباره استفاده بشه.',
    },
    walkthrough: [{ line: 2, en: 'Each file has one clear responsibility.', fa: 'هر فایل یه مسئولیت روشن داره.' }],
    quiz: [
      {
        q: { en: 'What belongs in `main.blood`?', fa: 'چه چیزی باید توی `main.blood` باشه؟' },
        options: [{ en: 'Thin provider wiring and top-level calls', fa: 'اتصال سرویس‌ها و فراخوانی سطح بالا' }, { en: 'All tests and domain models crammed together', fa: 'همهٔ تست‌ها و مدل‌ها یکجا' }],
        correct: 0,
        why: { en: 'Keep `main` minimal and push reusable logic into pure modules.', fa: '`main` رو کوتاه نگه دار و منطق قابل استفاده رو بذار توی ماژول‌های خالص.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Order the project commands: check before test.', fa: 'ترتیب درست دستورات بررسی و تست رو بنویس.' },
      broken: 'blood run-broken-first',
      fixed: 'blood check && blood test',
      code: 'workflow_tip',
      why: { en: 'Type-check first with `blood check`, then execute `blood test`.', fa: 'اول با `blood check` چک کن، بعد `blood test` رو اجرا کن.' },
    },
    task: {
      prompt: { en: 'Initialize a small multi-file project locally and pass `blood check && blood test`.', fa: 'روی سیستم خودت یه پروژهٔ کوچک چندفایلی بساز و `blood check && blood test` رو با موفقیت اجرا کن.' },
      starter: '// Real Blood only — run locally: blood check',
      solution: '// model.blood + store.blood + main.blood',
      hints: [{ en: 'Keep `store.blood` testable with `std.sys.MemFs`.', fa: '`store.blood` رو طوری بنویس که با `std.sys.MemFs` تست‌پذیر باشه.' }],
      keyTakeaway: { en: 'Clean boundaries turn growing projects into calm, maintainable code.', fa: 'مرزبندی تمیز باعث می‌شه پروژه‌های بزرگ هم ساده و قابل نگهداری بمونن.' },
    },
  }),
];
