import type { Chapter } from '../../types';

export const CH05_CONTROL_FLOW: Chapter = {
  id: 'ch05',
  number: 5,
  title: { fa: 'عملگرها (Operators)', en: 'Operators' },
  subtitle: {
    fa: 'مرور عملگرها، حسابی، انتساب، مقایسه‌ای، منطقی و بیتی',
    en: 'Operators overview: arithmetic, assignment, comparison, logical, and bitwise operators',
  },
  lessons: [
    {
      id: 'ch05-01',
      number: 19,
      chapterId: 'ch05',
      title: { fa: 'آشنایی با عملگرها', en: 'Operators Overview' },
      summary: {
        fa: 'عملگر چیه، چطور مقدارها رو ترکیب می‌کنه و ۵ دستهٔ اصلی عملگرها در Go.',
        en: 'See how operators combine values and explore the five operator groups in Go.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'عملگر (`operator`) علامتیه که روی متغیرها و مقدارها یه عملیات انجام می‌ده و نتیجهٔ جدید می‌سازه.',
          en: 'An operator is a symbol that performs an operation on variables and values.',
        },
        {
          fa: 'مثلاً توی یه فروشگاه، برای جمع کردن قیمت دو تا کالا از `+`، برای کم کردن موجودی از `+=`/`-=` و برای چک کردن اینکه مبلغ از ۱۰۰ بیشتره یا نه از `>` استفاده می‌کنی.',
          en: 'When building a checkout total, you use `+` to add prices, `-=` to subtract a discount, and `>` to check if a user qualifies for free shipping.',
        },
        {
          fa: 'توی Go عملگرها به ۵ دستهٔ اصلی تقسیم می‌شن: حسابی (`+`, `-`, ...)، انتساب (`=`, `+=`, ...)، مقایسه‌ای (`==`, `<`, ...)، منطقی (`&&`, `||`, `!`) و بیتی (`&`, `|`, ...). توی درس‌های بعدی هر کدوم رو جدا و کامل می‌بینیم.',
          en: 'Go groups operators into five families: Arithmetic, Assignment, Comparison, Logical, and Bitwise. We’ll cover each one step by step in the next lessons.',
        },
      ],
      syntaxTemplate: {
        code: `sum := 10 + 5
sum += 2
isBig := sum > 15`,
        notes: [
          {
            token: '10 + 5',
            explain: {
              fa: 'عملگر حسابی: دو مقدار رو جمع می‌زنه.',
              en: 'Arithmetic operator: adds two values.',
            },
          },
          {
            token: 'sum += 2',
            explain: {
              fa: 'عملگر انتساب: `2` رو به `sum` اضافه می‌کنه.',
              en: 'Assignment operator: adds `2` into `sum`.',
            },
          },
          {
            token: 'sum > 15',
            explain: {
              fa: 'عملگر مقایسه‌ای: یه `bool` (`true` یا `false`) برمی‌گردونه.',
              en: 'Comparison operator: returns `true` or `false`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-01-ex1',
          title: { fa: 'جمع زدن با `+`', en: 'Adding Values with +' },
          description: {
            fa: 'ساده‌ترین مثال ترکیب دو مقدار و ذخیرهٔ نتیجه.',
            en: 'Add two numbers and store the sum.',
          },
          code: `package main

import "fmt"

func main() {
\tsum := 15 + 25
\tfmt.Println(sum)
}`,
          expectedOutput: '40',
          outputVerified: false,
        },
        {
          id: 'ch05-01-ex2',
          title: { fa: 'جمع شدن متغیرها به هم', en: 'Combining Variables' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: می‌تونی دو تا متغیر رو با هم جمع کنی و نتیجه رو توی سومی بریزی.',
            en: 'One new idea: combine existing variables inside expressions.',
          },
          code: `package main

import "fmt"

func main() {
\tsum1 := 100 + 50
\tsum2 := sum1 + 250
\tsum3 := sum2 + sum2
\tfmt.Println(sum1, sum2, sum3)
}`,
          expectedOutput: '150 400 800',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: '۵ دستهٔ عملگرها در Go', en: 'Five Operator Groups' },
        headers: [
          { fa: 'دسته', en: 'Group' },
          { fa: 'مثال‌ها', en: 'Examples' },
        ],
        rows: [
          [
            { fa: 'حسابی (Arithmetic)', en: 'Arithmetic' },
            { fa: '`+`, `-`, `*`, `/`, `%`, `++`, `--`', en: '`+`, `-`, `*`, `/`, `%`, `++`, `--`' },
          ],
          [
            { fa: 'انتساب (Assignment)', en: 'Assignment' },
            { fa: '`=`, `+=`, `-=`, `*=`', en: '`=`, `+=`, `-=`, `*=`' },
          ],
          [
            { fa: 'مقایسه‌ای (Comparison)', en: 'Comparison' },
            { fa: '`==`, `!=`, `>`, `<`, `>=`, `<=`', en: '`==`, `!=`, `>`, `<`, `>=`, `<=`' },
          ],
          [
            { fa: 'منطقی (Logical)', en: 'Logical' },
            { fa: '`&&`, `||`, `!`', en: '`&&`, `||`, `!`' },
          ],
          [
            { fa: 'بیتی (Bitwise)', en: 'Bitwise' },
            { fa: '`&`, `|`, `^`, `<<`, `>>`', en: '`&`, `|`, `^`, `<<`, `>>`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'هم‌نوع نبودن دو طرفِ عملگر', en: 'Mixing Different Types in Operations' },
          detail: {
            fa: 'توی Go دو طرف عملگرهایی مثل `+` یا `==` باید هم‌نوع باشن؛ نمی‌تونی یه متغیر `int` رو مستقیم با یه متغیر `float64` جمع بزنی.',
            en: 'Both sides of an operator must match in type; you cannot add an `int` variable directly to a `float64` variable.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tsum2 := sum1 + 250',
          explain: {
            fa: 'مقدار `sum1` (`150`) رو با `250` جمع می‌کنه و `400` می‌شه.',
            en: 'Adds `250` to `sum1` (`150`) giving `400`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-01-1',
          prompt: {
            fa: 'کدوم دستهٔ عملگرها خروجی `true` یا `false` می‌ده؟',
            en: 'Which operator group produces a `true` or `false` result?',
          },
          options: [
            { fa: 'عملگرهای مقایسه‌ای (`==`, `>`)', en: 'Comparison operators (`==`, `>`)' },
            { fa: 'عملگرهای حسابی (`+`, `-`)', en: 'Arithmetic operators (`+`, `-`)' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عملگرهای مقایسه‌ای و منطقی همیشه نتیجهٔ `bool` برمی‌گردونن.',
            en: 'Comparison and logical operators always yield a `bool`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی خط زیر یه `int` و یه `string` با هم جمع شدن و Go ارور می‌ده. `b` رو به عدد صحیح تغییر بده.',
          en: 'An `int` and a `string` cannot be added directly. Change `b` to `5` so both are `int`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar a int = 10
\tvar b string = "5"
\tfmt.Println(a + b)
}`,
        hint: {
          fa: '`var b string = "5"` رو عوض کن به `var b int = 5`.',
          en: 'Change `var b string = "5"` to `var b int = 5`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar a int = 10
\tvar b int = 5
\tfmt.Println(a + b)
}`,
      },
      task: {
        prompt: {
          fa: 'متغیر `x` رو برابر `20` و `y` رو برابر `4` بذار، جمع و تفریقشون رو به ترتیب توی یه `fmt.Println` چاپ کن.',
          en: 'Declare `x := 20` and `y := 4`, then print `x + y` and `x - y` on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tx := 20
\ty := 4
\t// جمع و تفریق رو چاپ کن
}`,
        testCode: '',
        expectedStdout: '24 16',
        solutionCode: `package main

import "fmt"

func main() {
\tx := 20
\ty := 4
\tfmt.Println(x+y, x-y)
}`,
        hint: {
          fa: 'بنویس `fmt.Println(x+y, x-y)`.',
          en: 'Write `fmt.Println(x+y, x-y)`.',
        },
      },
    },
    {
      id: 'ch05-02',
      number: 20,
      chapterId: 'ch05',
      title: { fa: 'عملگرهای حسابی', en: 'Arithmetic Operators' },
      summary: {
        fa: 'جمع، تفریق، ضرب، تقسیم، باقی‌مانده (`%`) و قواعد `++` و `--` در Go.',
        en: 'Use `+`, `-`, `*`, `/`, `%`, plus `++` and `--` statements.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'عملگرهای حسابی کارهای معمول ریاضی رو روی عددها انجام می‌دن: جمع (`+`)، تفریق (`-`)، ضرب (`*`)، تقسیم (`/`)، باقی‌مانده (`%`)، یکی زیاد کردن (`++`) و یکی کم کردن (`--`).',
          en: 'Arithmetic operators perform everyday math on numbers: `+`, `-`, `*`, `/`, `%`, `++`, and `--`.',
        },
        {
          fa: 'مثلاً اگه `135` ثانیه داشته باشی، با تقسیمِ صحیح `135 / 60` تعداد دقیقه‌های کامل (`2`) و با `135 % 60` ثانیه‌های باقی‌مونده (`15`) رو به دست میاری.',
          en: 'To turn `135` seconds into minutes and seconds, `135 / 60` gives `2` whole minutes and `135 % 60` gives `15` remaining seconds.',
        },
        {
          fa: 'حواست به دو تا قانون مخصوص Go باشه: اول، تقسیم دو عدد `int` همیشه بخش اعشاری رو میندازه دور (`7 / 2` می‌شه `3`!). دوم، `x++` و `x--` فقط باید توی خطِ خودشون نوشته بشن (`++x` یا `y := x++` خطاست).',
          en: 'Two Go rules to remember: dividing two `int` values drops the decimal part (`7 / 2 == 3`), and `x++`/`x--` only work as standalone postfix statements (not `++x` or `y := x++`).',
        },
      ],
      syntaxTemplate: {
        code: `rem := 17 % 5
count++
count--`,
        notes: [
          {
            token: '17 % 5',
            explain: {
              fa: 'باقی‌ماندهٔ تقسیم صحیح ۱۷ بر ۵ رو می‌ده (`2`).',
              en: 'Remainder of `17` divided by `5` (`2`).',
            },
          },
          {
            token: 'count++',
            explain: {
              fa: 'مقدار `count` رو `1` واحد زیاد می‌کنه؛ باید تنها توی خط خودش باشه.',
              en: 'Increments `count` by `1`; must stand alone as a statement.',
            },
          },
          {
            token: 'count--',
            explain: {
              fa: 'مقدار `count` رو `1` واحد کم می‌کنه.',
              en: 'Decrements `count` by `1`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-02-ex1',
          title: { fa: 'چهار عمل اصلی و باقی‌مانده', en: 'Basic Arithmetic & Modulo' },
          description: {
            fa: 'تست جمع، ضرب، تقسیم صحیح و باقی‌مانده (`%`).',
            en: 'Run basic math operations and modulo `%`.',
          },
          code: `package main

import "fmt"

func main() {
\ta, b := 17, 5
\tfmt.Println(a+b, a-b, a*b, a/b, a%b)
}`,
          expectedOutput: '22 12 85 3 2',
          outputVerified: false,
        },
        {
          id: 'ch05-02-ex2',
          title: { fa: 'تغییر یکی‌یکی با `++` و `--`', en: 'Increment & Decrement Statements' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `++` و `--` توی خط مستقل.',
            en: 'One new idea: standalone `x++` and `x--` statements.',
          },
          code: `package main

import "fmt"

func main() {
\tsteps := 5
\tsteps++
\tsteps++
\tsteps--
\tfmt.Println("steps:", steps)
}`,
          expectedOutput: 'steps: 6',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'عملگرهای حسابی Go', en: 'Arithmetic Operators' },
        headers: [
          { fa: 'عملگر', en: 'Operator' },
          { fa: 'اسم', en: 'Name' },
          { fa: 'مثال', en: 'Example' },
        ],
        rows: [
          [
            { fa: '`+` / `-` / `*`', en: '`+` / `-` / `*`' },
            { fa: 'جمع / تفریق / ضرب', en: 'Add / Subtract / Multiply' },
            { fa: '`3 * 4 == 12`', en: '`3 * 4 == 12`' },
          ],
          [
            { fa: '`/`', en: '`/`' },
            { fa: 'تقسیم (روی `int` بدون اعشار)', en: 'Divide (truncates on `int`)' },
            { fa: '`7 / 2 == 3`', en: '`7 / 2 == 3`' },
          ],
          [
            { fa: '`%`', en: '`%`' },
            { fa: 'باقی‌مانده (فقط اعداد صحیح)', en: 'Modulus (integers only)' },
            { fa: '`7 % 2 == 1`', en: '`7 % 2 == 1`' },
          ],
          [
            { fa: '`x++` / `x--`', en: '`x++` / `x--`' },
            { fa: 'افزایش / کاهش یکی', en: 'Increment / Decrement by 1' },
            { fa: '`x++`', en: '`x++`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن `++x` یا `fmt.Println(x++)`', en: 'Prefix ++x or x++ Inside Println' },
          detail: {
            fa: 'توی Go شکلِ `++x` وجود نداره و `x++` مقدار برنمی‌گردونه؛ پس نمی‌تونی بذاریش داخل `fmt.Println` یا سمت راست `=`. حتماً توی خط خودش بنویسش.',
            en: 'Go forbids `++x` and `fmt.Println(x++)`. Put `x++` on its own line first.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tsteps++',
          explain: {
            fa: 'یه دونه به `steps` اضافه می‌کنه.',
            en: 'Adds `1` to `steps`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-02-1',
          prompt: {
            fa: 'نتیجهٔ `9 / 2` روی دو متغیر `int` چیه؟',
            en: 'What is `9 / 2` for two `int` variables?',
          },
          options: [
            { fa: '`4`', en: '`4`' },
            { fa: '`4.5`', en: '`4.5`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'تقسیم صحیح توی Go اعشار رو حذف می‌کنه.',
            en: 'Integer division drops the remainder.',
          },
        },
        {
          id: 'q-05-02-2',
          prompt: {
            fa: 'کدوم خط توی Go درسته؟',
            en: 'Which line compiles in Go?',
          },
          options: [
            { fa: '`n++`', en: '`n++`' },
            { fa: '`++n`', en: '`++n`' },
            { fa: '`m := n++`', en: '`m := n++`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'فقط `n++` در خطِ مستقل درسته.',
            en: 'Only standalone postfix `n++` is valid.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: '`n++` توی `fmt.Println` خطا می‌ده. بیارش توی یه خط قبل از `fmt.Println`.',
          en: '`n++` is not allowed inside `fmt.Println`. Move it onto its own line first.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tn := 10
\tfmt.Println(n++)
}`,
        hint: {
          fa: 'اول توی یه خط بنویس `n++` و خط بعد `fmt.Println(n)`.',
          en: 'Write `n++` first, then `fmt.Println(n)`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tn := 10
\tn++
\tfmt.Println(n)
}`,
      },
      task: {
        prompt: {
          fa: 'برای `totalSec := 135` با `/` دقیقه‌های کامل (`min`) و با `%` ثانیه‌های باقی‌مونده (`sec`) رو حساب کن و توی یه `fmt.Println` چاپشون کن.',
          en: 'Given `totalSec := 135`, compute whole `min` (`totalSec / 60`) and remaining `sec` (`totalSec % 60`), then print both.',
        },
        starterCode: `package main

import "fmt"

func main() {
\ttotalSec := 135
\t// min و sec رو حساب و چاپ کن
}`,
        testCode: '',
        expectedStdout: '2 15',
        solutionCode: `package main

import "fmt"

func main() {
\ttotalSec := 135
\tmin := totalSec / 60
\tsec := totalSec % 60
\tfmt.Println(min, sec)
}`,
        hint: {
          fa: 'بنویس `min := totalSec / 60` و `sec := totalSec % 60` و بعد `fmt.Println(min, sec)`.',
          en: 'Compute `totalSec / 60` and `totalSec % 60`, then print them.',
        },
      },
    },
    {
      id: 'ch05-03',
      number: 21,
      chapterId: 'ch05',
      title: { fa: 'عملگرهای انتساب (Assignment)', en: 'Assignment Operators' },
      summary: {
        fa: 'مقدار دادن با `=` و عملگرهای ترکیبی مثل `+=`، `-=`، `*=` و `/=`.',
        en: 'Assign and update values cleanly using `=` and compound operators like `+=`, `-=`, `*=` and `/=`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'عملگرهای انتساب برای ریختن مقدار جدید یا تغییر دادن مقدار فعلی یه متغیر هستن.',
          en: 'Assignment operators store or update values inside variables.',
        },
        {
          fa: 'وقتی امتیاز کاربر قراره ۱۰ تا بره بالا، به جای `score = score + 10` می‌تونی خلاصه‌تر بنویسی `score += 10`.',
          en: 'When a player gains 10 points, writing `score += 10` is a shorter, clearer form of `score = score + 10`.',
        },
        {
          fa: 'علاوه بر `=` و `+=`، نسخهٔ ترکیبی برای همهٔ عملگرهای حسابی و بیتی هم وجود داره: `-=`، `*=`، `/=`، `%=` و همچنین `+=` روی متن (`s += "!"`) که آخر رشته اضافه می‌کنه.',
          en: 'Along with `=` and `+=`, Go supports `-=`, `*=`, `/=`, `%=`, and even `s += "!"` to append onto a string.',
        },
      ],
      syntaxTemplate: {
        code: `x := 10
x += 5   // معادل x = x + 5
x *= 2   // معادل x = x * 2`,
        notes: [
          {
            token: 'x += 5',
            explain: {
              fa: '`5` رو با `x` جمع می‌زنه و دوباره توی `x` ذخیره می‌کنه.',
              en: 'Adds `5` to `x` and stores the result in `x`.',
            },
          },
          {
            token: 'x *= 2',
            explain: {
              fa: 'مقدار `x` رو `2` برابر می‌کنه.',
              en: 'Multiplies `x` by `2`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-03-ex1',
          title: { fa: 'به‌روزرسانی امتیاز با `+=` و `-=`', en: 'Updating Numbers with += and -=' },
          description: {
            fa: 'تغییر مرحله‌به‌مرحلهٔ یه متغیر عددی.',
            en: 'Step-by-step updates using compound assignment.',
          },
          code: `package main

import "fmt"

func main() {
\tpoints := 100
\tpoints += 50
\tpoints -= 20
\tpoints *= 2
\tfmt.Println(points)
}`,
          expectedOutput: '260',
          outputVerified: false,
        },
        {
          id: 'ch05-03-ex2',
          title: { fa: 'اضافه کردن به ته رشته با `+=`', en: 'Appending Strings with +=' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `+=` روی `string` متن رو به انتهاش می‌چسبونه.',
            en: 'One new idea: `+=` also appends onto a `string`.',
          },
          code: `package main

import "fmt"

func main() {
\tword := "Go"
\tword += "!"
\tfmt.Println(word)
}`,
          expectedOutput: 'Go!',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'عملگرهای انتساب پرکاربرد', en: 'Assignment Operators' },
        headers: [
          { fa: 'عملگر', en: 'Operator' },
          { fa: 'معادل با', en: 'Same As' },
        ],
        rows: [
          [
            { fa: '`x = 5`', en: '`x = 5`' },
            { fa: '`x = 5`', en: '`x = 5`' },
          ],
          [
            { fa: '`x += 3`', en: '`x += 3`' },
            { fa: '`x = x + 3`', en: '`x = x + 3`' },
          ],
          [
            { fa: '`x -= 3`', en: '`x -= 3`' },
            { fa: '`x = x - 3`', en: '`x = x - 3`' },
          ],
          [
            { fa: '`x *= 3`', en: '`x *= 3`' },
            { fa: '`x = x * 3`', en: '`x = x * 3`' },
          ],
          [
            { fa: '`x /= 3` / `x %= 3`', en: '`x /= 3` / `x %= 3`' },
            { fa: '`x = x / 3` / `x = x % 3`', en: '`x = x / 3` / `x = x % 3`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن `=+` به جای `+=`', en: 'Typing =+ Instead of +=' },
          detail: {
            fa: 'توی Go نوشتن `score =+ 5` به معنی جمع زدن نیست! در واقع `score` رو برابرِ `+5` می‌ذاره. حتماً ترتیب علامت `+=` رو رعایت کن.',
            en: 'Writing `score =+ 5` sets `score` to `+5` instead of adding `5`. Always put the math sign first: `+=`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tpoints += 50',
          explain: {
            fa: '`100 + 50` می‌شه `150`.',
            en: 'Updates `points` from `100` to `150`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-03-1',
          prompt: {
            fa: 'اگه `x := 10` باشه، بعد از `x %= 4` مقدار `x` چنده؟',
            en: 'If `x := 10`, what is `x` after `x %= 4`?',
          },
          options: [
            { fa: '`2`', en: '`2`' },
            { fa: '`4`', en: '`4`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'باقی‌ماندهٔ تقسیم ۱۰ بر ۴ برابر `2` هست.',
            en: '`10 % 4` leaves remainder `2`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا اشتباهی به جای `+=` نوشته شده `=+` و عدد `15` چاپ نمی‌شه! اصلاحش کن.',
          en: '`=+` sets `score` to `+5` instead of adding `5`. Change it to `+=`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tscore := 10
\tscore =+ 5
\tfmt.Println(score)
}`,
        hint: {
          fa: '`=+` رو بکن `+=`.',
          en: 'Replace `=+` with `+=`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tscore := 10
\tscore += 5
\tfmt.Println(score)
}`,
      },
      task: {
        prompt: {
          fa: 'متغیر `bal` از `50` شروع می‌شه. اول با `+=` مقدار `30` بهش اضافه کن، بعد با `/=` تقسیم بر `2` کن و چاپش کن.',
          en: 'Start with `bal := 50`, add `30` with `+=`, divide by `2` with `/=`, and print `bal`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tbal := 50
\t// این‌جا bal رو آپدیت و چاپ کن
}`,
        testCode: '',
        expectedStdout: '40',
        solutionCode: `package main

import "fmt"

func main() {
\tbal := 50
\tbal += 30
\tbal /= 2
\tfmt.Println(bal)
}`,
        hint: {
          fa: 'بنویس `bal += 30`، خط بعد `bal /= 2` و بعد `fmt.Println(bal)`.',
          en: 'Use `bal += 30`, then `bal /= 2`, then `fmt.Println(bal)`.',
        },
      },
    },
    {
      id: 'ch05-04',
      number: 22,
      chapterId: 'ch05',
      title: { fa: 'عملگرهای مقایسه‌ای (Comparison)', en: 'Comparison Operators' },
      summary: {
        fa: 'مقایسهٔ دو مقدار با `==`، `!=`، `>`، `<`، `>=`، `<=` که نتیجهٔ `true` یا `false` می‌دن.',
        en: 'Compare two values using `==`, `!=`, `>`, `<`, `>=`, and `<=` to get `true` or `false`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'عملگرهای مقایسه‌ای دو مقدار رو با هم مقایسه می‌کنن و نتیجه رو به صورت یه `bool` (`true` یا `false`) برمی‌گردونن.',
          en: 'Comparison operators compare two values and return a `bool` (`true` or `false`).',
        },
        {
          fa: 'مثلاً چک کردن اینکه سن کاربر حداقل ۱۸ ساله (`age >= 18`)، یا کد واردشده با رمز ذخیره شده یکیه (`code == "1234"`).',
          en: 'Checking whether a user is at least 18 (`age >= 18`) or whether an entered PIN matches (`pin == 1234`) uses comparison operators.',
        },
        {
          fa: 'برای بررسی برابری توی Go از دو تا مساوی `==` استفاده می‌شه (چون یه مساوی `=` مال مقدار دادنه)، و برای نابرابری از `!=`.',
          en: 'Go checks equality with `==` (single `=` is assignment) and inequality with `!=`.',
        },
      ],
      syntaxTemplate: {
        code: `x := 5
y := 3
fmt.Println(x > y)
fmt.Println(x == 5)`,
        notes: [
          {
            token: 'x > y',
            explain: {
              fa: 'بررسی می‌کنه `x` از `y` بزرگ‌تره یا نه (`true`).',
              en: 'Checks if `x` is greater than `y` (`true`).',
            },
          },
          {
            token: 'x == 5',
            explain: {
              fa: 'بررسی برابری دو مقدار (`true`).',
              en: 'Checks whether both sides are equal (`true`).',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-04-ex1',
          title: { fa: 'مقایسهٔ عددها', en: 'Comparing Numbers' },
          description: {
            fa: 'مقایسهٔ دو عدد با عملگرهای بزرگ‌تر، برابر و نابرابر.',
            en: 'Compare two numbers with `>`, `==`, and `!=`.',
          },
          code: `package main

import "fmt"

func main() {
\tx := 5
\ty := 3
\tfmt.Println(x > y, x == y, x != y)
}`,
          expectedOutput: 'true false true',
          outputVerified: false,
        },
        {
          id: 'ch05-04-ex2',
          title: { fa: 'مقایسهٔ رشته‌ها', en: 'Comparing Strings' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: با `==` و `<` می‌تونی متن‌ها رو هم به ترتیب حروف الفبا مقایسه کنی.',
            en: 'One new idea: strings compare for equality (`==`) and alphabetical order (`<`).',
          },
          code: `package main

import "fmt"

func main() {
\tfmt.Println("go" == "go", "apple" < "banana")
}`,
          expectedOutput: 'true true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'جدول عملگرهای مقایسه‌ای', en: 'Comparison Operators' },
        headers: [
          { fa: 'عملگر', en: 'Operator' },
          { fa: 'معنی', en: 'Meaning' },
        ],
        rows: [
          [
            { fa: '`==`', en: '`==`' },
            { fa: 'برابر با', en: 'Equal to' },
          ],
          [
            { fa: '`!=`', en: '`!=`' },
            { fa: 'نابرابر با', en: 'Not equal' },
          ],
          [
            { fa: '`>` / `<`', en: '`>` / `<`' },
            { fa: 'بزرگ‌تر / کوچیک‌تر', en: 'Greater than / Less than' },
          ],
          [
            { fa: '`>=` / `<=`', en: '`>=` / `<=`' },
            { fa: 'بزرگ‌تر یا مساوی / کوچیک‌تر یا مساوی', en: 'Greater or equal / Less or equal' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'اشتباه گرفتن `=` و `==`', en: 'Confusing = and ==' },
          detail: {
            fa: 'یه مساوی (`=`) مقدار رو عوض می‌کنه؛ برای مقایسه حتماً باید دو تا مساوی (`==`) بنویسی.',
            en: 'Single `=` assigns a value; comparison always uses double `==`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tfmt.Println(x > y, x == y, x != y)',
          explain: {
            fa: 'هر مقایسه مستقیم تبدیل به `true` یا `false` می‌شه.',
            en: 'Each comparison evaluates to `true` or `false`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-04-1',
          prompt: {
            fa: 'خروجی `10 >= 10` چیه؟',
            en: 'What does `10 >= 10` return?',
          },
          options: [
            { fa: '`true`', en: '`true`' },
            { fa: '`false`', en: '`false`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`>=` یعنی بزرگ‌تر یا مساوی؛ چون برابرن نتیجه `true` می‌شه.',
            en: '`>=` means greater than OR equal to.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا برای مقایسه به جای `==` یه دونه `=` نوشته شده و ارور می‌ده. درستش کن.',
          en: '`=` is assignment, not comparison. Change `=` to `==`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tage := 20
\tfmt.Println(age = 20)
}`,
        hint: {
          fa: '`age = 20` توی `fmt.Println` رو بکن `age == 20`.',
          en: 'Replace `=` with `==`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tage := 20
\tfmt.Println(age == 20)
}`,
      },
      task: {
        prompt: {
          fa: 'برای `score := 18` بررسی کن آیا `score >= 10` و آیا `score != 20` هست، و هر دو نتیجه رو با یه `fmt.Println` چاپ کن.',
          en: 'For `score := 18`, print `score >= 10` and `score != 20` on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tscore := 18
\t// مقایسه رو چاپ کن
}`,
        testCode: '',
        expectedStdout: 'true true',
        solutionCode: `package main

import "fmt"

func main() {
\tscore := 18
\tfmt.Println(score >= 10, score != 20)
}`,
        hint: {
          fa: 'بنویس `fmt.Println(score >= 10, score != 20)`.',
          en: 'Call `fmt.Println(score >= 10, score != 20)`.',
        },
      },
    },
    {
      id: 'ch05-05',
      number: 23,
      chapterId: 'ch05',
      title: { fa: 'عملگرهای منطقی (Logical)', en: 'Logical Operators' },
      summary: {
        fa: 'ترکیب چند شرط بولی با `&&` (و)، `||` (یا) و برعکس کردن با `!` (نقیض).',
        en: 'Combine boolean conditions with `&&` (and), `||` (or), and `!` (not).',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'عملگرهای منطقی دو یا چند مقدار `bool` رو با هم ترکیب می‌کنن تا یه تصمیم ترکیبی بسازن.',
          en: 'Logical operators combine boolean (`true`/`false`) conditions to make a combined decision.',
        },
        {
          fa: 'مثلاً کاربر وقتی می‌تونه تخفیف بگیره که هم عضو باشه **و** (`&&`) سبد خریدش پر باشه؛ یا وقتی خطا رد می‌شه که ادمین باشه **یا** (`||`) صاحب فایل باشه.',
          en: 'For example, a user can enter if they have a ticket AND (`&&`) an ID, or if they are a VIP OR (`||`) an admin.',
        },
        {
          fa: 'توی Go سه تا عملگر منطقی داریم: `&&` (هر دو باید درست باشن)، `||` (حداقل یکی درست باشه کافیه) و `!` (برعکس می‌کنه). یادت باشه هر دو طرف `&&` و `||` حتماً باید `bool` باشن، نه عدد.',
          en: 'Go has three logical operators: `&&` (both true), `||` (at least one true), and `!` (flips true/false). Both sides must always be booleans—never numbers.',
        },
      ],
      syntaxTemplate: {
        code: `x := 5
fmt.Println(x > 3 && x < 10)
fmt.Println(x < 3 || x == 5)
fmt.Println(!(x == 5))`,
        notes: [
          {
            token: '&&',
            explain: {
              fa: 'منطقی AND: فقط وقتی `true` می‌شه که هر دو شرط درست باشن.',
              en: 'Logical AND: `true` only if both conditions are `true`.',
            },
          },
          {
            token: '||',
            explain: {
              fa: 'منطقی OR: اگه حداقل یکی از شرط‌ها `true` باشه، نتیجه `true` می‌شه.',
              en: 'Logical OR: `true` if either condition is `true`.',
            },
          },
          {
            token: '!',
            explain: {
              fa: 'منطقی NOT: `true` رو می‌کنه `false` و `false` رو می‌کنه `true`.',
              en: 'Logical NOT: reverses `true` to `false` and `false` to `true`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-05-ex1',
          title: { fa: 'ترکیب دو مقایسه با `&&` و `||`', en: 'Combining Checks with && and ||' },
          description: {
            fa: 'بررسی اینکه `x` بین بازه قرار داره یا برابر یکی از عددهاست.',
            en: 'Check range with `&&` and fallback condition with `||`.',
          },
          code: `package main

import "fmt"

func main() {
\tx := 5
\tfmt.Println(x > 3 && x < 10)
\tfmt.Println(x < 3 || x < 10)
}`,
          expectedOutput: 'true\ntrue',
          outputVerified: false,
        },
        {
          id: 'ch05-05-ex2',
          title: { fa: 'برعکس کردن با `!`', en: 'Flipping a Boolean with !' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: علامت `!` قبل از یه مقدار بولی، نتیجه رو برعکس می‌کنه.',
            en: 'One new idea: prefix `!` negates a boolean value.',
          },
          code: `package main

import "fmt"

func main() {
\tisAdmin := false
\tisOwner := true
\tlocked := false
\tcanEdit := (isAdmin || isOwner) && !locked
\tfmt.Println("canEdit:", canEdit)
}`,
          expectedOutput: 'canEdit: true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'جدول عملگرهای منطقی', en: 'Logical Operators' },
        headers: [
          { fa: 'عملگر', en: 'Operator' },
          { fa: 'نتیجه', en: 'Returns true when' },
        ],
        rows: [
          [
            { fa: '`a && b`', en: '`a && b`' },
            { fa: 'هر دو درست باشن', en: 'Both `a` and `b` are `true`' },
          ],
          [
            { fa: '`a || b`', en: '`a || b`' },
            { fa: 'حداقل یکیشون درست باشه', en: 'At least one is `true`' },
          ],
          [
            { fa: '`!a`', en: '`!a`' },
            { fa: '`a` غلط باشه', en: '`a` is `false`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن `code == 200 || 201` به جای تکرار مقایسه', en: 'Writing code == 200 || 201' },
          detail: {
            fa: 'نمی‌تونی بنویسی `code == 200 || 201`؛ هر طرفِ `||` باید یه شرط کاملِ بولی باشه: `code == 200 || code == 201`.',
            en: 'Each side of `||` must be a full boolean expression: write `code == 200 || code == 201`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\tcanEdit := (isAdmin || isOwner) && !locked',
          explain: {
            fa: '`isOwner` درسته پس پرانتز `true` می‌شه؛ `!locked` هم چون `locked` غلطه، `true` می‌شه؛ پس کلش `true` هست.',
            en: '`isOwner` makes the left side `true`, and `!locked` is `true`, so `canEdit` is `true`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-05-1',
          prompt: {
            fa: 'اگه `a := true` و `b := false` باشه، حاصل `a && b` چیه؟',
            en: 'If `a := true` and `b := false`, what is `a && b`?',
          },
          options: [
            { fa: '`false`', en: '`false`' },
            { fa: '`true`', en: '`true`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عملگر `&&` فقط وقتی `true` می‌ده که هر دو طرف `true` باشن.',
            en: '`&&` requires both operands to be `true`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'سمت راست `||` فقط عدد `201` نوشته شده و شرط بولی کامل نیست. به `code == 201` اصلاحش کن.',
          en: '`201` alone is not a boolean condition. Repeat `code ==` on the right side of `||`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tcode := 200
\tok := code == 200 || 201
\tfmt.Println(ok)
}`,
        hint: {
          fa: 'عبارت `201` رو بکن `code == 201`.',
          en: 'Change `201` to `code == 201`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tcode := 200
\tok := code == 200 || code == 201
\tfmt.Println(ok)
}`,
      },
      task: {
        prompt: {
          fa: 'با `n := 7` و `paused := false` بررسی کن آیا `n` بین `1` و `10` (هر دو شامل) هست و `paused` غلطه؛ حاصل `bool` رو چاپ کن.',
          en: 'Using `n := 7` and `paused := false`, print `true` if `n` is from `1` to `10` AND `!paused`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tn := 7
\tpaused := false
\t// شرط رو این‌جا بساز و چاپ کن
}`,
        testCode: '',
        expectedStdout: 'true',
        solutionCode: `package main

import "fmt"

func main() {
\tn := 7
\tpaused := false
\tfmt.Println(n >= 1 && n <= 10 && !paused)
}`,
        hint: {
          fa: 'بنویس `fmt.Println(n >= 1 && n <= 10 && !paused)`.',
          en: 'Print `n >= 1 && n <= 10 && !paused`.',
        },
      },
    },
    {
      id: 'ch05-06',
      number: 24,
      chapterId: 'ch05',
      title: { fa: 'عملگرهای بیتی (Bitwise)', en: 'Bitwise Operators' },
      summary: {
        fa: 'کار مستقیم روی بیت‌های عدد با `&`، `|`، `^`، `<<`، `>>` و `&^` (روشن و خاموش کردن پرچم‌ها).',
        en: 'Manipulate binary bits with `&`, `|`, `^`, `<<`, `>>`, and Go’s `&^` bit-clear operator.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'عملگرهای بیتی عددهای صحیح رو در سطح بیت‌های `0` و `1` (باینری) مقایسه یا جابه‌جا می‌کنن.',
          en: 'Bitwise operators work directly on the binary `0` and `1` bits of integers.',
        },
        {
          fa: 'مثلاً می‌تونی چند تا دسترسی مثل «خواندن»، «نوشتن» و «اجرا» رو فقط توی یه دونه عدد نگه داری و با تک‌تک بیت‌ها روشن یا خاموششون کنی.',
          en: 'Permissions like Read, Write, and Execute can all pack neatly into individual bits of a single integer.',
        },
        {
          fa: 'عملگرهای اصلی بیتی اینان: `&` (AND)، `|` (OR)، `^` (XOR)، `<<` (شیفت به چپ)، `>>` (شیفت به راست) و عملگر مخصوص Go یعنی `&^` (پاک کردن بیت). شیفت به چپ `1 << n` برابر توان 2ⁿ می‌شه.',
          en: 'Go provides `&` (AND), `|` (OR), `^` (XOR), `<<` (left shift), `>>` (right shift), plus `&^` (bit clear). Shifting `1 << n` computes 2ⁿ.',
        },
      ],
      syntaxTemplate: {
        code: `a := 6 & 3    // 0110 & 0011 = 0010 (2)
b := 4 | 1    // 0100 | 0001 = 0101 (5)
c := 1 << 3   // 1000 (8)`,
        notes: [
          {
            token: '&',
            explain: {
              fa: 'بیتی AND: فقط وقتی بیت `1` می‌شه که هر دو طرف `1` باشن.',
              en: 'Bitwise AND: bit becomes `1` only when both bits are `1`.',
            },
          },
          {
            token: '|',
            explain: {
              fa: 'بیتی OR: اگه حداقل یکی `1` باشه، بیت `1` می‌شه.',
              en: 'Bitwise OR: bit becomes `1` if either bit is `1`.',
            },
          },
          {
            token: '<< / >>',
            explain: {
              fa: 'بیت‌ها رو به چپ یا راست هل می‌ده.',
              en: 'Shifts bits left or right.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch05-06-ex1',
          title: { fa: 'چاپ بیتی `&`، `|` و `^`', en: 'Bitwise &, | and ^' },
          description: {
            fa: 'دیدن نتیجهٔ عملیات بیتی روی عدد `6` (`110`) و `3` (`011`).',
            en: 'Apply bitwise `&`, `|`, and `^` to `6` and `3`.',
          },
          code: `package main

import "fmt"

func main() {
\tfmt.Println(6 & 3, 6 | 3, 6 ^ 3)
}`,
          expectedOutput: '2 7 5',
          outputVerified: false,
        },
        {
          id: 'ch05-06-ex2',
          title: { fa: 'فلگ دسترسی با `<<` و `&^`', en: 'Permission Flags with << and &^' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: ترکیب دو دسترسی با `|` و حذف یکیشون با `&^=`.',
            en: 'One new idea: combine bit flags with `|` and clear one using `&^=`.',
          },
          code: `package main

import "fmt"

func main() {
\tconst (
\t\tRead  = 1 << 0
\t\tWrite = 1 << 1
\t)
\tperm := Read | Write
\tfmt.Printf("%02b ", perm)
\tperm &^= Write
\tfmt.Printf("%02b\\n", perm)
}`,
          expectedOutput: '11 01',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'جدول عملگرهای بیتی', en: 'Bitwise Operators' },
        headers: [
          { fa: 'عملگر', en: 'Operator' },
          { fa: 'کاربرد', en: 'Meaning' },
        ],
        rows: [
          [
            { fa: '`&`', en: '`&`' },
            { fa: 'AND بیتی', en: 'Bitwise AND' },
          ],
          [
            { fa: '`|`', en: '`|`' },
            { fa: 'OR بیتی', en: 'Bitwise OR' },
          ],
          [
            { fa: '`^`', en: '`^`' },
            { fa: 'XOR بیتی', en: 'Bitwise XOR' },
          ],
          [
            { fa: '`&^`', en: '`&^`' },
            { fa: 'خاموش کردن بیت (`AND NOT`)', en: 'Bit clear (`AND NOT`)' },
          ],
          [
            { fa: '`<<` / `>>`', en: '`<<` / `>>`' },
            { fa: 'شیفت به چپ / راست', en: 'Left / Right shift' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'اشتباه گرفتن `&` با `&&` و `~` به جای `^`', en: 'Confusing & with &&, or Using ~' },
          detail: {
            fa: 'تکِ `&` روی بیت‌های عدد کار می‌کنه، نه روی شرط‌های `bool`! همچنین Go علامت `~` نداره و به جاش از `^x` استفاده می‌کنه.',
            en: 'Single `&` is bitwise, while `&&` is logical AND. And Go uses `^x` instead of `~x` for bitwise NOT.',
          },
        },
      ],
      walkthrough: [
        {
          line: 10,
          code: '\tperm := Read | Write',
          explain: {
            fa: 'بیت `01` و بیت `10` رو با هم ترکیب می‌کنه و `11` (`3`) می‌سازه.',
            en: 'Combines bit `01` and `10` into `11` (`3`).',
          },
        },
      ],
      quiz: [
        {
          id: 'q-05-06-1',
          prompt: {
            fa: 'نتیجهٔ `1 << 4` چنده؟',
            en: 'What is `1 << 4`?',
          },
          options: [
            { fa: '`16`', en: '`16`' },
            { fa: '`4`', en: '`4`' },
            { fa: '`8`', en: '`8`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'چهار تا شیفت به چپ برابر 2⁴ یعنی `16` می‌شه.',
            en: 'Shifting 1 left by 4 bits equals 2⁴ = `16`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'عملگر `~` توی Go وجود نداره. برای معکوس کردن بیت‌های `x` باید به جاش `^` بذاری.',
          en: 'Go has no `~` operator. Replace `~` with unary `^`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar x uint8 = 15
\tfmt.Printf("%08b\\n", ~x)
}`,
        hint: {
          fa: '`~x` رو بکن `^x`.',
          en: 'Change `~x` to `^x`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar x uint8 = 15
\tfmt.Printf("%08b\\n", ^x)
}`,
      },
      task: {
        prompt: {
          fa: 'با عملگر شیفت چپ، `a := 1 << 3` و `b := a >> 1` رو بساز و هر دو رو با یه `fmt.Println` چاپ کن.',
          en: 'Compute `a := 1 << 3` and `b := a >> 1`, then print `a` and `b` on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// a و b رو حساب کن و چاپ کن
}`,
        testCode: '',
        expectedStdout: '8 4',
        solutionCode: `package main

import "fmt"

func main() {
\ta := 1 << 3
\tb := a >> 1
\tfmt.Println(a, b)
}`,
        hint: {
          fa: 'بنویس `a := 1 << 3`، `b := a >> 1` و `fmt.Println(a, b)`.',
          en: 'Write `a := 1 << 3`, `b := a >> 1`, and `fmt.Println(a, b)`.',
        },
      },
    },
  ],
};
