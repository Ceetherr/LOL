import { makeBloodLesson, type FullBloodLesson } from './types';

export const CH01_LESSONS: FullBloodLesson[] = [
  makeBloodLesson({
    id: 'what-is-programming',
    num: 1,
    chapter: 1,
    title: { en: 'What programming is & why Blood exists', fa: 'برنامه‌نویسی چیه و Blood برای چی ساخته شده؟' },
    short: { en: 'What is Blood', fa: 'Blood چیه' },
    summary: {
      en: 'Start from absolute zero: what a program is, what a compiler checks, and what makes Blood different.',
      fa: 'از صفر مطلق شروع می‌کنیم: برنامه چیه، کامپایلر دقیقاً چی رو چک می‌کنه و فرق Blood با بقیه زبان‌ها چیه.',
    },
    concept: { en: 'Programs & compiler', fa: 'برنامه و کامپایلر' },
    minutes: 9,
    verification: 'verified',
    opening: [
      {
        en: 'A program is simply a clear, step-by-step recipe written for a computer. Computers are extraordinarily fast, yet they cannot guess what you meant — every action, data shape, and edge case has to be spelled out.',
        fa: 'برنامه یعنی یه دستورپخت دقیق و قدم‌به‌قدم که برای کامپیوتر می‌نویسی. کامپیوتر خیلی سریعه، ولی نمی‌تونه حدس بزنه منظورت چیه؛ پس هر کار، هر نوع داده و هر حالت خاص باید روشن و شفاف گفته بشه.',
      },
      {
        en: 'Before your Blood code runs, a tool called the compiler reads every line and checks for mistakes: missing quotes, mismatched numbers and text, or forgotten error cases. Finding bugs before running saves hours of confusion.',
        fa: 'قبل از اینکه کد Blood اجرا بشه، یه ابزار به اسم کامپایلر خط‌به‌خط می‌خونتش و اشتباه‌ها رو می‌گیره: کوتیشن جاافتاده، قاطی‌شدن عدد و متن، یا حالت خطایی که یادت رفته هندلش کنی. گرفتن باگ قبل از اجرا یعنی خیلی کمتر سردرگم می‌شی.',
      },
      {
        en: 'Blood goes one step further than most languages: it makes external access explicit. If a function prints to the screen, touches a file, or can fail, its signature says so right up front.',
        fa: 'Blood یه قدم از خیلی از زبان‌ها جلوتر می‌ره: دسترسی به دنیای بیرون رو کاملاً شفاف می‌کنه. اگه یه تابع روی صفحه متن چاپ کنه، به فایلی دست بزنه یا ممکنه خطا بده، همون اول توی امضای تابع نوشته‌شده.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Source code vs running program', fa: 'فرق کد متنی با برنامهٔ در حال اجرا' },
        body: [
          {
            en: 'You write text in a `.blood` file. That file is called source code. Humans read it; the Blood compiler translates and verifies it so the computer can execute it safely.',
            fa: 'تو توی یه فایل با پسوند `.blood` متن می‌نویسی. به این فایل می‌گن کد منبع (source code). آدم‌ها می‌خوننش، و کامپایلر Blood ترجمه و بررسیش می‌کنه تا کامپیوتر بتونه امن اجراش کنه.',
          },
          {
            en: 'In this course you have two environments: the browser simulator (great for learning core logic immediately) and the real Blood v0.0.30 CLI on your own computer. Whenever a lesson needs features outside the simulator, we label it clearly as "Real Blood only".',
            fa: 'توی این دوره دو تا محیط داری: شبیه‌ساز مرورگر (برای یادگیری سریع و فوری منطق اصلی) و ابزار واقعی Blood v0.0.30 روی سیستم خودت. هر جا درسی نیازمند قابلیتی خارج از شبیه‌ساز باشه، خیلی شفاف برچسب «فقط در Blood واقعی» می‌زنیم.',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Ready to learn Blood!\\n")?
}`,
        file: 'main.blood',
      },
      {
        heading: { en: 'Three promises Blood makes', fa: 'سه قولی که Blood می‌ده' },
        body: [
          {
            en: 'First, explicit effects (`needs { ... }`): hidden file or terminal calls cannot surprise you inside a helper function.',
            fa: 'اول، اثرهای شفاف (`needs { ... }`): هیچ تابعی نمی‌تونه یواشکی به فایل یا ترمینال دسترسی داشته باشه و غافلگیرت کنه.',
          },
          {
            en: 'Second, typed errors (`fails { ... }`): failure paths are part of the function contract rather than invisible crashes.',
            fa: 'دوم، خطاهای تایپ‌شده (`fails { ... }`): مسیر خطا بخشی از قرارداد تابعه، نه یه کرش ناگهانی و پنهان.',
          },
          {
            en: 'Third, clear ownership: values have a clear home, so copying and moving data stay predictable.',
            fa: 'سوم، مالکیت روشن: هر مقدار جایگاه مشخصی داره و کپی یا جابه‌جا شدن داده‌ها قابل پیش‌بینی می‌مونه.',
          },
        ],
      },
    ],
    syntax: 'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("hello\\n")?\n}',
    syntaxParts: [
      { token: 'pub fn main()', en: 'The starting point every Blood program runs first.', fa: 'نقطهٔ شروع برنامه؛ اجرای هر کد Blood از اینجا کلید می‌خوره.' },
      { token: 'needs { std.sys.Stdio }', en: 'Declares permission to write to the terminal.', fa: 'اجازهٔ چاپ متن توی ترمینال رو اعلام می‌کنه.' },
      { token: 'fails { std.sys.IoError }', en: 'Declares that terminal output might fail with an I/O error.', fa: 'می‌گه ممکنه نوشتن توی خروجی با خطای I/O روبه‌رو بشه.' },
      { token: 'write_out("...\\n")?', en: 'Prints text and forwards any I/O failure with `?`.', fa: 'متن رو چاپ می‌کنه و اگه خطایی پیش بیاد با `?` می‌فرستدش بالا.' },
    ],
    examples: [
      {
        title: { en: 'A tiny Blood program', fa: 'یه برنامهٔ خیلی کوتاه Blood' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, beginner!\\n")?
}`,
        desc: { en: 'This is the frame you will reuse throughout Chapter 1.', fa: 'این همون چارچوبیه که توی کل فصل ۱ دوباره ازش استفاده می‌کنیم.' },
        expectedOutput: ['Hello, beginner!'],
      },
    ],
    ref: [
      { syntax: '.blood', en: 'Source file extension for Blood code.', fa: 'پسوند فایل کدهای Blood.', example: 'main.blood' },
      { syntax: 'main()', en: 'Entry function run on startup.', fa: 'تابع اصلی که موقع شروع اجرا می‌شه.', example: 'pub fn main()' },
      { syntax: 'write_out', en: 'Prints text to standard output.', fa: 'متن رو توی خروجی استاندارد چاپ می‌کنه.', example: 'std.sys.Stdio.write_out("hi\\n")?' },
    ],
    mistake: {
      title: { en: 'Expecting println to exist', fa: 'انتظار داشتن وجود println' },
      wrong: 'pub fn main() {\n    println("hi")\n}',
      right: 'pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {\n    std.sys.Stdio.write_out("hi\\n")?\n}',
      en: 'Blood has no built-in `println`. Terminal output always goes through `std.sys.Stdio.write_out`.',
      fa: 'توی Blood چیزی به اسم `println` وجود نداره. چاپ توی ترمینال همیشه از مسیر `std.sys.Stdio.write_out` انجام می‌شه.',
    },
    walkthrough: [
      { line: 1, en: 'Names the file namespace (`t`). Copy this frame for now.', fa: 'اسم namespace فایل رو مشخص می‌کنه (`t`). فعلاً عیناً کپیش کن.' },
      { line: 3, en: 'Starts `main` and declares terminal output and I/O failure.', fa: 'تابع `main` رو شروع می‌کنه و خروجی ترمینال و خطای احتمالی I/O رو اعلام می‌کنه.' },
      { line: 4, en: 'Writes one line ending with a newline (`\\n`).', fa: 'یه خط متن که آخرش خط جدیده (`\\n`) چاپ می‌کنه.' },
    ],
    glossary: [
      { term: 'compiler', en: 'Checks and translates source code before it runs.', fa: 'ابزاری که کد رو قبل از اجرا بررسی و ترجمه می‌کنه.' },
      { term: 'main', en: 'The first function the computer calls in your program.', fa: 'اولین تابعی که کامپیوتر توی برنامه اجرا می‌کنه.' },
    ],
    quiz: [
      {
        q: { en: 'What checks your Blood code for mistakes before it runs?', fa: 'چی قبل از اجرا، کد Blood رو برای اشتباه‌ها چک می‌کنه؟' },
        options: [
          { en: 'The compiler', fa: 'کامپایلر' },
          { en: 'The keyboard driver', fa: 'درایور کیبورد' },
          { en: 'The screen brightness setting', fa: 'تنظیم نور صفحه' },
        ],
        correct: 0,
        why: { en: 'The compiler verifies syntax, types, and declared effects ahead of execution.', fa: 'کامپایلر قبل از اجرا، نحو، تایپ‌ها و اثرهای اعلام‌شده رو بررسی می‌کنه.' },
      },
      {
        q: { en: 'Which call prints text in real Blood?', fa: 'کدوم دستور توی Blood واقعی متن چاپ می‌کنه؟' },
        options: [
          { en: 'println("hi")', fa: 'println("hi")' },
          { en: 'std.sys.Stdio.write_out("hi\\n")?', fa: 'std.sys.Stdio.write_out("hi\\n")?' },
          { en: 'console.log("hi")', fa: 'console.log("hi")' },
        ],
        correct: 1,
        why: { en: 'Blood routes terminal output explicitly through `std.sys.Stdio.write_out`.', fa: 'Blood خروجی ترمینال رو شفاف از طریق `std.sys.Stdio.write_out` انجام می‌ده.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Replace the invented `println` call with real Blood output.', fa: 'دستور اشتباه `println` رو با خروجی واقعی Blood عوض کن.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    println("hi")
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("hi\\n")?
}`,
      code: 'unbound_name',
      why: { en: '`println` is unbound in Blood; use `std.sys.Stdio.write_out("...\\n")?`.', fa: '`println` توی Blood تعریف نشده؛ از `std.sys.Stdio.write_out("...\\n")?` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Change the message so the program prints `Blood ready`.', fa: 'متن رو عوض کن تا برنامه `Blood ready` چاپ کنه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("change me\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Blood ready\\n")?
}`,
      hints: [
        { en: 'Keep lines 1–3 and the closing `}` exactly as they are.', fa: 'خط‌های ۱ تا ۳ و `}` آخر رو دست نزن.' },
        { en: 'Replace only `"change me\\n"` with `"Blood ready\\n"`.', fa: 'فقط `"change me\\n"` رو با `"Blood ready\\n"` عوض کن.' },
      ],
      expectedOutput: ['Blood ready'],
      requiredTokens: ['write_out'],
      keyTakeaway: { en: 'Blood programs start in `main()` and make terminal output explicit.', fa: 'برنامه‌های Blood از `main()` شروع می‌شن و خروجی ترمینال کاملاً شفافه.' },
    },
  }),

  makeBloodLesson({
    id: 'install-toolchain',
    num: 2,
    chapter: 1,
    title: { en: 'Installing the real Blood v0.0.30 toolchain', fa: 'نصب ابزار واقعی Blood v0.0.30' },
    short: { en: 'Install CLI', fa: 'نصب ابزار' },
    summary: {
      en: 'Set up the official Blood compiler locally so you can run real projects beyond the browser simulator.',
      fa: 'کامپایلر رسمی Blood رو روی سیستم خودت نصب کن تا بتونی پروژه‌های واقعی رو خارج از شبیه‌ساز اجرا کنی.',
    },
    concept: { en: 'Toolchain & CLI', fa: 'کامپایلر و CLI' },
    minutes: 8,
    simulatorRunnable: false,
    cliCommand: 'blood --version',
    verification: 'unverified',
    opening: [
      {
        en: 'The browser simulator lets you practice chapters 1 through 6 and parts of 7–10 right away with zero setup. Still, Blood is a real compiled language, and sooner or later you want the official `blood` CLI on your machine.',
        fa: 'شبیه‌ساز مرورگر می‌ذاره فصل‌های ۱ تا ۶ و بخش‌هایی از ۷ تا ۱۰ رو بدون هیچ نصبی همون‌جا تمرین کنی. اما Blood یه زبان کامپایل‌شوندهٔ واقعیه و دیر یا زود لازمه ابزار رسمی `blood` رو روی سیستم خودت داشته باشی.',
      },
      {
        en: 'Because Blood is pre-alpha and evolving quickly, check the official docs at `blood-lang.org` or the GitHub repository (`anomalyco/blood`) for the exact install command matching your OS and `v0.0.30`.',
        fa: 'چون Blood هنوز pre-alpha است و تندتند به‌روز می‌شه، برای دستور نصب دقیق متناسب با سیستم‌عامل و نسخهٔ `v0.0.30` به سایت رسمی `blood-lang.org` یا مخزن گیت‌هاب (`anomalyco/blood`) سر بزن.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Verify your installation', fa: 'بررسی درست بودن نصب' },
        body: [
          {
            en: 'Open a terminal after installing and check both the compiler version and the built-in guide command.',
            fa: 'بعد از نصب، ترمینال رو باز کن و هم نسخهٔ کامپایلر و هم دستور راهنمای داخلیش رو چک کن.',
          },
        ],
        code: `# Verify installed compiler version
blood --version

# Inspect built-in help and subcommands
blood --help
blood guide`,
        file: 'terminal.sh',
      },
      {
        heading: { en: 'Core CLI commands you will use daily', fa: 'دستورهای اصلی که هر روز لازمت می‌شه' },
        body: [
          {
            en: '`blood new <name>` creates a starter project, `blood check` checks types and effects without running, `blood run` compiles and runs `main`, and `blood test` runs `test "..."` blocks.',
            fa: '`blood new <name>` یه پروژهٔ خام می‌سازه، `blood check` بدون اجرا خطاها و اثرها رو بررسی می‌کنه، `blood run` تابع `main` رو کامپایل و اجرا می‌کنه و `blood test` بلوک‌های `test "..."` رو اجرا می‌کنه.',
          },
        ],
      },
    ],
    syntax: 'blood new hello\ncd hello\nblood check\nblood run\nblood test',
    syntaxParts: [
      { token: 'blood new', en: 'Scaffolds a fresh project directory.', fa: 'یه پوشهٔ پروژهٔ جدید می‌سازه.' },
      { token: 'blood check', en: 'Type- and effect-checks without executing.', fa: 'بدون اجرا، تایپ‌ها و اثرها رو چک می‌کنه.' },
      { token: 'blood run', en: 'Compiles and executes `pub fn main()`.', fa: '`pub fn main()` رو کامپایل و اجرا می‌کنه.' },
      { token: 'blood test', en: 'Runs all `test "..."` blocks.', fa: 'تمام بلوک‌های `test "..."` رو اجرا می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Create & run your first local project', fa: 'ساخت و اجرای اولین پروژه روی سیستم' },
        code: `blood new hello_blood
cd hello_blood
blood check
blood run`,
        desc: { en: 'Run these commands in your local terminal (not inside the browser simulator).', fa: 'این دستورها رو توی ترمینال سیستم خودت بزن (نه داخل شبیه‌ساز مرورگر).' },
        realOnly: true,
        cliCommand: 'blood new hello_blood && blood run',
      },
    ],
    ref: [
      { syntax: 'blood --version', en: 'Print compiler version.', fa: 'چاپ نسخهٔ کامپایلر.', example: 'blood --version' },
      { syntax: 'blood check', en: 'Fast static check only.', fa: 'بررسی سریع بدون اجرا.', example: 'blood check' },
      { syntax: 'blood run', en: 'Build and run `main`.', fa: 'ساخت و اجرای `main`.', example: 'blood run' },
      { syntax: 'blood test', en: 'Run project tests.', fa: 'اجرای تست‌های پروژه.', example: 'blood test' },
      { syntax: 'blood guide', en: 'Read offline CLI reference.', fa: 'راهنمای داخلی ابزار خط فرمان.', example: 'blood guide' },
    ],
    mistake: {
      title: { en: 'Running terminal commands inside a .blood file', fa: 'نوشتن دستور ترمینال داخل فایل .blood' },
      wrong: 'blood run main.blood  // written inside main.blood',
      right: '# Run `blood run` in your terminal shell, not in source code',
      en: 'Commands like `blood run` belong in your terminal shell, whereas Blood source code goes inside `.blood` files.',
      fa: 'دستورهایی مثل `blood run` مال ترمینال سیستم هستن، نه داخل فایل کد `.blood`.',
    },
    walkthrough: [
      { line: 1, en: 'Creates a folder with starter Blood project files.', fa: 'یه پوشه با فایل‌های شروع پروژه می‌سازه.' },
      { line: 2, en: 'Moves into the new folder.', fa: 'وارد پوشهٔ جدید می‌شه.' },
      { line: 3, en: 'Checks for errors without running the program.', fa: 'بدون اجرای برنامه دنبال خطا می‌گرده.' },
      { line: 4, en: 'Compiles and runs your program.', fa: 'برنامه رو کامپایل و اجرا می‌کنه.' },
    ],
    glossary: [
      { term: 'CLI', en: 'Command-Line Interface — text commands run in a terminal.', fa: 'رابط خط فرمان؛ دستورهای متنی که توی ترمینال می‌زنی.' },
      { term: 'toolchain', en: 'The compiler and helper tools installed on your machine.', fa: 'کامپایلر و ابزارهای کمکی نصب‌شده روی سیستم.' },
    ],
    quiz: [
      {
        q: { en: 'Which CLI command checks your code without executing it?', fa: 'کدوم دستور بدون اجرا کردن کد، خطاها رو چک می‌کنه؟' },
        options: [
          { en: 'blood check', fa: 'blood check' },
          { en: 'blood new', fa: 'blood new' },
          { en: 'blood guide', fa: 'blood guide' },
        ],
        correct: 0,
        why: { en: '`blood check` runs static analysis and skips executing `main`.', fa: '`blood check` فقط بررسی ایستا انجام می‌ده و `main` رو اجرا نمی‌کنه.' },
      },
      {
        q: { en: 'Where should you verify the exact install steps for Blood v0.0.30?', fa: 'دستور نصب دقیق Blood v0.0.30 رو از کجا چک می‌کنی؟' },
        options: [
          { en: 'blood-lang.org or github.com/anomalyco/blood', fa: 'blood-lang.org یا github.com/anomalyco/blood' },
          { en: 'Random comment inside main.blood', fa: 'کامنت اتفاقی داخل main.blood' },
        ],
        correct: 0,
        why: { en: 'Pre-alpha tooling evolves rapidly; always rely on the official site and repo.', fa: 'ابزارهای pre-alpha تند تغییر می‌کنن؛ همیشه مرجع رسمی رو چک کن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix the mistyped CLI subcommand for running tests.', fa: 'دستور اشتباه برای اجرای تست‌ها رو درست کن.' },
      broken: 'blood tests',
      fixed: 'blood test',
      code: 'cli_usage',
      why: { en: 'The singular subcommand is `blood test`.', fa: 'دستور درست مفرده: `blood test`.' },
    },
    task: {
      prompt: { en: 'Write the terminal sequence that creates a project named `notes` and checks it.', fa: 'ترتیب دستور ترمینال برای ساخت پروژهٔ `notes` و بررسیش رو بنویس.' },
      starter: '# Step 1: create project\n# Step 2: check project\n',
      solution: 'blood new notes\ncd notes\nblood check',
      hints: [
        { en: 'Start with `blood new notes`.', fa: 'با `blood new notes` شروع کن.' },
        { en: 'Enter the folder with `cd notes`, then run `blood check`.', fa: 'با `cd notes` برو داخل پوشه و بعد `blood check` بزن.' },
      ],
      requiredTokens: ['blood new', 'blood check'],
      keyTakeaway: { en: 'Keep `blood check`, `blood test`, and `blood run` at your fingertips locally.', fa: 'سه دستور `blood check`، `blood test` و `blood run` همیشه همراهت باشن.' },
    },
  }),

  makeBloodLesson({
    id: 'first-program',
    num: 3,
    chapter: 1,
    title: { en: 'Your first program: write_out & \\n', fa: 'اولین برنامه: write_out و \\n' },
    short: { en: 'First program', fa: 'اولین برنامه' },
    summary: {
      en: 'Learn one single idea deeply: printing text with std.sys.Stdio.write_out and starting a new line with \\n.',
      fa: 'فقط یک ایده رو عمیق یاد می‌گیریم: چاپ متن با std.sys.Stdio.write_out و رفتن به خط جدید با \\n.',
    },
    concept: { en: 'write_out & \\n', fa: 'write_out و \\n' },
    minutes: 8,
    verification: 'verified',
    opening: [
      {
        en: 'For this lesson, copy the outer frame exactly as shown — we will unpack `namespace`, `needs`, `fails`, and `?` one by one in later chapters. Today, focus only on one thing: `std.sys.Stdio.write_out(...)` prints text to the screen.',
        fa: 'توی این درس فعلاً قاب بیرونی کد رو عیناً کپی کن؛ توی درس‌های بعدی `namespace`، `needs`، `fails` و `?` رو یکی‌یکی باز می‌کنیم. امروز فقط روی یه چیز تمرکز کن: `std.sys.Stdio.write_out(...)` متن رو روی صفحه چاپ می‌کنه.',
      },
      {
        en: 'Inside the double quotes `"..."` goes the exact text you want printed. Add `\\n` wherever you want the cursor to jump to a new line.',
        fa: 'داخل کوتیشن‌های دوتایی `"..."` دقیقاً متنی قرار می‌گیره که می‌خوای چاپ بشه. هر جا `\\n` بذاری، خروجی می‌پره خط بعدی.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Quotes hold text', fa: 'متن داخل کوتیشن می‌شینه' },
        body: [
          {
            en: 'Double quotes tell Blood "treat these characters as literal text, not as code commands." Always open and close them in pairs.',
            fa: 'کوتیشن دوتایی به Blood می‌گه «این کاراکترها متن ساده‌ان، نه دستور کد». همیشه دو تا کوتیشن با هم میان: یکی باز، یکی بسته.',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, world!\\n")?
}`,
      },
      {
        heading: { en: 'Newlines with \\n', fa: 'خط جدید با \\n' },
        body: [
          {
            en: '`write_out` does NOT automatically press Enter at the end. You write `\\n` explicitly when you want the next line to start below.',
            fa: '`write_out` خودش آخر متن Enter نمی‌زنه. اگه می‌خوای خط بعدی بیاد پایین، خودت باید `\\n` بذاری.',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("line one\\nline two\\n")?
}`,
      },
    ],
    syntax: 'std.sys.Stdio.write_out("your text here\\n")?',
    syntaxParts: [
      { token: 'std.sys.Stdio.write_out', en: 'Built-in call that writes text to stdout.', fa: 'تابع خروجی که متن رو می‌فرسته به ترمینال.' },
      { token: '"..."', en: 'Text literal enclosed in double quotes.', fa: 'متن ثابت داخل کوتیشن دوتایی.' },
      { token: '\\n', en: 'Newline escape character (presses Enter).', fa: 'نشانهٔ رفتن به خط جدید (مثل زدن Enter).' },
      { token: '?', en: 'Copy for now — handles possible I/O errors.', fa: 'فعلاً کپی کن؛ خطای احتمالی خروجی رو رد می‌کنه.' },
    ],
    examples: [
      {
        title: { en: 'Two lines in one call', fa: 'دو خط توی یک فراخوانی' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("First line\\nSecond line\\n")?
}`,
        desc: { en: 'Each `\\n` moves output down to a fresh line.', fa: 'هر `\\n` خروجی رو می‌بره یه خط پایین‌تر.' },
        expectedOutput: ['First line', 'Second line'],
      },
      {
        title: { en: 'Two write_out calls', fa: 'دو تا write_out پشت سر هم' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, ")?
    std.sys.Stdio.write_out("Blood!\\n")?
}`,
        desc: { en: 'Without `\\n`, the next call continues right next to the first.', fa: 'بدون `\\n`، متن بعدی دقیقاً کنار قبلی می‌چسبه.' },
        expectedOutput: ['Hello, Blood!'],
      },
    ],
    ref: [
      { syntax: 'write_out("a")?', en: 'Prints `a` with no newline.', fa: 'چاپ `a` بدون خط جدید.', example: 'write_out("a")?' },
      { syntax: '\\n', en: 'Starts a new line.', fa: 'رفتن به خط جدید.', example: '"top\\nbottom\\n"' },
      { syntax: '\\"', en: 'Prints a double quote inside text.', fa: 'چاپ کوتیشن داخل متن.', example: '"say \\"hi\\"\\n"' },
    ],
    mistake: {
      title: { en: 'Forgetting the closing quote', fa: 'جا انداختن کوتیشن بسته' },
      wrong: 'std.sys.Stdio.write_out("Hello\\n)?',
      right: 'std.sys.Stdio.write_out("Hello\\n")?',
      en: 'Without the closing `"`, Blood thinks the rest of the file is still part of the text.',
      fa: 'اگه کوتیشن بسته `"` جا بیفته، Blood فکر می‌کنه بقیهٔ فایل هم هنوز جزو متنه.',
    },
    walkthrough: [
      { line: 1, en: 'Fixed frame header — explained later.', fa: 'بخش ثابت قاب برنامه — بعداً توضیحش می‌دیم.' },
      { line: 3, en: 'Starts `main` with permission to print.', fa: '`main` رو با اجازهٔ چاپ متن شروع می‌کنه.' },
      { line: 4, en: 'Prints the first line, jumps down on `\\n`, then prints the second.', fa: 'خط اول رو چاپ می‌کنه، با `\\n` می‌ره پایین و خط دوم رو می‌نویسه.' },
    ],
    glossary: [
      { term: '\\n', en: 'Two characters representing a single line break.', fa: 'دو کاراکتر که به معنی یک خط جدید هستن.' },
      { term: 'write_out', en: 'Writes a string directly to standard output.', fa: 'یه رشته متن رو مستقیم توی خروجی استاندارد می‌نویسه.' },
    ],
    quiz: [
      {
        q: { en: 'What does `\\n` do inside `"A\\nB\\n"`?', fa: '`\\n` داخل `"A\\nB\\n"` چیکار می‌کنه؟' },
        options: [
          { en: 'Prints the literal letter n', fa: 'حرف n رو چاپ می‌کنه' },
          { en: 'Starts a new line after A and after B', fa: 'بعد از A و بعد از B می‌ره خط جدید' },
          { en: 'Deletes B', fa: 'B رو پاک می‌کنه' },
        ],
        correct: 1,
        why: { en: '`\\n` is the newline escape sequence.', fa: '`\\n` نشانهٔ خط جدید در رشته است.' },
      },
      {
        q: { en: 'What happens if you forget the closing `"` in a string?', fa: 'اگه کوتیشن بسته `"` رو جا بندازی چی می‌شه؟' },
        options: [
          { en: 'Blood guesses where the text ends', fa: 'Blood خودش حدس می‌زنه کجا تموم شه' },
          { en: 'The compiler reports a syntax error', fa: 'کامپایلر خطای نحو می‌ده' },
        ],
        correct: 1,
        why: { en: 'Every opening quote must match a closing quote.', fa: 'هر کوتیشن باز باید حتماً با یه کوتیشن بسته جفت بشه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'The string is missing its closing double quote. Fix it so it prints `Done`.', fa: 'کوتیشن بستهٔ متن جا افتاده. درستش کن تا `Done` چاپ بشه.' },
      broken: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Done\\n)?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Done\\n")?
}`,
      code: 'syntax_error',
      why: { en: 'Add the closing `"` right after `\\n`.', fa: 'کوتیشن بسته `"` رو دقیقاً بعد از `\\n` اضافه کن.' },
    },
    task: {
      prompt: { en: 'Print two lines: `Line 1` and `Line 2`.', fa: 'دو خط چاپ کن: `Line 1` و `Line 2`.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Line 1\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Line 1\\nLine 2\\n")?
}`,
      hints: [
        { en: 'Use `\\n` between `Line 1` and `Line 2`.', fa: 'بین `Line 1` و `Line 2` از `\\n` استفاده کن.' },
        { en: 'You can also call `std.sys.Stdio.write_out("Line 2\\n")?` on the next line.', fa: 'می‌تونی روی خط بعدی هم `std.sys.Stdio.write_out("Line 2\\n")?` بذاری.' },
      ],
      expectedOutput: ['Line 1', 'Line 2'],
      requiredTokens: ['write_out', '\\n'],
      keyTakeaway: { en: '`write_out` prints text verbatim; add `\\n` yourself for new lines.', fa: '`write_out` متن رو عیناً چاپ می‌کنه؛ برای خط جدید خودت `\\n` می‌ذاری.' },
    },
  }),

  makeBloodLesson({
    id: 'how-to-run',
    num: 4,
    chapter: 1,
    title: { en: 'Running programs: check, run, and test', fa: 'اجرای برنامه: check، run و test' },
    short: { en: 'Run workflow', fa: 'چرخه اجرا' },
    summary: {
      en: 'Learn the edit → check → run loop so you catch problems early and move fast.',
      fa: 'چرخهٔ ویرایش ← بررسی ← اجرا رو یاد بگیر تا خطاها رو زود بگیری و سریع پیش بری.',
    },
    concept: { en: 'Check → run loop', fa: 'چرخه بررسی و اجرا' },
    minutes: 7,
    verification: 'verified',
    opening: [
      {
        en: 'Good programmers do not write 200 lines in one sitting and pray they work. They make a small change, run `blood check`, fix any red message immediately, and run `blood run`.',
        fa: 'برنامه‌نویس‌های حرفه‌ای ۲۰۰ خط رو یه‌جا نمی‌نویسن و دعا کنن کار کنه. یه تغییر کوچیک می‌دن، `blood check` می‌زنن، همون لحظه پیام قرمز رو درست می‌کنن و بعد `blood run` می‌زنن.',
      },
      {
        en: 'In the simulator you get the same two steps: live diagnostics appear while you type, and clicking Run executes your `main` function and shows stdout and stderr.',
        fa: 'توی شبیه‌ساز هم همین دو مرحله هست: موقع تایپ خطاها زنده میان، و با زدن دکمهٔ اجرا، `main` اجرا می‌شه و خروجی stdout و stderr نمایش داده می‌شه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'stdout vs stderr', fa: 'فرق stdout و stderr' },
        body: [
          {
            en: '`stdout` is your program’s normal output (what `write_out` prints). `stderr` is for errors and debug notes (what compiler diagnostics and `dbg(...)` print).',
            fa: '`stdout` خروجی عادی برنامه‌ست (چیزی که `write_out` چاپ می‌کنه). `stderr` برای پیام خطاها و یادداشت‌های دیباگه (چیزی که خطای کامپایلر و `dbg(...)` چاپ می‌کنن).',
          },
        ],
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Normal output goes to stdout\\n")?
}`,
      },
    ],
    syntax: 'blood check   # verify types & effects\nblood run     # run main()\nblood test    # run test "..." blocks',
    syntaxParts: [
      { token: 'blood check', en: 'Fast verification pass with zero execution.', fa: 'بررسی سریع بدون اجرای کد.' },
      { token: 'blood run', en: 'Compiles and runs `main`.', fa: 'کامپایل و اجرای `main`.' },
      { token: 'blood test', en: 'Runs unit tests in isolation.', fa: 'اجرای تست‌های واحد در محیط مجزا.' },
    ],
    examples: [
      {
        title: { en: 'Clean run example', fa: 'مثال یک اجرای تمیز' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("step 1 ok\\n")?
    std.sys.Stdio.write_out("step 2 ok\\n")?
}`,
        desc: { en: 'Build confidence by checking output after small edits.', fa: 'بعد از هر تغییر کوچیک خروجی رو ببین تا خیالت راحت باشه.' },
        expectedOutput: ['step 1 ok', 'step 2 ok'],
      },
    ],
    ref: [
      { syntax: 'stdout', en: 'Normal output stream.', fa: 'جریان خروجی عادی.', example: 'write_out("ok\\n")?' },
      { syntax: 'stderr', en: 'Error & diagnostic stream.', fa: 'جریان خطا و دیباگ.', example: 'dbg(x)' },
    ],
    mistake: {
      title: { en: 'Editing 50 lines before running check', fa: 'ویرایش ۵۰ خط قبل از گرفتن خروجی' },
      wrong: '// write everything blindly, hit run once at the end',
      right: '// change 3–5 lines -> check -> run -> repeat',
      en: 'Small steps keep every error message pointing at the exact line you just edited.',
      fa: 'قدم‌های کوچیک باعث می‌شه هر پیام خطا دقیقاً روی همون خطی باشه که الان دستش زدی.',
    },
    walkthrough: [
      { line: 4, en: 'First `write_out` prints `step 1 ok`.', fa: 'اولین `write_out` متن `step 1 ok` رو چاپ می‌کنه.' },
      { line: 5, en: 'Second `write_out` prints `step 2 ok`.', fa: 'دومین `write_out` متن `step 2 ok` رو چاپ می‌کنه.' },
    ],
    glossary: [
      { term: 'stdout', en: 'Standard output stream for normal program text.', fa: 'خروجی استاندارد برای متن عادی برنامه.' },
      { term: 'stderr', en: 'Standard error stream for diagnostics and warnings.', fa: 'خروجی خطا برای هشدارها و دیباگ.' },
    ],
    quiz: [
      {
        q: { en: 'Where do compiler error messages go?', fa: 'پیام خطای کامپایلر کجا می‌ره؟' },
        options: [
          { en: 'stderr (error stream)', fa: 'stderr (جریان خطا)' },
          { en: 'Your browser bookmarks', fa: 'بوکمارک مرورگر' },
        ],
        correct: 0,
        why: { en: 'Separating errors on stderr keeps stdout clean for program data.', fa: 'جدا کردن خطا روی stderr باعث می‌شه stdout برای خروجی واقعی تمیز بمونه.' },
      },
      {
        q: { en: 'Why is the small edit → check → run loop helpful?', fa: 'چرا چرخهٔ ویرایش کوچیک ← check ← run مفیده؟' },
        options: [
          { en: 'It makes mistakes obvious immediately', fa: 'اشتباه‌ها همون لحظه لو می‌رن' },
          { en: 'It deletes your tests', fa: 'تست‌ها رو پاک می‌کنه' },
        ],
        correct: 0,
        why: { en: 'Catching one error at a time is much easier than untangling ten at once.', fa: 'حل کردن یکی‌یکی خطاها خیلی راحت‌تر از درگیر شدن با ده تا خطای هم‌زمانه.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix the missing `needs { std.sys.Stdio }` declaration.', fa: 'اعلام جاافتادهٔ `needs { std.sys.Stdio }` رو برگردون.' },
      broken: `namespace t

pub fn main() fails { std.sys.IoError } {
    std.sys.Stdio.write_out("hi\\n")?
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("hi\\n")?
}`,
      code: 'service_wiring',
      why: { en: 'Calling `std.sys.Stdio.write_out` requires `needs { std.sys.Stdio }`.', fa: 'فراخوانی `std.sys.Stdio.write_out` به `needs { std.sys.Stdio }` نیاز داره.' },
    },
    task: {
      prompt: { en: 'Add a second line that prints `run ok`.', fa: 'یه خط دوم اضافه کن که `run ok` چاپ کنه.' },
      starter: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("check ok\\n")?
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("check ok\\n")?
    std.sys.Stdio.write_out("run ok\\n")?
}`,
      hints: [
        { en: 'Copy line 4 and paste it below with `"run ok\\n"`.', fa: 'خط ۴ رو کپی کن و پایینش با `"run ok\\n"` بذار.' },
      ],
      expectedOutput: ['check ok', 'run ok'],
      keyTakeaway: { en: 'Check often, run small changes, and read stdout and stderr separately.', fa: 'تندتند چک کن، تغییرات کوچیک بزن و stdout و stderr رو جدا بخون.' },
    },
  }),

  makeBloodLesson({
    id: 'reading-errors',
    num: 5,
    chapter: 1,
    title: { en: 'Reading compiler diagnostics calmly', fa: 'خوندن پیام خطاهای کامپایلر بدون استرس' },
    short: { en: 'Reading errors', fa: 'خوندن خطاها' },
    summary: {
      en: 'Every red message has three clues: code name, line number, and plain reason. Learn how to read them.',
      fa: 'هر پیام قرمز سه تا سرنخ داره: کد خطا، شماره خط و دلیلش. یاد بگیر سریع بخونیشون.',
    },
    concept: { en: 'Diagnostics', fa: 'پیام‌های خطا' },
    minutes: 8,
    verification: 'verified',
    opening: [
      {
        en: 'Beginners often panic when red text appears. Do not! A compiler error is simply Blood telling you which exact line needs a small adjustment before running.',
        fa: 'تازه‌کارها معمولاً با دیدن متن قرمز هول می‌کنن. اصلاً نیازی نیست! پیام خطای کامپایلر فقط راهنمایی Blood هست که می‌گه کدوم خط قبل از اجرا یه اصلاح کوچیک می‌خواد.',
      },
      {
        en: 'Two of the most famous diagnostics you already saw in real Blood v0.0.28/v0.0.30 are `unbound_name: println` and `service_wiring: this call needs std.sys.Stdio`. Both tell you the exact fix immediately.',
        fa: 'دو تا از معروف‌ترین خطاها که توی Blood واقعی هم می‌بینی `unbound_name: println` و `service_wiring: this call needs std.sys.Stdio` هستن. هر دو همون لحظه می‌گن چی کمه.',
      },
    ],
    subtopics: [
      {
        heading: { en: 'Anatomy of a diagnostic', fa: 'اجزای یک پیام خطا' },
        body: [
          {
            en: 'Always read in order: (1) the error code (`unbound_name`, `service_wiring`, `old_syntax`), (2) the line number, and (3) the message text.',
            fa: 'همیشه به این ترتیب بخون: (۱) کد خطا (`unbound_name`، `service_wiring`، `old_syntax`)، (۲) شماره خط، و (۳) متن پیام.',
          },
        ],
        code: `// Real diagnostic examples:
// unbound_name: println
// service_wiring: this call needs \`std.sys.Stdio\``,
        file: 'diagnostics.blood',
      },
    ],
    syntax: '<code_name>: <clear message> (line N:C)',
    syntaxParts: [
      { token: 'code_name', en: 'Category of mistake (e.g. `unbound_name`).', fa: 'دستهٔ خطا (مثلاً `unbound_name`).' },
      { token: 'line N:C', en: 'Exact line and column where Blood noticed it.', fa: 'دقیقاً خط و ستونی که Blood متوجهش شد.' },
      { token: 'message', en: 'Short explanation of what is missing or wrong.', fa: 'توضیح کوتاه دربارهٔ اینکه چی کم یا اشتباهه.' },
    ],
    examples: [
      {
        title: { en: 'Clean, zero-diagnostic program', fa: 'برنامهٔ تمیز بدون هیچ خطا' },
        code: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Zero errors!\\n")?
}`,
        desc: { en: 'Remove `needs { std.sys.Stdio }` to watch `service_wiring` appear live.', fa: '`needs { std.sys.Stdio }` رو پاک کن تا `service_wiring` رو زنده ببینی.' },
        expectedOutput: ['Zero errors!'],
      },
    ],
    ref: [
      { syntax: 'unbound_name', en: 'Name does not exist in scope.', fa: 'این اسم پیدا نشد.', example: 'println -> write_out' },
      { syntax: 'service_wiring', en: 'Missing `needs { ... }` effect.', fa: 'اثر `needs { ... }` جا افتاده.', example: 'needs { std.sys.Stdio }' },
      { syntax: 'old_syntax', en: 'Removed dialect syntax like `let mut`.', fa: 'نوشتار قدیمی مثل `let mut`.', example: 'let x = 1' },
    ],
    mistake: {
      title: { en: 'Skipping the first error and fixing the last one', fa: 'رد کردن اولین خطا و چسبیدن به آخری' },
      wrong: '// jump straight to error #5',
      right: '// always fix error #1 first, then re-check',
      en: 'One early typo often triggers cascading errors below it. Fixing line 1 frequently clears the rest.',
      fa: 'یه غلط تایپی توی خطای اول معمولاً چند تا خطای بعدی هم می‌سازه. اول اولی رو درست کن، خیلی وقتا بقیه خودشون پاک می‌شن.',
    },
    walkthrough: [
      { line: 3, en: '`needs { std.sys.Stdio }` satisfies `service_wiring`.', fa: '`needs { std.sys.Stdio }` خطای `service_wiring` رو برطرف می‌کنه.' },
      { line: 4, en: '`std.sys.Stdio.write_out` avoids `unbound_name`.', fa: '`std.sys.Stdio.write_out` جلوی `unbound_name` رو می‌گیره.' },
    ],
    glossary: [
      { term: 'diagnostic', en: 'A structured compiler error or warning message.', fa: 'پیام ساختاریافتهٔ خطا یا هشدار کامپایلر.' },
      { term: 'service_wiring', en: 'Error emitted when a required effect is missing from `needs`.', fa: 'خطایی که وقتی اثر لازم توی `needs` نباشه میاد.' },
    ],
    quiz: [
      {
        q: { en: 'Which error appears when you call `println("hi")` in Blood?', fa: 'وقتی توی Blood می‌نویسی `println("hi")` چه خطایی میاد؟' },
        options: [
          { en: 'unbound_name: println', fa: 'unbound_name: println' },
          { en: 'division_by_zero', fa: 'division_by_zero' },
        ],
        correct: 0,
        why: { en: '`println` does not exist in Blood.', fa: '`println` اصلاً توی Blood وجود نداره.' },
      },
      {
        q: { en: 'When you see 4 errors, which one should you fix first?', fa: 'وقتی ۴ تا خطا می‌بینی اول کدوم رو درست کنی؟' },
        options: [
          { en: 'The very first one', fa: 'اولی' },
          { en: 'The very last one', fa: 'آخری' },
        ],
        correct: 0,
        why: { en: 'Later errors are often side effects of the first mistake.', fa: 'خطاهای بعدی خیلی وقتا اثر جانبی خطای اول هستن.' },
      },
    ],
    breakFix: {
      prompt: { en: 'Fix both mistakes: missing `needs { std.sys.Stdio }` and wrong `println`.', fa: 'هر دو تا اشتباه رو درست کن: نبودن `needs { std.sys.Stdio }` و استفاده از `println`.' },
      broken: `namespace t

pub fn main() fails { std.sys.IoError } {
    println("Fixed!")
}`,
      fixed: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Fixed!\\n")?
}`,
      code: 'service_wiring',
      why: { en: 'Declare `needs { std.sys.Stdio }` and call `std.sys.Stdio.write_out`.', fa: '`needs { std.sys.Stdio }` رو بنویس و از `std.sys.Stdio.write_out` استفاده کن.' },
    },
    task: {
      prompt: { en: 'Fix this program so it prints `Clean build` with zero errors.', fa: 'این برنامه رو درست کن تا بدون خطا `Clean build` چاپ کنه.' },
      starter: `namespace t

pub fn main() fails { std.sys.IoError } {
    println("Clean build")
}`,
      solution: `namespace t

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Clean build\\n")?
}`,
      hints: [
        { en: 'Add `needs { std.sys.Stdio }` before `fails { std.sys.IoError }`.', fa: 'قبل از `fails { std.sys.IoError }` بنویس `needs { std.sys.Stdio }`.' },
        { en: 'Replace `println("Clean build")` with `std.sys.Stdio.write_out("Clean build\\n")?`.', fa: '`println("Clean build")` رو با `std.sys.Stdio.write_out("Clean build\\n")?` عوض کن.' },
      ],
      expectedOutput: ['Clean build'],
      requiredTokens: ['needs', 'std.sys.Stdio', 'write_out'],
      keyTakeaway: { en: 'Read diagnostics top-down: code, line number, message.', fa: 'خطاها رو از بالا به پایین بخون: کد، شماره خط، پیام.' },
    },
  }),
];
