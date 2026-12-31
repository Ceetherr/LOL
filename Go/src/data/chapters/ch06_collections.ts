import type { Chapter } from '../../types';

export const CH06_COLLECTIONS: Chapter = {
  id: 'ch06',
  number: 6,
  title: { fa: 'شرط‌ها و حلقه‌ها', en: 'Conditions & Loops' },
  subtitle: {
    fa: 'تصمیم‌گیری با `if`، `else`، `else if`، `if` تودرتو، `switch` تک‌موردی و چندموردی، و تکرار با `for` و `range`',
    en: 'Branching with `if`, `if else`, `else if`, nested `if`, single/multi-case `switch`, and `for` / `range` loops',
  },
  lessons: [
    {
      id: 'ch06-01',
      number: 25,
      chapterId: 'ch06',
      title: { fa: 'دستور شرطی `if`', en: 'if Statement' },
      summary: {
        fa: 'اجرای یک بلوک کد فقط وقتی شرط درست (`true`) باشد، بدون پرانتز دور شرط.',
        en: 'Run a block of code only when a boolean condition is `true`, without parentheses around the condition.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'دستور `if` به برنامه اجازه می‌ده یه تیکه کد رو فقط وقتی اجرا کنه که یه شرط درست (`true`) باشه.',
          en: 'An `if` statement runs a block of code only when a condition evaluates to `true`.',
        },
        {
          fa: 'مثلاً توی دستگاه خودپرداز یا حساب بانکی، فقط وقتی پیام «موجودی کافی است» چاپ می‌شه که `balance >= price` درست باشه.',
          en: 'For example, a checkout screen only approves a purchase if `balance >= price` is true.',
        },
        {
          fa: 'توی Go دور شرط پرانتز نمی‌ذاری؛ مستقیم می‌نویسی `if x > 10 {` و کروشهٔ باز `{` حتماً باید توی همون خطِ `if` باشه.',
          en: 'In Go, you do not wrap the condition in parentheses, and the opening `{` must stay on the same line as `if`.',
        },
      ],
      syntaxTemplate: {
        code: `if condition {
	// اگر شرط true بود اجرا می‌شه
}`,
        notes: [
          {
            token: 'condition',
            explain: {
              fa: 'حتماً باید از نوع `bool` (`true` یا `false`) باشه؛ عدد یا متن تنها مجاز نیست.',
              en: 'Must evaluate to a `bool` (`true` or `false`).',
            },
          },
          {
            token: '{',
            explain: {
              fa: 'کروشهٔ باز همیشه باید توی همون خط `if` بیاد، نه خط بعدی.',
              en: 'The opening brace must sit on the same line as `if`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-01-ex1',
          title: { fa: 'ساده‌ترین `if`', en: 'Simplest if Statement' },
          description: {
            fa: 'مقایسهٔ دو عدد و چاپ پیام وقتی شرط برقراره.',
            en: 'Print a message when a condition is true.',
          },
          code: `package main

import "fmt"

func main() {
\tif 20 > 18 {
\t\tfmt.Println("20 is greater than 18")
\t}
}`,
          expectedOutput: '20 is greater than 18',
          outputVerified: false,
        },
        {
          id: 'ch06-01-ex2',
          title: { fa: 'مقایسهٔ دو متغیر داخل `if`', en: 'Testing Variables in if' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: شرط می‌تونه دو متغیر رو مقایسه کنه و وقتی غلط باشه بلوک رو رد می‌کنه.',
            en: 'One new idea: compare variables, and skip the block when false.',
          },
          code: `package main

import "fmt"

func main() {
\tx := 10
\ty := 25
\tif x < y {
\t\tfmt.Println("x is smaller")
\t}
\tif x > y {
\t\tfmt.Println("not printed")
\t}
}`,
          expectedOutput: 'x is smaller',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'نکات کلیدی `if` در Go', en: 'Go if Rules' },
        headers: [
          { fa: 'قانون', en: 'Rule' },
          { fa: 'توضیح', en: 'Detail' },
        ],
        rows: [
          [
            { fa: 'بدون پرانتز', en: 'No parentheses' },
            { fa: 'بنویس `if x > 0 {` نه `if (x > 0) {`', en: 'Write `if x > 0 {`' },
          ],
          [
            { fa: 'اجباری بودن `{ }`', en: 'Braces required' },
            { fa: 'حتی برای یه خط کد هم `{ }` لازمه', en: 'Required even for a single line' },
          ],
          [
            { fa: 'فقط نوع `bool`', en: 'Strict `bool`' },
            { fa: 'شرط `if 1 {` خطا می‌ده', en: '`if 1 {` fails to compile' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'آوردن `{` توی خط جدید', en: 'Putting { on a New Line' },
          detail: {
            fa: 'توی Go اگه `{` رو بندازی خط پایین‌تر از `if condition`، کامپایلر آخر خط اول سمی‌کالن می‌ذاره و خطا می‌گیری.',
            en: 'Putting `{` on the line below `if` causes a syntax error because Go inserts an implicit semicolon.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tif x < y {',
          explain: {
            fa: '`10 < 25` درست (`true`) هست، پس خط بعدی اجرا می‌شه.',
            en: '`10 < 25` is `true`, so the block runs.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-01-1',
          prompt: {
            fa: 'آیا توی Go دور شرط `if` باید پرانتز بذاری؟',
            en: 'Should you put parentheses around a Go `if` condition?',
          },
          options: [
            { fa: 'نه، توی Go بدون پرانتز نوشته می‌شه', en: 'No, Go writes conditions without parentheses' },
            { fa: 'بله، حتماً لازمه', en: 'Yes, they are required' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go پرانتز دور شرط `if` نمی‌ذاریم (`if a > b {`).',
            en: 'Go omits parentheses around `if` conditions.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا کروشهٔ باز `{` رفته خط بعد و Go ارور می‌ده. برگردونش به همون خط `if`.',
          en: 'The opening `{` is on a new line, causing a syntax error. Move it to the `if` line.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tscore := 90
\tif score >= 50
\t{
\t\tfmt.Println("pass")
\t}
}`,
        hint: {
          fa: '`{` رو بیار جلوی `if score >= 50`.',
          en: 'Put `{` on the same line as `if score >= 50`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tscore := 90
\tif score >= 50 {
\t\tfmt.Println("pass")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'برای `temp := 32` یه شرط `if` بنویس که اگه `temp > 30` بود عبارت `"hot"` رو چاپ کنه.',
          en: 'Given `temp := 32`, write an `if` block that prints `"hot"` when `temp > 30`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\ttemp := 32
\t// شرط if رو این‌جا بنویس
}`,
        testCode: '',
        expectedStdout: 'hot',
        solutionCode: `package main

import "fmt"

func main() {
\ttemp := 32
\tif temp > 30 {
\t\tfmt.Println("hot")
\t}
}`,
        hint: {
          fa: 'بنویس `if temp > 30 { fmt.Println("hot") }`.',
          en: 'Write `if temp > 30 { fmt.Println("hot") }`.',
        },
      },
    },
    {
      id: 'ch06-02',
      number: 26,
      chapterId: 'ch06',
      title: { fa: 'شرط دوشاخه‌ای `if else`', en: 'if else Statement' },
      summary: {
        fa: 'انتخاب بین دو مسیر: وقتی شرط درسته بلوک اول، وگرنه بلوک `else` اجرا بشه.',
        en: 'Pick between two paths using `if { ... } else { ... }`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'دستور `else` یه بلوک جایگزین مشخص می‌کنه تا وقتی شرط `if` غلط (`false`) بود، اون اجرا بشه.',
          en: 'The `else` block specifies what runs when the `if` condition is `false`.',
        },
        {
          fa: 'مثلاً وقتی ساعت قبل از ۱۲ ظهره می‌گی «صبح بخیر»، وگرنه می‌گی «عصر بخیر» — همیشه دقیقاً یکی از این دو تا چاپ می‌شه.',
          en: 'For example, print `"Good day"` if the hour is under 18, otherwise print `"Good evening"`.',
        },
        {
          fa: 'نکتهٔ مهمِ نوشتاری توی Go: کلمهٔ `else` حتماً باید دقیقاً توی همون خطِ کروشهٔ بسته `}` از `if` قرار بگیره: `} else {`.',
          en: 'Important syntax rule: `else` must appear on the exact same line as the closing `}` of the `if` block: `} else {`.',
        },
      ],
      syntaxTemplate: {
        code: `if condition {
	// اگر true بود
} else {
	// اگر false بود
}`,
        notes: [
          {
            token: '} else {',
            explain: {
              fa: '`}` و `else` و `{` هر سه باید توی یه خط باشن؛ اگه `else` بره خط بعد ارور می‌گیری.',
              en: 'Closing `}`, `else`, and `{` must stay together on one line.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-02-ex1',
          title: { fa: 'انتخاب بین دو پیام با `if else`', en: 'Two-Way Choice with if else' },
          description: {
            fa: 'چاپ پیام مناسب بر اساس ساعت.',
            en: 'Choose between two greetings based on `hour`.',
          },
          code: `package main

import "fmt"

func main() {
\thour := 20
\tif hour < 18 {
\t\tfmt.Println("Good day")
\t} else {
\t\tfmt.Println("Good evening")
\t}
}`,
          expectedOutput: 'Good evening',
          outputVerified: false,
        },
        {
          id: 'ch06-02-ex2',
          title: { fa: 'تشخیص زوج یا فرد با `%`', en: 'Even or Odd Check' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: ترکیب عملگر باقی‌مانده `%` با `if else`.',
            en: 'One new idea: combine modulo `%` with `if else` to test even vs odd.',
          },
          code: `package main

import "fmt"

func main() {
\tnum := 7
\tif num%2 == 0 {
\t\tfmt.Println("even")
\t} else {
\t\tfmt.Println("odd")
\t}
}`,
          expectedOutput: 'odd',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'رفتار `if else`', en: 'How if else Branches' },
        headers: [
          { fa: 'نتیجهٔ شرط', en: 'Condition' },
          { fa: 'کدوم بلوک اجرا می‌شه؟', en: 'Executed Block' },
        ],
        rows: [
          [
            { fa: '`true`', en: '`true`' },
            { fa: 'فقط بلوک `if`', en: 'Only the `if` block' },
          ],
          [
            { fa: '`false`', en: '`false`' },
            { fa: 'فقط بلوک `else`', en: 'Only the `else` block' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'گذاشتن `else` در خط جدید', en: 'Placing else on a New Line' },
          detail: {
            fa: 'برخلاف C یا JS، توی Go نمی‌تونی بعد از `}` اینتر بزنی و `else {` رو خط بعد بنویسی! حتماً بنویس `} else {`.',
            en: 'Writing `else` on the line after `}` triggers a syntax error in Go. Keep `} else {` on one line.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\t} else {',
          explain: {
            fa: 'چون `20 < 18` غلطه، کنترل مستقیم می‌پره توی بخش `else`.',
            en: 'Because `20 < 18` is false, execution jumps into `else`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-02-1',
          prompt: {
            fa: 'چرا نوشتن `else` توی خطِ زیرینِ `}` توی Go خطا می‌ده؟',
            en: 'Why does putting `else` on the line below `}` fail in Go?',
          },
          options: [
            { fa: 'چون Go خط قبلی رو تمام‌شده می‌بینه؛ باید `} else {` توی یه خط باشه', en: 'Go ends the `if` statement at the newline; keep `} else {` on one line' },
            { fa: 'چون `else` توی Go وجود نداره', en: 'Because Go does not have `else`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go همیشه `} else {` در یه خط نوشته می‌شه.',
            en: 'Go syntax requires `} else {` on the same line.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا `else` اومده خط پایین‌تر از `}` و خطای syntax می‌ده. برش گردون سر جاش.',
          en: '`else` is on the line below `}`, which breaks Go syntax. Move it onto the same line as `}`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tage := 15
\tif age >= 18 {
\t\tfmt.Println("adult")
\t}
\telse {
\t\tfmt.Println("minor")
\t}
}`,
        hint: {
          fa: 'خط `}` و `else {` رو ترکیب کن بشه `} else {`.',
          en: 'Join `}` and `else {` into `} else {`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tage := 15
\tif age >= 18 {
\t\tfmt.Println("adult")
\t} else {
\t\tfmt.Println("minor")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'برای `stock := 0` اگه `stock > 0` بود چاپ کن `"available"` وگرنه چاپ کن `"sold out"`.',
          en: 'Given `stock := 0`, print `"available"` if `stock > 0`, otherwise `"sold out"`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tstock := 0
\t// if و else رو بنویس
}`,
        testCode: '',
        expectedStdout: 'sold out',
        solutionCode: `package main

import "fmt"

func main() {
\tstock := 0
\tif stock > 0 {
\t\tfmt.Println("available")
\t} else {
\t\tfmt.Println("sold out")
\t}
}`,
        hint: {
          fa: 'بنویس `if stock > 0 { fmt.Println("available") } else { fmt.Println("sold out") }`.',
          en: 'Use `if stock > 0 { ... } else { ... }`.',
        },
      },
    },
    {
      id: 'ch06-03',
      number: 27,
      chapterId: 'ch06',
      title: { fa: 'زنجیرهٔ شرطی `else if`', en: 'else if Statement' },
      summary: {
        fa: 'بررسی چند شرط پشت‌سرهم وقتی بیش از دو حالت داری.',
        en: 'Test multiple conditions in order using `else if`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'دستور `else if` یه شرط جدید رو فقط وقتی چک می‌کنه که شرط‌های قبلی غلط شده باشن.',
          en: 'An `else if` checks a new condition when the previous `if` condition was `false`.',
        },
        {
          fa: 'مثلاً توی نمره‌دهی: اگه نمره ۹۰ به بالا بود `A`، وگرنه اگه ۷۵ به بالا بود `B`، وگرنه `C`.',
          en: 'In a grading script: `90+` gets `"A"`, otherwise `75+` gets `"B"`, otherwise `"C"`.',
        },
        {
          fa: 'Go شرط‌ها رو از بالا به پایین می‌خونه؛ به محض اینکه اولین شرط درست بشه، بلوک خودش رو اجرا می‌کنه و بقیهٔ `else if`ها و `else` رو دیگه چک نمی‌کنه.',
          en: 'Go checks conditions from top to bottom. As soon as one matches, its block runs and the rest of the chain is skipped.',
        },
      ],
      syntaxTemplate: {
        code: `if cond1 {
	// شرط اول درست است
} else if cond2 {
	// شرط دوم درست است
} else {
	// هیچ‌کدام درست نبود
}`,
        notes: [
          {
            token: '} else if cond2 {',
            explain: {
              fa: 'هر شاخهٔ جدید هم باید توی همون خط `}` قبلی نوشته بشه.',
              en: 'Like `else`, `else if` starts on the same line as the closing `}`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-03-ex1',
          title: { fa: 'سلام بر اساس ساعت روز', en: 'Greeting by Time of Day' },
          description: {
            fa: 'سه حالت مختلف با `if`، `else if` و `else`.',
            en: 'Branch across three time ranges.',
          },
          code: `package main

import "fmt"

func main() {
\thour := 14
\tif hour < 12 {
\t\tfmt.Println("Good morning")
\t} else if hour < 18 {
\t\tfmt.Println("Good afternoon")
\t} else {
\t\tfmt.Println("Good evening")
\t}
}`,
          expectedOutput: 'Good afternoon',
          outputVerified: false,
        },
        {
          id: 'ch06-03-ex2',
          title: { fa: 'اهمیت ترتیب شرط‌ها', en: 'Why Condition Order Matters' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: از بازهٔ سخت‌تر (`>= 90`) شروع کن و بیا پایین.',
            en: 'One new idea: place stricter thresholds before broader ones.',
          },
          code: `package main

import "fmt"

func main() {
\tscore := 92
\tif score >= 90 {
\t\tfmt.Println("A")
\t} else if score >= 75 {
\t\tfmt.Println("B")
\t} else {
\t\tfmt.Println("C")
\t}
}`,
          expectedOutput: 'A',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'اجرای زنجیرهٔ `else if`', en: 'else if Evaluation' },
        headers: [
          { fa: 'مرحله', en: 'Step' },
          { fa: 'رفتار', en: 'Behavior' },
        ],
        rows: [
          [
            { fa: 'بالا به پایین', en: 'Top to bottom' },
            { fa: 'اولین شرطِ `true` برنده می‌شه و بقیه رد می‌شن', en: 'First `true` branch runs; rest are skipped' },
          ],
          [
            { fa: 'شاخهٔ آخر `else`', en: 'Final `else`' },
            { fa: 'اختیاریه؛ وقتی هیچ شرطی `true` نشد اجرا می‌شه', en: 'Optional fallback if none matched' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'برعکس نوشتن ترتیب بازه‌ها', en: 'Putting Broader Conditions First' },
          detail: {
            fa: 'اگه اول بنویسی `if score >= 75` و بعد `else if score >= 90`، نمرهٔ `95` همون اول توی `>= 75` گیر می‌افته و هیچ‌وقت به `90` نمی‌رسه!',
            en: 'If `score >= 75` comes before `score >= 90`, a score of `95` stops at `75` and never reaches the `90` branch.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\t} else if hour < 18 {',
          explain: {
            fa: 'چون `14 < 12` غلط بود، میاد سراغ `14 < 18` که درسته و `"Good afternoon"` چاپ می‌شه.',
            en: '`14 < 12` was false, so Go checks `14 < 18` which is true.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-03-1',
          prompt: {
            fa: 'توی یک زنجیرهٔ `if / else if / else` اگه هر دو شرط اول و دوم درست باشن، چی چاپ می‌شه؟',
            en: 'If both the `if` and `else if` conditions are true, what happens?',
          },
          options: [
            { fa: 'فقط اولین شرط اجرا می‌شه و بقیه رد می‌شن', en: 'Only the first matching branch runs' },
            { fa: 'هر دو اجرا می‌شن', en: 'Both branches run' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی زنجیرهٔ `if / else if` فقط اولین شاخهٔ `true` اجرا می‌شه.',
            en: 'Once a branch matches, the remaining `else if` / `else` blocks are skipped.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا بین `else` و `if` اشتباهی علامت `;` یا خط جدید افتاده و خطا می‌ده. بنویس `} else if n > 0 {`.',
          en: 'Fix the syntax error between `else` and `if` on the middle branch.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tn := 5
\tif n > 10 {
\t\tfmt.Println("big")
\t} elseif n > 0 {
\t\tfmt.Println("small")
\t} else {
\t\tfmt.Println("zero")
\t}
}`,
        hint: {
          fa: 'توی Go کلمهٔ درست `else if` (با فاصله) هست، نه `elseif`.',
          en: 'In Go it is two words: `else if`, not `elseif`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tn := 5
\tif n > 10 {
\t\tfmt.Println("big")
\t} else if n > 0 {
\t\tfmt.Println("small")
\t} else {
\t\tfmt.Println("zero")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'برای `n := 0` با `if / else if / else` اگه مثبت بود `"pos"`، اگه منفی بود `"neg"` وگرنه `"zero"` چاپ کن.',
          en: 'Given `n := 0`, print `"pos"` if `n > 0`, `"neg"` if `n < 0`, otherwise `"zero"`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tn := 0
\t// else if رو پیاده کن
}`,
        testCode: '',
        expectedStdout: 'zero',
        solutionCode: `package main

import "fmt"

func main() {
\tn := 0
\tif n > 0 {
\t\tfmt.Println("pos")
\t} else if n < 0 {
\t\tfmt.Println("neg")
\t} else {
\t\tfmt.Println("zero")
\t}
}`,
        hint: {
          fa: 'سه شاخه بساز: `if n > 0`، `else if n < 0` و `else`.',
          en: 'Use `if n > 0`, `else if n < 0`, and `else`.',
        },
      },
    },
    {
      id: 'ch06-04',
      number: 28,
      chapterId: 'ch06',
      title: { fa: 'شرط‌های تودرتو (Nested if)', en: 'Nested if' },
      summary: {
        fa: 'گذاشتن یک `if` داخل `if` دیگر وقتی شرط دوم فقط در صورت درستیِ شرط اول معنی داره.',
        en: 'Place an `if` inside another `if` when a second check depends on the first.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'شرط تودرتو (`nested if`) یعنی یه `if` دیگه رو داخل بدنهٔ یک `if` بنویسی.',
          en: 'A nested `if` is simply an `if` statement placed inside another `if` block.',
        },
        {
          fa: 'مثلاً اول چک می‌کنی کاربر بلیت داره یا نه؛ فقط اگه بلیت داشت، داخلش چک می‌کنی صندلیش VIP هست یا عادی.',
          en: 'First you check if a guest has a ticket; only if they do, you check inside whether their seat is VIP or standard.',
        },
        {
          fa: 'شرط داخلی فقط وقتی بررسی می‌شه که شرط بیرونی `true` بوده باشه. مراقب باش زیاد تودرتوش نکنی (بیشتر از ۲–۳ سطح)، تا خوندنش راحت بمونه.',
          en: 'The inner `if` only runs when the outer `if` is `true`. Keep nesting shallow (2–3 levels max) so the code stays easy to read.',
        },
      ],
      syntaxTemplate: {
        code: `if outerCond {
	if innerCond {
		// هر دو درست بودن
	}
}`,
        notes: [
          {
            token: 'innerCond',
            explain: {
              fa: 'فقط زمانی بررسی و اجرا می‌شه که `outerCond` برابر `true` باشه.',
              en: 'Only evaluated if `outerCond` was `true`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-04-ex1',
          title: { fa: 'بررسی دومرحله‌ای با `if` تودرتو', en: 'Two-Step Check with Nested if' },
          description: {
            fa: 'اول عدد از ۱۰ بزرگ‌تره، بعد داخلش چک می‌شه از ۲۰ هم بزرگ‌تره یا نه.',
            en: 'Check if `num >= 10`, then check inside if `num > 15`.',
          },
          code: `package main

import "fmt"

func main() {
\tnum := 20
\tif num >= 10 {
\t\tfmt.Println("at least 10")
\t\tif num > 15 {
\t\t\tfmt.Println("also over 15")
\t\t}
\t}
}`,
          expectedOutput: 'at least 10\nalso over 15',
          outputVerified: false,
        },
        {
          id: 'ch06-04-ex2',
          title: { fa: 'تودرتو با `else` در شاخهٔ داخلی', en: 'Nested if with Inner else' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: وقتی کاربر لاگینه، سطح دسترسش رو مشخص کن.',
            en: 'One new idea: branch on role only when logged in.',
          },
          code: `package main

import "fmt"

func main() {
\tloggedIn := true
\tisAdmin := false
\tif loggedIn {
\t\tif isAdmin {
\t\t\tfmt.Println("admin panel")
\t\t} else {
\t\t\tfmt.Println("user home")
\t\t}
\t} else {
\t\tfmt.Println("please login")
\t}
}`,
          expectedOutput: 'user home',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'چه زمانی تودرتو بنویسیم؟', en: 'When to Nest if Statements' },
        headers: [
          { fa: 'حالت', en: 'Case' },
          { fa: 'پیشنهاد', en: 'Choice' },
        ],
        rows: [
          [
            { fa: 'پیام مرحلهٔ اول جدا چاپ بشه', en: 'Outer branch has its own action' },
            { fa: '`if` تودرتو', en: 'Nested `if`' },
          ],
          [
            { fa: 'هر دو شرط هم‌زمان فقط یه کار دارن', en: 'Both conditions share one action' },
            { fa: 'ترکیب با `&&`', en: 'Combine with `&&`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'بستن کروشه‌ها رو اشتباه شمردن', en: 'Misplaced Closing Braces' },
          detail: {
            fa: 'توی `if` تودرتو هر `if` کروشهٔ `}` خودش رو داره؛ تورفتگیِ منظم (`Tab`) کمکت می‌کنه ببینی هر `}` مال کدومه.',
            en: 'Every nested `if` needs its own matching `}`. Keep indentation tidy so braces line up.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\t\tif isAdmin {',
          explain: {
            fa: 'چون `loggedIn` برابر `true` بود وارد این شرط داخلی می‌شه.',
            en: 'Reached only because `loggedIn` was `true`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-04-1',
          prompt: {
            fa: 'اگه شرط بیرونی `false` باشه، آیا شرط داخلی اصلاً چک می‌شه؟',
            en: 'If the outer `if` is `false`, is the inner `if` evaluated?',
          },
          options: [
            { fa: 'نه، اصلاً وارد بلوک بیرونی نمی‌شه', en: 'No, the outer block is skipped completely' },
            { fa: 'بله، چک می‌شه', en: 'Yes, it still runs' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'وقتی شرط بیرونی غلط باشه، هیچ‌کدوم از خط‌های داخلش اجرا نمی‌شن.',
            en: 'Execution skips everything inside a false `if` block.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'به خاطر منطق غلط شرط داخلی (`isAdmin == true` وقتی کاربر ادمین نیست)، `"admin"` چاپ می‌شه یا اشتباهه! شرط بیرونی رو هم `age >= 18` کن تا برای سن ۱۵ `"ok"` چاپ نشه.',
          en: 'Fix the nested condition so `age := 15` does NOT enter the inner `hasTicket` check (change `age > 10` to `age >= 18`).',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tage := 15
\thasTicket := true
\tif age > 10 {
\t\tif hasTicket {
\t\t\tfmt.Println("allowed")
\t\t}
\t} else {
\t\tfmt.Println("blocked")
\t}
}`,
        hint: {
          fa: 'خط `if age > 10` رو بکن `if age >= 18`.',
          en: 'Change `age > 10` to `age >= 18`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tage := 15
\thasTicket := true
\tif age >= 18 {
\t\tif hasTicket {
\t\t\tfmt.Println("allowed")
\t\t}
\t} else {
\t\tfmt.Println("blocked")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'با `hasCard := true` و `pinOK := false`، اول با `if` بیرونی `hasCard` رو چک کن، و داخلش با `if/else` اگه `pinOK` درست بود `"open"` وگرنه `"wrong pin"` چاپ کن.',
          en: 'Check `hasCard := true` in an outer `if`, and inside it print `"open"` if `pinOK := false` is true, else `"wrong pin"`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\thasCard := true
\tpinOK := false
\t// if تودرتو بنویس
}`,
        testCode: '',
        expectedStdout: 'wrong pin',
        solutionCode: `package main

import "fmt"

func main() {
\thasCard := true
\tpinOK := false
\tif hasCard {
\t\tif pinOK {
\t\t\tfmt.Println("open")
\t\t} else {
\t\t\tfmt.Println("wrong pin")
\t\t}
\t}
}`,
        hint: {
          fa: 'داخل `if hasCard { ... }` یه `if pinOK { ... } else { ... }` بذار.',
          en: 'Put `if pinOK { ... } else { ... }` inside `if hasCard { ... }`.',
        },
      },
    },
    {
      id: 'ch06-05',
      number: 29,
      chapterId: 'ch06',
      title: { fa: 'دستور `switch`', en: 'switch Statement' },
      summary: {
        fa: 'انتخاب یکی از چندین حالت تکی با `switch` بدون نیاز به `break` در آخر هر `case`.',
        en: 'Select one of many code blocks cleanly with `switch` (no `break` keyword needed).',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'وقتی یه متغیر می‌تونه چند تا مقدار مشخص داشته باشه، دستور `switch` از یک ردیف طولانی `if / else if` خیلی خواناتر و مرتب‌تره.',
          en: 'Use `switch` to select one of many code blocks to run instead of writing a long `if / else if` chain.',
        },
        {
          fa: 'مثلاً تبدیل شمارهٔ روز هفته (`1` تا `7`) به اسم روز، یا انتخاب متن پیام بر اساس کد وضعیت (`200`, `404`, `500`).',
          en: 'Turning day numbers (`1`..`7`) into weekday names or handling HTTP codes (`200`, `404`) reads much cleaner as a `switch`.',
        },
        {
          fa: 'یک ویژگی خیلی خوب Go اینه که هر `case` بعد از اجرا **خودکار متوقف می‌شه** و لازم نیست تهش `break` بنویسی! همچنین شاخهٔ اختیاری `default:` وقتی اجرا می‌شه که هیچ کدوم از `case`ها نخوره.',
          en: 'Go’s `switch` runs ONLY the matching `case` and stops automatically—no `break` needed! The optional `default:` runs if no case matches.',
        },
      ],
      syntaxTemplate: {
        code: `switch day {
case 1:
	fmt.Println("Saturday")
case 2:
	fmt.Println("Sunday")
default:
	fmt.Println("Other day")
}`,
        notes: [
          {
            token: 'case 1:',
            explain: {
              fa: 'اگه `day == 1` بود اجرا می‌شه و بعد از پایانِ این شاخه خودکار از `switch` خارج می‌شه.',
              en: 'Runs if `day == 1`, then exits the `switch` automatically.',
            },
          },
          {
            token: 'default:',
            explain: {
              fa: 'وقتی هیچ‌کدوم از `case`های بالا برابر نبود، این شاخه اجرا می‌شه.',
              en: 'Fallback branch when no `case` matches.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-05-ex1',
          title: { fa: 'انتخاب روز با `switch`', en: 'Single-Case switch' },
          description: {
            fa: 'تبدیل عدد `day` به نام روز هفته.',
            en: 'Match `day` against single `case` values.',
          },
          code: `package main

import "fmt"

func main() {
\tday := 2
\tswitch day {
\tcase 1:
\t\tfmt.Println("Monday")
\tcase 2:
\t\tfmt.Println("Tuesday")
\tcase 3:
\t\tfmt.Println("Wednesday")
\tdefault:
\t\tfmt.Println("Weekend")
\t}
}`,
          expectedOutput: 'Tuesday',
          outputVerified: false,
        },
        {
          id: 'ch06-05-ex2',
          title: { fa: 'اجرای `default` روی رشته', en: 'switch on Strings with default' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `switch` روی `string` هم کار می‌کنه و اگه مطابقت نداشت می‌ره سراغ `default`.',
            en: 'One new idea: `switch` works on `string` values and falls back to `default`.',
          },
          code: `package main

import "fmt"

func main() {
\trole := "guest"
\tswitch role {
\tcase "admin":
\t\tfmt.Println("Full access")
\tcase "editor":
\t\tfmt.Println("Edit access")
\tdefault:
\t\tfmt.Println("Read only")
\t}
}`,
          expectedOutput: 'Read only',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'بخش‌های دستور `switch`', en: 'Parts of switch' },
        headers: [
          { fa: 'بخش', en: 'Part' },
          { fa: 'نقش', en: 'Role' },
        ],
        rows: [
          [
            { fa: '`switch expr {`', en: '`switch expr {`' },
            { fa: 'مقداری که می‌خوای مقایسه بشه', en: 'Value to match' },
          ],
          [
            { fa: '`case val:`', en: '`case val:`' },
            { fa: 'شاخه‌ای که وقتی `expr == val` باشه اجرا می‌شه', en: 'Runs when `expr == val`' },
          ],
          [
            { fa: '`default:`', en: '`default:`' },
            { fa: 'وقتی هیچ `case` نخوره اجرا می‌شه', en: 'Fallback when nothing matches' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوع `case` باید با نوع `switch` یکی باشه', en: 'Case Types Must Match the Switch Value' },
          detail: {
            fa: 'اگه `switch day` عدد (`int`) هست، نمی‌تونی بنویسی `case "2":` (متن)! همهٔ `case`ها باید هم‌نوع باشن.',
            en: 'You cannot match a string `case "2":` inside a `switch` on an `int`. Types must match.',
          },
        },
      ],
      walkthrough: [
        {
          line: 10,
          code: '\tcase 2:',
          explain: {
            fa: 'با `day := 2` مطابقت داره، `"Tuesday"` چاپ می‌شه و تمام (بدون نیاز به `break`).',
            en: 'Matches `day := 2`, prints `"Tuesday"`, and stops automatically.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-05-1',
          prompt: {
            fa: 'آیا توی `switch` زبان Go بعد از هر `case` باید `break` بذاری؟',
            en: 'Do you need to write `break` at the end of each `case` in Go?',
          },
          options: [
            { fa: 'نه، Go خودکار بعد از اجرای `case` خارج می‌شه', en: 'No, Go breaks automatically after a matching `case`' },
            { fa: 'بله، وگرنه میره سراغ شاخهٔ بعدی', en: 'Yes, otherwise execution falls through' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go هر `case` خودش متوقف می‌شه و سراغ `case` بعدی نمی‌ره.',
            en: 'Go automatically exits `switch` at the end of the matched `case`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'بعد از `case 404` علامت دونقطه `:` جا افتاده! بذارش تا کد اجرا بشه.',
          en: 'The colon `:` after `case 404` is missing. Add it so the code compiles.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tcode := 404
\tswitch code {
\tcase 200:
\t\tfmt.Println("OK")
\tcase 404
\t\tfmt.Println("Not Found")
\t}
}`,
        hint: {
          fa: '`case 404` رو بکن `case 404:`.',
          en: 'Change `case 404` to `case 404:`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tcode := 404
\tswitch code {
\tcase 200:
\t\tfmt.Println("OK")
\tcase 404:
\t\tfmt.Println("Not Found")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'با `switch grade` روی `grade := "B"`، برای `"A"` بنویس `"excellent"`، برای `"B"` بنویس `"good"` و در `default` بنویس `"try again"`.',
          en: 'Write a `switch` on `grade := "B"` printing `"excellent"` for `"A"`, `"good"` for `"B"`, and `"try again"` for `default`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tgrade := "B"
\t// switch رو بنویس
}`,
        testCode: '',
        expectedStdout: 'good',
        solutionCode: `package main

import "fmt"

func main() {
\tgrade := "B"
\tswitch grade {
\tcase "A":
\t\tfmt.Println("excellent")
\tcase "B":
\t\tfmt.Println("good")
\tdefault:
\t\tfmt.Println("try again")
\t}
}`,
        hint: {
          fa: 'از `switch grade { case "A": ... case "B": ... default: ... }` استفاده کن.',
          en: 'Add `case "A":`, `case "B":`, and `default:` inside `switch grade`.',
        },
      },
    },
    {
      id: 'ch06-06',
      number: 30,
      chapterId: 'ch06',
      title: { fa: '`switch` چندموردی (Multi-case)', en: 'Multi-case switch' },
      summary: {
        fa: 'قرار دادن چند مقدار توی یک `case` با کاما، و `switch` بدون شرط به جای `else if` طولانی.',
        en: 'Match multiple values in one `case` with commas, plus tagless `switch`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'توی Go می‌تونی توی یه دونه `case` چند تا مقدار رو با کاما `,` کنار هم بذاری تا همه‌شون یه کار مشترک رو انجام بدن.',
          en: 'A single `case` in Go can match multiple values separated by commas.',
        },
        {
          fa: 'مثلاً توی روزهای هفته، دوشنبه تا چهارشنبه همگی «وسط هفته» هستن و پنج‌شنبه و جمعه «آخر هفته» — به جای ۵ تا `case` تکراری، توی دو تا `case` جمعشون می‌کنی.',
          en: 'Days `1, 2, 3, 4, 5` are all weekdays, while `6, 7` are the weekend—you can group them cleanly in just two `case` lines.',
        },
        {
          fa: 'علاوه بر این، اگه جلوی `switch` اصلاً متغیری نذاری (`switch { ... }`)، توی هر `case` می‌تونی شرط بولی بنویسی (مثل `case score >= 90:`)؛ این شکل یه جایگزین خیلی خوانا برای `else if` طولانی هست.',
          en: 'You can also write `switch { ... }` with no value after `switch`, turning each `case` into a boolean condition—a very clean replacement for long `else if` chains.',
        },
      ],
      syntaxTemplate: {
        code: `switch day {
case 1, 2, 3, 4, 5:
	fmt.Println("Weekday")
case 6, 7:
	fmt.Println("Weekend")
}`,
        notes: [
          {
            token: 'case 1, 2, 3, 4, 5:',
            explain: {
              fa: 'اگه `day` برابر هر کدوم از این ۵ عدد باشه، همین شاخه اجرا می‌شه.',
              en: 'Matches if `day` equals any value in the comma-separated list.',
            },
          },
          {
            token: 'switch { case x > 0: ... }',
            explain: {
              fa: 'شکلِ بدون مقدار: اولین شرطِ `true` رو پیدا و اجرا می‌کنه.',
              en: 'Tagless switch: runs the first `case` condition that is `true`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-06-ex1',
          title: { fa: 'چند مقدار در یه `case`', en: 'Multi-case switch' },
          description: {
            fa: 'گروه‌بندی روزهای کاری و تعطیل توی دو تا `case`.',
            en: 'Group weekdays and weekend days in two `case` branches.',
          },
          code: `package main

import "fmt"

func main() {
\tday := 6
\tswitch day {
\tcase 1, 2, 3, 4, 5:
\t\tfmt.Println("Weekday")
\tcase 6, 7:
\t\tfmt.Println("Weekend")
\tdefault:
\t\tfmt.Println("Invalid day")
\t}
}`,
          expectedOutput: 'Weekend',
          outputVerified: false,
        },
        {
          id: 'ch06-06-ex2',
          title: { fa: '`switch` بدون متغیر (شرطی)', en: 'Tagless Condition switch' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: بدون نوشتن متغیر بعد از `switch`، بازه‌ها رو توی `case` بنویس.',
            en: 'One new idea: omit the expression after `switch` to write condition cases.',
          },
          code: `package main

import "fmt"

func main() {
\tspeed := 95
\tswitch {
\tcase speed > 100:
\t\tfmt.Println("Too fast")
\tcase speed >= 60:
\t\tfmt.Println("Cruising")
\tdefault:
\t\tfmt.Println("Slow")
\t}
}`,
          expectedOutput: 'Cruising',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مدل‌های `switch` در Go', en: 'Go switch Styles' },
        headers: [
          { fa: 'مدل', en: 'Style' },
          { fa: 'مثال', en: 'Example' },
        ],
        rows: [
          [
            { fa: 'چند مقدار با کاما', en: 'Multi-case' },
            { fa: '`case "Sat", "Sun":`', en: '`case "Sat", "Sun":`' },
          ],
          [
            { fa: 'بدون مقدار (شرطی)', en: 'Tagless switch' },
            { fa: '`switch { case n < 0: ... }`', en: '`switch { case n < 0: ... }`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'استفاده از `||` به جای کاما توی `case`', en: 'Using || Instead of Commas in case' },
          detail: {
            fa: 'توی `switch x` برای چند مقدار هم‌نوع، به جای `case 1 || 2:` باید بنویسی `case 1, 2:`.',
            en: 'Inside `switch x`, list multiple values with commas (`case 1, 2:`), not `case 1 || 2:`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\tcase 6, 7:',
          explain: {
            fa: 'چون `day` برابر `6` هست، با این `case` جور درمیاد و `"Weekend"` چاپ می‌شه.',
            en: '`day` (`6`) matches the `6, 7` case.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-06-1',
          prompt: {
            fa: 'چطور توی یک `case` هم مقدار `200` و هم `201` رو پوشش می‌دی؟',
            en: 'How do you match both `200` and `201` in a single `case`?',
          },
          options: [
            { fa: '`case 200, 201:`', en: '`case 200, 201:`' },
            { fa: '`case 200 || 201:`', en: '`case 200 || 201:`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'مقدارها توی `case` چندموردی با کاما `,` از هم جدا می‌شن.',
            en: 'Multi-case values are separated by commas.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا توی `case` به جای کاما `,` از `||` استفاده شده و خطا می‌ده. اصلاحش کن.',
          en: '`case "a" || "e":` is invalid syntax. Separate multi-case values with a comma instead.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tletter := "e"
\tswitch letter {
\tcase "a" || "e":
\t\tfmt.Println("vowel")
\tdefault:
\t\tfmt.Println("other")
\t}
}`,
        hint: {
          fa: '`||` رو تبدیل کن به کاما `,`.',
          en: 'Replace `||` with `,`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tletter := "e"
\tswitch letter {
\tcase "a", "e":
\t\tfmt.Println("vowel")
\tdefault:
\t\tfmt.Println("other")
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'با `month := 7` یه `switch` بنویس که `case 1, 2, 3:` بنویسه `"Q1"`، `case 4, 5, 6:` بنویسه `"Q2"` و `default:` بنویسه `"H2"`.',
          en: 'Write a multi-case `switch` on `month := 7` printing `"Q1"` for `1, 2, 3`, `"Q2"` for `4, 5, 6`, and `"H2"` for `default`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tmonth := 7
\t// switch چندموردی بنویس
}`,
        testCode: '',
        expectedStdout: 'H2',
        solutionCode: `package main

import "fmt"

func main() {
\tmonth := 7
\tswitch month {
\tcase 1, 2, 3:
\t\tfmt.Println("Q1")
\tcase 4, 5, 6:
\t\tfmt.Println("Q2")
\tdefault:
\t\tfmt.Println("H2")
\t}
}`,
        hint: {
          fa: 'دو تا `case` با کاما بذار و یه `default: fmt.Println("H2")`.',
          en: 'Add `case 1, 2, 3:`, `case 4, 5, 6:`, and `default:`.',
        },
      },
    },
    {
      id: 'ch06-07',
      number: 31,
      chapterId: 'ch06',
      title: { fa: 'حلقه‌های `for` و `range`', en: 'for Loops & range' },
      summary: {
        fa: 'تکرار کد با تنها حلقهٔ Go (`for`): شمارنده، `break` و `continue`، حلقهٔ شرطی و پیمایش اسلایس با `range`.',
        en: 'Repeat work using Go’s single loop keyword `for`, `break`/`continue`, and `for ... range`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'توی Go کلمهٔ `while` نداریم؛ `for` تنها کلیدواژهٔ حلقه هست و همهٔ مدل‌های تکرار رو با همین `for` می‌نویسی.',
          en: 'The `for` loop is the only loop statement in Go, handling counting loops, condition-only loops, and collection iteration.',
        },
        {
          fa: 'مثلاً وقتی می‌خوای از `1` تا `5` بشماری، یا تک‌تک آیتم‌های یه اسلایس قیمت رو جمع بزنی، از حلقهٔ `for` استفاده می‌کنی.',
          en: 'Whether counting `1` to `5` or totaling every price in a slice, `for` does the job cleanly.',
        },
        {
          fa: 'حلقهٔ شمارنده سه بخش داره (`for i := 0; i < 5; i++`). با `continue` فقط این دور رو رد می‌کنی و با `break` کلاً از حلقه بیرون میای. برای چرخیدن روی اسلایس یا آرایه هم `for idx, val := range slice` هم اندیس و هم مقدار رو می‌ده (هر کدوم رو نخواستی جای اسمش `_` بذار).',
          en: 'A 3-part loop runs `for i := 0; i < 5; i++`. `continue` skips to the next step and `break` exits early. To loop over a slice or array, `for idx, val := range items` gives both index and value (use `_` to skip one).',
        },
      ],
      syntaxTemplate: {
        code: `for i := 0; i < 3; i++ {
	fmt.Println(i)
}
for i, v := range items {
	fmt.Println(i, v)
}`,
        notes: [
          {
            token: 'i := 0; i < 3; i++',
            explain: {
              fa: 'بخش اول شروع (`i := 0`)، بخش دوم شرط ادامه (`i < 3`)، بخش سوم گامِ هر دور (`i++`). بینشون `;` میاد.',
              en: 'Start (`i := 0`), stop condition (`i < 3`), and step (`i++`), separated by `;`.',
            },
          },
          {
            token: 'for i, v := range items',
            explain: {
              fa: 'توی هر دور اندیس `i` و مقدار `v` از `items` رو می‌ده.',
              en: 'Yields index `i` and copy of value `v` on each iteration.',
            },
          },
          {
            token: 'for _, v := range items',
            explain: {
              fa: 'با `_` اندیس رو نادیده می‌گیری تا خطای متغیر استفاده‌نشده نگیری.',
              en: 'Discards the index with `_` so Go won’t complain about unused variables.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch06-07-ex1',
          title: { fa: 'شمارش با حلقهٔ `for`', en: 'Counting with for' },
          description: {
            fa: 'ساده‌ترین حلقهٔ `for` از `0` تا `2`.',
            en: 'Loop from `0` up to `2`.',
          },
          code: `package main

import "fmt"

func main() {
\tfor i := 0; i < 3; i++ {
\t\tfmt.Println(i)
\t}
}`,
          expectedOutput: '0\n1\n2',
          outputVerified: false,
        },
        {
          id: 'ch06-07-ex2',
          title: { fa: '`continue` و `break`', en: 'Skipping & Stopping with continue and break' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `2` رو رد کن و وقتی به `4` رسیدی کلاً متوقف شو.',
            en: 'One new idea: skip `2` with `continue` and exit at `4` with `break`.',
          },
          code: `package main

import "fmt"

func main() {
\tfor i := 0; i < 6; i++ {
\t\tif i == 2 {
\t\t\tcontinue
\t\t}
\t\tif i == 4 {
\t\t\tbreak
\t\t}
\t\tfmt.Println(i)
\t}
}`,
          expectedOutput: '0\n1\n3',
          outputVerified: false,
        },
        {
          id: 'ch06-07-ex3',
          title: { fa: 'پیمایش اسلایس با `range`', en: 'Looping Over a Slice with range' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: گرفتن اندیس و مقدار تک‌تک آیتم‌های اسلایس.',
            en: 'One new idea: iterate index and value of a slice.',
          },
          code: `package main

import "fmt"

func main() {
\tfruits := []string{"apple", "pear"}
\tfor i, name := range fruits {
\t\tfmt.Println(i, name)
\t}
}`,
          expectedOutput: '0 apple\n1 pear',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'شکل‌های حلقهٔ `for`', en: 'Forms of the for Loop' },
        headers: [
          { fa: 'شکل', en: 'Form' },
          { fa: 'کاربرد', en: 'When to Use' },
        ],
        rows: [
          [
            { fa: '`for i := 0; i < n; i++`', en: '`for i := 0; i < n; i++`' },
            { fa: 'شمارش با تعداد مشخص', en: 'Counted repetitions' },
          ],
          [
            { fa: '`for cond { ... }`', en: '`for cond { ... }`' },
            { fa: 'مثل `while` تا وقتی شرط درسته', en: '`while`-style condition loop' },
          ],
          [
            { fa: '`for _, v := range s`', en: '`for _, v := range s`' },
            { fa: 'پیمایش عناصر اسلایس یا آرایه', en: 'Iterating elements of a slice/array' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'فراموش کردن `;` وسط `for` و ساخت متغیر استفاده‌نشده توی `range`', en: 'Missing Semicolons or Unused Loop Variables' },
          detail: {
            fa: 'توی `for i := 0; i < 3; i++` حتماً باید دو تا `;` بذاری. همچنین توی `for i, v := range s` اگه `i` رو استفاده نمی‌کنی بنویس `_` وگرنه خطای متغیر استفاده‌نشده می‌ده.',
            en: 'Include both semicolons in 3-part `for` headers, and replace any unused `range` index or value with `_`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tfor i, name := range fruits {',
          explain: {
            fa: 'دور اول `i=0, name="apple"` و دور دوم `i=1, name="pear"` می‌شه.',
            en: 'First step gives `0, "apple"`, second step gives `1, "pear"`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-06-07-1',
          prompt: {
            fa: 'وقتی توی `for _, v := range nums` فقط مقدار رو می‌خوای و اندیس لازم نداری، چی می‌ذاری؟',
            en: 'In `for ???, v := range nums`, what discards the unused index?',
          },
          options: [
            { fa: '`_`', en: '`_`' },
            { fa: '`skip`', en: '`skip`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'شناسهٔ خالی `_` اندیس رو دور می‌ریزه تا خطای متغیر استفاده‌نشده نگیری.',
            en: 'The blank identifier `_` discards values you do not need.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی سرِ حلقهٔ `for` بین شرط `i < 3` و `i++` سمی‌کالن `;` جا افتاده و ارور می‌ده! بذارش.',
          en: 'A semicolon `;` is missing between `i < 3` and `i++`. Add it so the loop compiles.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tfor i := 0; i < 3 i++ {
\t\tfmt.Println(i)
\t}
}`,
        hint: {
          fa: 'بعد از `i < 3` یه `;` بذار.',
          en: 'Put `;` after `i < 3`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tfor i := 0; i < 3; i++ {
\t\tfmt.Println(i)
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'با `for ... range` و `_` همهٔ عددهای اسلایس `nums := []int{5, 10, 15}` رو توی `total` جمع بزن و حاصلش رو چاپ کن.',
          en: 'Use `for _, n := range nums` to add up `nums := []int{5, 10, 15}` into `total` and print `total`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tnums := []int{5, 10, 15}
\ttotal := 0
\t// با range جمع بزن و total رو چاپ کن
}`,
        testCode: '',
        expectedStdout: '30',
        solutionCode: `package main

import "fmt"

func main() {
\tnums := []int{5, 10, 15}
\ttotal := 0
\tfor _, n := range nums {
\t\ttotal += n
\t}
\tfmt.Println(total)
}`,
        hint: {
          fa: 'بنویس `for _, n := range nums { total += n }` و بعد `fmt.Println(total)`.',
          en: 'Loop with `for _, n := range nums { total += n }` and print `total`.',
        },
      },
    },
  ],
};
