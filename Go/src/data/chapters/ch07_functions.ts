import type { Chapter } from '../../types';

export const CH07_FUNCTIONS: Chapter = {
  id: 'ch07',
  number: 7,
  title: { fa: 'توابع، استراکت‌ها و مپ‌ها', en: 'Functions, Structs & Maps' },
  subtitle: {
    fa: 'ساخت تابع، پارامترها، خروجی و چندخروجی، بازگشت (`Recursion`)، ساختارها (`Structs`) و جدول کلید-مقدار (`Maps`)',
    en: 'Functions, parameters, return values, recursion, `struct` types, and `map` collections',
  },
  lessons: [
    {
      id: 'ch07-01',
      number: 32,
      chapterId: 'ch07',
      title: { fa: 'توابع (Functions)', en: 'Functions' },
      summary: {
        fa: 'بسته‌بندی یه تیکه کد داخل `func` تا هر وقت خواستی با اسمش صداش بزنی.',
        en: 'Group reusable statements inside a named `func` and call it when needed.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'تابع (`function`) یه بلوک کد اسم‌داره که یه کار مشخص انجام می‌ده و هر وقت بخوای می‌تونی صداش بزنی.',
          en: 'A function is a block of statements wrapped under a name so you can run it whenever needed.',
        },
        {
          fa: 'به جای اینکه یه متن خوش‌آمدگویی یا فرمول رو پنج جای مختلف کپی کنی، یه بار توی یه تابع می‌نویسیدش و هر جا لازم شد فقط اسمش رو صدا می‌زنی.',
          en: 'Instead of repeating the same steps in five places, you write them once in a function and call it by name.',
        },
        {
          fa: 'برای ساخت تابع می‌نویسی `func myName() { ... }` و برای اجراش توی `main()` می‌نویسی `myName()`. کروشهٔ باز `{` مثل همیشه باید توی همون خطِ `func` باشه، و متغیرهایی که داخل یه تابع ساخته می‌شن فقط توی همون تابع دیده می‌شن.',
          en: 'Declare a function with `func name() { ... }` (keeping `{` on the same line) and execute it with `name()`. Variables created inside one function are private to that function.',
        },
      ],
      syntaxTemplate: {
        code: `func sayHi() {
	fmt.Println("Hi!")
}

func main() {
	sayHi()
}`,
        notes: [
          {
            token: 'func sayHi()',
            explain: {
              fa: 'کلیدواژهٔ `func` + اسم تابع + پرانتزهای `()`.',
              en: '`func` keyword + function name + parentheses `()`.',
            },
          },
          {
            token: 'sayHi()',
            explain: {
              fa: 'فراخوانی تابع؛ کدهای داخل `sayHi` همین لحظه اجرا می‌شن.',
              en: 'Calls the function so the statements inside execute.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-01-ex1',
          title: { fa: 'ساخت و صدای زدن یه تابع', en: 'Create and Call a Function' },
          description: {
            fa: 'ساده‌ترین تابع که فقط یه پیام چاپ می‌کنه.',
            en: 'Declare a helper function and call it from `main`.',
          },
          code: `package main

import "fmt"

func greet() {
\tfmt.Println("Hello from a function!")
}

func main() {
\tgreet()
}`,
          expectedOutput: 'Hello from a function!',
          outputVerified: false,
        },
        {
          id: 'ch07-01-ex2',
          title: { fa: 'چند بار صدا زدن یک تابع', en: 'Calling a Function Multiple Times' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: یه تابع رو می‌تونی چند بار پشت‌سرهم صدا بزنی.',
            en: 'One new idea: reuse the same function as many times as you like.',
          },
          code: `package main

import "fmt"

func line() {
\tfmt.Println("---")
}

func main() {
\tline()
\tfmt.Println("Title")
\tline()
}`,
          expectedOutput: '---\nTitle\n---',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'اجزای یک تابع ساده', en: 'Basic Function Anatomy' },
        headers: [
          { fa: 'بخش', en: 'Part' },
          { fa: 'توضیح', en: 'Role' },
        ],
        rows: [
          [
            { fa: '`func`', en: '`func`' },
            { fa: 'شروع تعریف تابع', en: 'Starts a function declaration' },
          ],
          [
            { fa: '`greet()`', en: '`greet()`' },
            { fa: 'اسم تابع و پرانتزهای ورودی', en: 'Function name and parentheses' },
          ],
          [
            { fa: '`{ ... }`', en: '`{ ... }`' },
            { fa: 'کدی که موقع صدا زدن اجرا می‌شه', en: 'Body executed on each call' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'استفاده از متغیرِ یک تابعِ دیگه', en: 'Using Variables Across Separate Functions' },
          detail: {
            fa: 'متغیری که داخل `main()` ساختی توی یه تابعِ دیگه دیده نمی‌شه؛ توی درس بعدی می‌بینی چطور مقدارها رو به عنوان پارامتر به تابع بفرستی.',
            en: 'Variables declared in `main()` are not visible inside other functions—you’ll pass data as parameters in the next lesson.',
          },
        },
      ],
      walkthrough: [
        {
          line: 10,
          code: '\tgreet()',
          explain: {
            fa: 'برنامه وارد `greet` می‌شه، `"Hello from a function!"` رو چاپ می‌کنه و برمی‌گرده.',
            en: 'Jumps into `greet`, prints the message, and returns.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-01-1',
          prompt: {
            fa: 'یه تابع چطور اجرا می‌شه؟',
            en: 'How do you run a function you created?',
          },
          options: [
            { fa: 'نوشتن اسمش با پرانتز مثل `sayHi()`', en: 'Write its name with parentheses: `sayHi()`' },
            { fa: 'خودکار توی هر خط اجرا می‌شه', en: 'It runs automatically on its own' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'تابع فقط تعریف می‌شه؛ تا با `()` صداش نزنی اجرا نمی‌شه.',
            en: 'A function only runs when you call it with `()`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی `showTwice` از متغیر `n` استفاده شده که داخل `main` تعریف شده و این‌جا شناخته نمی‌شه! یه `n := 5` داخل `showTwice` بذار (یا مقدار ثابت چاپ کن).',
          en: '`n` belongs to `main`, so `showTwice` cannot see it. Define `n := 5` inside `showTwice` (or take it as a parameter).',
        },
        brokenCode: `package main

import "fmt"

func showTwice() {
\tfmt.Println(n, n)
}

func main() {
\tn := 5
\tshowTwice()
}`,
        hint: {
          fa: 'متغیر `n` از `main` رو بردار و داخل `showTwice` بنویس `n := 5`.',
          en: 'Move `n := 5` inside `showTwice()`.',
        },
        fixedCode: `package main

import "fmt"

func showTwice() {
\tn := 5
\tfmt.Println(n, n)
}

func main() {
\tshowTwice()
}`,
      },
      task: {
        prompt: {
          fa: 'یه تابع به اسم `banner` بساز که `"GO!"` رو چاپ کنه، و توی `main()` دو بار صداش بزن.',
          en: 'Create `func banner()` that prints `"GO!"`, then call it twice from `main()`.',
        },
        starterCode: `package main

import "fmt"

// تابع banner رو این‌جا بساز

func main() {
\t// دو بار صداش بزن
}`,
        testCode: '',
        expectedStdout: 'GO!\nGO!',
        solutionCode: `package main

import "fmt"

func banner() {
\tfmt.Println("GO!")
}

func main() {
\tbanner()
\tbanner()
}`,
        hint: {
          fa: 'بنوس `func banner() { fmt.Println("GO!") }` و توی `main()` دو بار `banner()` بنویس.',
          en: 'Define `func banner()` and invoke `banner()` twice inside `main()`.',
        },
      },
    },
    {
      id: 'ch07-02',
      number: 33,
      chapterId: 'ch07',
      title: { fa: 'پارامترهای تابع (Parameters)', en: 'Function Parameters' },
      summary: {
        fa: 'فرستادن اطلاعات ورودی به تابع (`name string`)، چند پارامتر و نوشتن کوتاهِ پارامترهای هم‌نوع (`a, b int`).',
        en: 'Pass data into functions using parameters (`name string`), multiple parameters, and shared types (`a, b int`).',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'پارامترها (`parameters`) مثل متغیرهای ورودی داخل پرانتزِ تابع هستن تا بتونی هر بار اطلاعات متفاوتی به تابع بدی.',
          en: 'Parameters act as input variables inside a function so you can pass different values each time you call it.',
        },
        {
          fa: 'مثلاً به جای تابع ثابتی که فقط به «علی» سلام کنه، یه تابع `greet(name string)` می‌سازی تا هر اسمی بهش دادی همون رو چاپ کنه.',
          en: 'Instead of hardcoding `"Ali"`, `greet(name string)` accepts any name you pass to it.',
        },
        {
          fa: 'توی Go اسم پارامتر اول میاد و نوعش بعدش (`name string, age int`). اگه چند پارامترِ کنار هم هم‌نوع باشن، می‌تونی نوع رو فقط یه بار آخرش بنویسی: `a, b int`.',
          en: 'In Go, write the name first and type second (`name string, age int`). When adjacent parameters share a type, you can group them as `a, b int`.',
        },
      ],
      syntaxTemplate: {
        code: `func greet(name string, age int) {
	fmt.Println(name, age)
}
func showSum(a, b int) {
	fmt.Println(a + b)
}`,
        notes: [
          {
            token: 'name string, age int',
            explain: {
              fa: 'دو تا پارامتر با نوع‌های جداگانه (`string` و `int`).',
              en: 'Two parameters with separate types.',
            },
          },
          {
            token: 'a, b int',
            explain: {
              fa: 'شکل کوتاه: هم `a` و هم `b` از نوع `int` هستن.',
              en: 'Shorthand: both `a` and `b` have type `int`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-02-ex1',
          title: { fa: 'یه پارامتر ورودی', en: 'Single Parameter' },
          description: {
            fa: 'فرستادن اسم‌های مختلف به تابع `hello`.',
            en: 'Pass different names to `hello`.',
          },
          code: `package main

import "fmt"

func hello(name string) {
\tfmt.Println("Hello", name)
}

func main() {
\thello("Sara")
\thello("Reza")
}`,
          expectedOutput: 'Hello Sara\nHello Reza',
          outputVerified: false,
        },
        {
          id: 'ch07-02-ex2',
          title: { fa: 'چند پارامتر و نوع مشترک', en: 'Multiple & Grouped Parameters' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: فرستادن هم‌زمان اسم و سن، و جمع زدن دو عدد با `a, b int`.',
            en: 'One new idea: pass multiple values and group shared types with `a, b int`.',
          },
          code: `package main

import "fmt"

func card(name string, level int) {
\tfmt.Println(name, "->", level)
}

func printSum(a, b int) {
\tfmt.Println(a + b)
}

func main() {
\tcard("Nima", 3)
\tprintSum(4, 9)
}`,
          expectedOutput: 'Nima -> 3\n13',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'تعریف پارامتر در Go', en: 'Parameter Syntax' },
        headers: [
          { fa: 'الگو', en: 'Pattern' },
          { fa: 'معنی', en: 'Meaning' },
        ],
        rows: [
          [
            { fa: '`func f(x int)`', en: '`func f(x int)`' },
            { fa: 'یک پارامتر `int`', en: 'One `int` parameter' },
          ],
          [
            { fa: '`func f(a string, b int)`', en: '`func f(a string, b int)`' },
            { fa: 'دو پارامتر با نوع‌های متفاوت', en: 'Two parameters of different types' },
          ],
          [
            { fa: '`func f(a, b int)`', en: '`func f(a, b int)`' },
            { fa: 'هر دو پارامتر از نوع `int`', en: 'Both parameters are `int`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'جا انداختن نوعِ آخرین پارامتر', en: 'Leaving Off the Parameter Type' },
          detail: {
            fa: 'اگه بنویسی `func add(a int, b)` بدون نوع بعد از `b`، Go ارور می‌ده! نوع باید آخر گروه بیاد، مثل `func add(a int, b int)` یا `func add(a, b int)`.',
            en: '`func add(a int, b)` fails—every parameter group needs its type at the end (`a, b int`).',
          },
        },
      ],
      walkthrough: [
        {
          line: 14,
          code: '\tcard("Nima", 3)',
          explain: {
            fa: 'ترتیب مهمه: `"Nima"` میره توی `name` و `3` میره توی `level`.',
            en: 'Order matches the signature: `"Nima"` becomes `name`, `3` becomes `level`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-02-1',
          prompt: {
            fa: 'توی `func f(x, y float64)` نوع `x` چیه؟',
            en: 'In `func f(x, y float64)`, what type is `x`?',
          },
          options: [
            { fa: '`float64`', en: '`float64`' },
            { fa: 'خطا می‌ده چون نوع نداره', en: 'Compile error—missing type' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'وقتی `x, y float64` می‌نویسی هر دو نوع `float64` می‌گیرن.',
            en: 'Both `x` and `y` share the trailing `float64` type.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'نوع پارامتر `b` نوشته نشده و Go ارور می‌ده. یا به هر دو `int` بده یا با `a, b int` خلاصه‌ش کن.',
          en: 'Parameter `b` is missing its type. Give both `int` (or write `a, b int`).',
        },
        brokenCode: `package main

import "fmt"

func addPrint(a int, b) {
\tfmt.Println(a + b)
}

func main() {
\taddPrint(2, 3)
}`,
        hint: {
          fa: 'بنویس `func addPrint(a, b int)`.',
          en: 'Write `func addPrint(a, b int)`.',
        },
        fixedCode: `package main

import "fmt"

func addPrint(a, b int) {
\tfmt.Println(a + b)
}

func main() {
\taddPrint(2, 3)
}`,
      },
      task: {
        prompt: {
          fa: 'یه تابع به اسم `tagPrint(label string, count int)` بساز که `label` و `count` رو با یه `fmt.Println` چاپ کنه، و توی `main()` با `"go"` و `3` صداش بزن.',
          en: 'Define `func tagPrint(label string, count int)` printing both values with `fmt.Println`, then call `tagPrint("go", 3)`.',
        },
        starterCode: `package main

import "fmt"

// تابع tagPrint رو بنویس

func main() {
\ttagPrint("go", 3)
}`,
        testCode: '',
        expectedStdout: 'go 3',
        solutionCode: `package main

import "fmt"

func tagPrint(label string, count int) {
\tfmt.Println(label, count)
}

func main() {
\ttagPrint("go", 3)
}`,
        hint: {
          fa: 'بنویس `func tagPrint(label string, count int) { fmt.Println(label, count) }`.',
          en: 'Write `func tagPrint(label string, count int) { fmt.Println(label, count) }`.',
        },
      },
    },
    {
      id: 'ch07-03',
      number: 34,
      chapterId: 'ch07',
      title: { fa: 'مقادیر بازگشتی (Return Values)', en: 'Return Values' },
      summary: {
        fa: 'برگرداندن نتیجه از تابع با `return`، خروجی‌های اسم‌دار و برگرداندن چند مقدار هم‌زمان.',
        en: 'Return results from functions with `return`, named return values, and multiple return values.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'توابع می‌تونن به جای اینکه فقط چیزی چاپ کنن، یه مقدار حساب کنن و با `return` برش گردونن.',
          en: 'Functions can compute a result and hand it back to the caller using `return`.',
        },
        {
          fa: 'مثلاً یه تابع محاسبهٔ قیمت کل یا مساحت، فقط عدد نتیجه رو برمی‌گردونه تا کد اصلی تصمیم بگیره چاپش کنه یا توی محاسبهٔ بعدی بذارتش.',
          en: 'A helper that calculates a total or tax returns the number so the caller can decide how to use it.',
        },
        {
          fa: 'نوع خروجی بعد از پرانتز پارامترها نوشته می‌شه (`func add(a, b int) int`). توی Go حتی می‌تونی دو یا چند مقدار هم‌زمان برگردونی (`(int, int)`)، یا توی خروجی اسم بذاری (`(res int)`). اگه یکی از خروجی‌ها رو نخواستی، توی فراخوانی جاش `_` بذار.',
          en: 'Put the return type after the parameter list (`func add(a, b int) int`). Go also lets a function return multiple values (`(int, int)`) or name return values—use `_` to discard any unwanted return value.',
        },
      ],
      syntaxTemplate: {
        code: `func add(a, b int) int {
	return a + b
}
func swap(a, b int) (int, int) {
	return b, a
}`,
        notes: [
          {
            token: ') int {',
            explain: {
              fa: 'این تابع یه عدد `int` برمی‌گردونه.',
              en: 'Returns a single `int` value.',
            },
          },
          {
            token: ') (int, int) {',
            explain: {
              fa: 'وقتی بیشتر از یه خروجی داری، نوع‌ها رو داخل پرانتز می‌ذاری.',
              en: 'Multiple return types are wrapped in parentheses.',
            },
          },
          {
            token: '_, y := pair()',
            explain: {
              fa: 'مقدار اول رو نادیده می‌گیره و دومی رو می‌ریزه توی `y`.',
              en: 'Ignores the first return value and keeps the second.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-03-ex1',
          title: { fa: 'برگرداندن یک مقدار', en: 'Single Return Value' },
          description: {
            fa: 'تابعی که جمع دو عدد رو حساب می‌کنه و برمی‌گردونه.',
            en: 'Return the sum of two integers.',
          },
          code: `package main

import "fmt"

func add(x, y int) int {
\treturn x + y
}

func main() {
\ttotal := add(3, 4)
\tfmt.Println(total)
}`,
          expectedOutput: '7',
          outputVerified: false,
        },
        {
          id: 'ch07-03-ex2',
          title: { fa: 'خروجی اسم‌دار و چند خروجی', en: 'Named & Multiple Return Values' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: برگرداندن هم‌زمان دو مقدار و نادیده گرفتن اولی با `_`.',
            en: 'One new idea: return two values at once and discard one with `_`.',
          },
          code: `package main

import "fmt"

func pair(x int, label string) (doubled int, text string) {
\tdoubled = x * 2
\ttext = label + "!"
\treturn
}

func main() {
\tn, msg := pair(5, "hi")
\tfmt.Println(n, msg)
\t_, onlyMsg := pair(2, "ok")
\tfmt.Println(onlyMsg)
}`,
          expectedOutput: '10 hi!\nok!',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'الگوهای مقدار بازگشتی', en: 'Return Patterns' },
        headers: [
          { fa: 'امضای تابع', en: 'Signature' },
          { fa: 'نحوهٔ دریافت', en: 'Caller' },
        ],
        rows: [
          [
            { fa: '`func f(x int) int`', en: '`func f(x int) int`' },
            { fa: '`v := f(3)`', en: '`v := f(3)`' },
          ],
          [
            { fa: '`func f() (int, string)`', en: '`func f() (int, string)`' },
            { fa: '`a, b := f()`', en: '`a, b := f()`' },
          ],
          [
            { fa: '`func f() (int, string)`', en: '`func f() (int, string)`' },
            { fa: '`_, b := f()` (نادیده گرفتن اولی)', en: '`_, b := f()` (ignore first)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'گرفتن یک مقدار وقتی تابع دو تا برمی‌گردونه', en: 'Capturing Only 1 Value from a 2-Return Function' },
          detail: {
            fa: 'اگه تابعی دو مقدار `(int, string)` برمی‌گردونه، نمی‌تونی بنویسی `x := pair()`؛ حتماً باید هر دو جا رو پر کنی (مثلاً `x, _ := pair()`).',
            en: 'If a function returns two values, `x := pair()` fails to compile. Receive both values or discard one with `_`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 14,
          code: '\t_, onlyMsg := pair(2, "ok")',
          explain: {
            fa: 'با `_` خروجی اول دور ریخته می‌شه و فقط دومی داخل `onlyMsg` میره.',
            en: 'Discards the first return value with `_` and stores `"ok!"` in `onlyMsg`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-03-1',
          prompt: {
            fa: 'وقتی تابع `pair()` دو عدد برمی‌گردونه ولی فقط دومی رو لازم داری، چی می‌نویسی؟',
            en: 'If `pair()` returns two ints and you only want the second, what do you write?',
          },
          options: [
            { fa: '`_, b := pair()`', en: '`_, b := pair()`' },
            { fa: '`b := pair()`', en: '`b := pair()`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'تعداد متغیرهای سمت چپ باید با تعداد خروجی‌های تابع یکی باشه؛ اولی رو `_` بذار.',
            en: 'You must account for every return value; use `_` for the first.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'تابع `pair` دو مقدار برمی‌گردونه ولی سمت چپ فقط یک متغیر `sum` گذاشته شده. دوتاش کن.',
          en: '`pair` returns 2 values, but only 1 variable is assigned. Capture both values.',
        },
        brokenCode: `package main

import "fmt"

func pair() (int, int) { return 3, 4 }

func main() {
\tsum := pair()
\tfmt.Println(sum)
}`,
        hint: {
          fa: 'بنویس `a, b := pair()` و بعد `fmt.Println(a + b)`.',
          en: 'Write `a, b := pair()` and print `a + b`.',
        },
        fixedCode: `package main

import "fmt"

func pair() (int, int) { return 3, 4 }

func main() {
\ta, b := pair()
\tfmt.Println(a + b)
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `Double(n int) int` رو پیاده‌سازی کن تا `n * 2` رو برگردونه.',
          en: 'Implement `Double(n int) int` returning `n * 2`.',
        },
        starterCode: `package main

import "fmt"

func Double(n int) int {
\treturn 0
}

func main() {
\tfmt.Println(Double(6))
}`,
        testCode: `package main

import "testing"

func TestDouble(t *testing.T) {
\tif got := Double(6); got != 12 {
\t\tt.Errorf("Double(6) = %d, want 12", got)
\t}
\tif got := Double(-3); got != -6 {
\t\tt.Errorf("Double(-3) = %d, want -6", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func Double(n int) int {
\treturn n * 2
}

func main() {
\tfmt.Println(Double(6))
}`,
        hint: {
          fa: 'داخل `Double` بنویس `return n * 2`.',
          en: 'Write `return n * 2`.',
        },
      },
    },
    {
      id: 'ch07-04',
      number: 35,
      chapterId: 'ch07',
      title: { fa: 'توابع بازگشتی (Recursion)', en: 'Recursion' },
      summary: {
        fa: 'وقتی یه تابع خودش رو صدا می‌زنه، و شرط توقف (Base Case) برای جلوگیری از تکرار بی‌نهایت.',
        en: 'Write functions that call themselves with a clear base case to stop.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'بازگشت (`recursion`) یعنی یه تابع برای حل کردن یه مسئله، خودش رو با یه ورودیِ کوچیک‌تر صدا بزنه.',
          en: 'Recursion is when a function solves a problem by calling itself with a smaller input.',
        },
        {
          fa: 'مسئله‌هایی مثل شمردن معکوس یا حساب کردن فاکتوریل (`5! = 5 * 4 * 3 * 2 * 1`) خیلی طبیعی به مسئله‌های کوچیک‌تر از جنس خودشون می‌شکنن.',
          en: 'Counting down or computing a factorial (`5! = 5 * 4!`) splits naturally into smaller versions of the same task.',
        },
        {
          fa: 'هر تابع بازگشتی حتماً دو بخش داره: ۱) **شرط توقف (`base case`)** که وقتی رسید دیگه خودش رو صدا نزنه، و ۲) **گام بازگشتی** که هر بار به شرط توقف نزدیک‌تر بشه.',
          en: 'Every recursive function needs two parts: a **base case** that returns without recursing, and a **recursive step** that moves closer to that base case.',
        },
      ],
      syntaxTemplate: {
        code: `func countDown(n int) {
	if n <= 0 {
		return // شرط توقف
	}
	fmt.Println(n)
	countDown(n - 1)
}`,
        notes: [
          {
            token: 'if n <= 0 { return }',
            explain: {
              fa: 'شرط توقف: جلوی تکرارِ تا ابد رو می‌گیره.',
              en: 'Base case: stops recursion so it won’t run forever.',
            },
          },
          {
            token: 'countDown(n - 1)',
            explain: {
              fa: 'صدا زدنِ دوبارهٔ خودش با عدد یکی کوچیک‌تر.',
              en: 'Calls itself with a smaller input (`n - 1`).',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-04-ex1',
          title: { fa: 'شمارش معکوس با بازگشت', en: 'Countdown with Recursion' },
          description: {
            fa: 'ساده‌ترین تابع بازگشتی که از `3` می‌شماره تا `1`.',
            en: 'A simple recursive countdown from `3` to `1`.',
          },
          code: `package main

import "fmt"

func countDown(n int) {
\tif n <= 0 {
\t\treturn
\t}
\tfmt.Println(n)
\tcountDown(n - 1)
}

func main() {
\tcountDown(3)
}`,
          expectedOutput: '3\n2\n1',
          outputVerified: false,
        },
        {
          id: 'ch07-04-ex2',
          title: { fa: 'محاسبهٔ فاکتوریل با خروجی', en: 'Recursive Factorial' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: تابع بازگشتی که حاصل رو با `return` برمی‌گردونه.',
            en: 'One new idea: combine returned values from recursive calls.',
          },
          code: `package main

import "fmt"

func factorial(n int) int {
\tif n <= 1 {
\t\treturn 1
\t}
\treturn n * factorial(n-1)
}

func main() {
\tfmt.Println(factorial(4))
}`,
          expectedOutput: '24',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'دو جزء ضروری بازگشت', en: 'Parts of Recursion' },
        headers: [
          { fa: 'جزء', en: 'Part' },
          { fa: 'کارش', en: 'Purpose' },
        ],
        rows: [
          [
            { fa: 'شرط توقف (`Base Case`)', en: 'Base case' },
            { fa: 'جلوگیری از حلقهٔ بی‌نهایت', en: 'Stops calling itself and returns' },
          ],
          [
            { fa: 'گام بازگشت', en: 'Recursive step' },
            { fa: 'ورودی رو کوچیک‌تر می‌کنه به سمت توقف', en: 'Shrinks the input toward the base case' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'فراموش کردن شرط توقف', en: 'Missing the Base Case' },
          detail: {
            fa: 'اگه `if n <= 0` نذاری یا به جای `n - 1` بنویسی `n`، تابع تا وقتی حافظه پر بشه خودش رو صدا می‌زنه و برنامه می‌ترکه!',
            en: 'Without a working base case and smaller input, recursion overflows the call stack.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\treturn n * factorial(n-1)',
          explain: {
            fa: '`4 * factorial(3)` -> `4 * 3 * factorial(2)` -> `4 * 3 * 2 * 1 = 24`.',
            en: 'Unfolds as `4 * 3 * 2 * 1 = 24`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-04-1',
          prompt: {
            fa: 'اگه یه تابع بازگشتی شرط توقف نداشته باشه چی می‌شه؟',
            en: 'What happens if a recursive function lacks a base case?',
          },
          options: [
            { fa: 'بی‌وقفه خودش رو صدا می‌زنه و برنامه متوقف می‌شه (سرریز)', en: 'It calls itself endlessly until it crashes' },
            { fa: 'خودکار بعد از ۱۰ بار می‌ایسته', en: 'Go stops it after 10 steps automatically' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'حتماً باید شرط توقف بذاری تا تابع بالاخره برگرده.',
            en: 'Always include a base case to terminate recursion.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا موقع صدا زدن دوباره، `n` کوچیک نشده و `sumTo(n)` گیر می‌کنه توی تکرار بی‌نهایت! به `sumTo(n - 1)` اصلاحش کن.',
          en: '`sumTo(n)` keeps calling itself with the same `n` forever. Change it to `sumTo(n - 1)`.',
        },
        brokenCode: `package main

import "fmt"

func sumTo(n int) int {
\tif n <= 0 {
\t\treturn 0
\t}
\treturn n + sumTo(n)
}

func main() {
\tfmt.Println(sumTo(4))
}`,
        hint: {
          fa: 'توی خط `return` بنویس `sumTo(n - 1)`.',
          en: 'Replace `sumTo(n)` with `sumTo(n - 1)`.',
        },
        fixedCode: `package main

import "fmt"

func sumTo(n int) int {
\tif n <= 0 {
\t\treturn 0
\t}
\treturn n + sumTo(n-1)
}

func main() {
\tfmt.Println(sumTo(4))
}`,
      },
      task: {
        prompt: {
          fa: 'تابع بازگشتی `SumTo(n int) int` رو بنویس که جمع عددهای `1` تا `n` رو برگردونه (برای `n <= 0` برگردونه `0`).',
          en: 'Implement recursive `SumTo(n int) int` returning the sum `1 + 2 + ... + n` (returning `0` when `n <= 0`).',
        },
        starterCode: `package main

import "fmt"

func SumTo(n int) int {
\treturn 0
}

func main() {
\tfmt.Println(SumTo(5))
}`,
        testCode: `package main

import "testing"

func TestSumTo(t *testing.T) {
\tif got := SumTo(5); got != 15 {
\t\tt.Errorf("SumTo(5) = %d, want 15", got)
\t}
\tif got := SumTo(0); got != 0 {
\t\tt.Errorf("SumTo(0) = %d, want 0", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func SumTo(n int) int {
\tif n <= 0 {
\t\treturn 0
\t}
\treturn n + SumTo(n-1)
}

func main() {
\tfmt.Println(SumTo(5))
}`,
        hint: {
          fa: 'شرط `if n <= 0 { return 0 }` و بعد `return n + SumTo(n-1)`.',
          en: 'Guard `n <= 0` and return `n + SumTo(n-1)`.',
        },
      },
    },
    {
      id: 'ch07-05',
      number: 36,
      chapterId: 'ch07',
      title: { fa: 'ساختارها (`Structs`)', en: 'Structs' },
      summary: {
        fa: 'جمع کردن چند فیلدِ با نوع‌های مختلف داخل یه ساختارِ واحد با `type ... struct`.',
        en: 'Group related fields of different types into one custom `struct` type.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'ساختار (`struct`) بهت اجازه می‌ده چند تا مقدار مرتبط رو (حتی با نوع‌های مختلف) زیر یه اسمِ واحد جمع کنی.',
          en: 'A `struct` groups a collection of named fields of different types into a single value.',
        },
        {
          fa: 'برخلاف آرایه که همهٔ خونه‌هاش باید هم‌نوع باشن، یه کاربر یا یه کتاب هم اسم (`string`) داره، هم سن یا تعداد صفحه (`int`) و هم وضعیت فعال بودن (`bool`). `struct` همهٔ اینا رو توی یه بسته نگه می‌داره.',
          en: 'While a slice holds elements of one type, a `Person` needs a `Name string`, an `Age int`, and an `Active bool` together—which is what a `struct` is for.',
        },
        {
          fa: 'اول با `type Person struct { ... }` مدلش رو می‌سازی، بعد با اسم فیلدها مقدار می‌دی (`Person{Name: "Ali", Age: 25}`)، و با نقطه `.` می‌خونی یا تغییر می‌دی (`p.Age = 26`). هر فیلدی که ننویسی مقدار صفر می‌گیره.',
          en: 'Define it with `type Person struct { ... }`, create values with named fields (`Person{Name: "Ali"}`), and access or update fields with a dot (`p.Age = 26`). Any omitted field gets its zero value.',
        },
      ],
      syntaxTemplate: {
        code: `type Person struct {
	Name string
	Age  int
}

p := Person{Name: "Sara", Age: 22}
p.Age = 23`,
        notes: [
          {
            token: 'type Person struct { ... }',
            explain: {
              fa: 'تعریف یه نوع ساختارِ جدید به اسم `Person` با فیلدهای `Name` و `Age`.',
              en: 'Declares a new struct type named `Person`.',
            },
          },
          {
            token: 'Person{Name: "Sara"}',
            explain: {
              fa: 'ساخت یه نمونه با ذکر اسم فیلد؛ اگه `Age` رو ننویسی خودکار `0` می‌شه.',
              en: 'Named-field literal; omitted `Age` defaults to `0`.',
            },
          },
          {
            token: 'p.Age',
            explain: {
              fa: 'دسترسی یا تغییر فیلد با نقطه `.`.',
              en: 'Dot notation reads or updates a field.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-05-ex1',
          title: { fa: 'تعریف و استفاده از `struct`', en: 'Defining & Using a Struct' },
          description: {
            fa: 'ساخت `Person`، خواندن فیلد و تغییر مقدارش با نقطه `.`.',
            en: 'Create a `Person`, update a field, and print fields.',
          },
          code: `package main

import "fmt"

type Person struct {
\tName string
\tAge  int
}

func main() {
\tp := Person{Name: "Sara", Age: 22}
\tp.Age = 23
\tfmt.Println(p.Name, p.Age)
}`,
          expectedOutput: 'Sara 23',
          outputVerified: false,
        },
        {
          id: 'ch07-05-ex2',
          title: { fa: 'فرستادن `struct` به تابع', en: 'Passing a Struct to a Function' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: یه ساختار رو مثل هر متغیر دیگه می‌تونی به تابع بفرستی.',
            en: 'One new idea: pass a struct value as a function argument.',
          },
          code: `package main

import "fmt"

type Book struct {
\tTitle string
\tPages int
}

func printBook(b Book) {
\tfmt.Printf("%s (%d pages)\\n", b.Title, b.Pages)
}

func main() {
\tb1 := Book{Title: "Go Basics", Pages: 120}
\tprintBook(b1)
}`,
          expectedOutput: 'Go Basics (120 pages)',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کار با `struct`', en: 'Working with Structs' },
        headers: [
          { fa: 'دستور', en: 'Syntax' },
          { fa: 'توضیح', en: 'Action' },
        ],
        rows: [
          [
            { fa: '`type User struct { ... }`', en: '`type User struct { ... }`' },
            { fa: 'تعریف قالب ساختار', en: 'Define the struct type' },
          ],
          [
            { fa: '`u := User{Name: "Ali"}`', en: '`u := User{Name: "Ali"}`' },
            { fa: 'ساخت نمونه با فیلد اسم‌دار', en: 'Create instance with field name' },
          ],
          [
            { fa: '`u.Name`', en: '`u.Name`' },
            { fa: 'خواندن یا تغییر فیلد', en: 'Access or modify field' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'اشتباه نوشتن اسم فیلد یا کپی شدنِ استراکت', en: 'Unknown Field Names or Value Copying' },
          detail: {
            fa: 'اگه موقع ساخت استراکت اسم فیلدی رو بنویسی که توی تعریفش نیست، Go خطا می‌ده. ضمناً وقتی `struct` رو به تابع می‌فرستی یه کپی ازش می‌ره.',
            en: 'Using a field name that is not defined on the struct fails to compile. Also, passing a struct to a function passes a copy.',
          },
        },
      ],
      walkthrough: [
        {
          line: 12,
          code: '\tp.Age = 23',
          explain: {
            fa: 'مقدار فیلد `Age` داخل `p` از `22` به `23` عوض می‌شه.',
            en: 'Updates the `Age` field on `p` to `23`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-05-1',
          prompt: {
            fa: 'تفاوت اصلی `struct` با `array` چیه؟',
            en: 'How does a `struct` differ from an array?',
          },
          options: [
            { fa: 'فیلدهای `struct` می‌تونن نوع‌های مختلف (`string`, `int`, `bool`) داشته باشن', en: '`struct` fields can have different types' },
            { fa: '`struct` فقط عدد صحیح نگه می‌داره', en: '`struct` holds only integers' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'آرایه فقط یک نوع داده می‌گیره، اما `struct` چند فیلد با نوع‌های مختلف رو کنار هم جمع می‌کنه.',
            en: 'Arrays require one uniform element type, whereas structs mix different field types.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا موقع ساخت `Person` اسم فیلد اشتباه `Title` نوشته شده در حالی که ساختار فقط `Name` داره. درستش کن.',
          en: '`Person` has field `Name`, not `Title`. Fix the struct literal.',
        },
        brokenCode: `package main

import "fmt"

type Person struct {
\tName string
}

func main() {
\tp := Person{Title: "Reza"}
\tfmt.Println(p.Name)
}`,
        hint: {
          fa: '`Title:` رو تغییر بده به `Name:`.',
          en: 'Change `Title:` to `Name:`.',
        },
        fixedCode: `package main

import "fmt"

type Person struct {
\tName string
}

func main() {
\tp := Person{Name: "Reza"}
\tfmt.Println(p.Name)
}`,
      },
      task: {
        prompt: {
          fa: 'یه `struct` به اسم `Point` با فیلدهای `X, Y int` بساز و تابع `NewPoint(x, y int) Point` رو پیاده کن.',
          en: 'Implement `NewPoint(x, y int) Point` returning a `Point` with `X: x` and `Y: y`.',
        },
        starterCode: `package main

import "fmt"

type Point struct {
\tX int
\tY int
}

func NewPoint(x, y int) Point {
\treturn Point{}
}

func main() {
\tfmt.Println(NewPoint(3, 4))
}`,
        testCode: `package main

import "testing"

func TestNewPoint(t *testing.T) {
\tp := NewPoint(3, 4)
\tif p.X != 3 || p.Y != 4 {
\t\tt.Errorf("got %+v, want {X:3 Y:4}", p)
\t}
}`,
        solutionCode: `package main

import "fmt"

type Point struct {
\tX int
\tY int
}

func NewPoint(x, y int) Point {
\treturn Point{X: x, Y: y}
}

func main() {
\tfmt.Println(NewPoint(3, 4))
}`,
        hint: {
          fa: 'داخل `NewPoint` بنویس `return Point{X: x, Y: y}`.',
          en: 'Return `Point{X: x, Y: y}`.',
        },
      },
    },
    {
      id: 'ch07-06',
      number: 37,
      chapterId: 'ch07',
      title: { fa: 'مپ‌ها (`Maps`)', en: 'Maps' },
      summary: {
        fa: 'ذخیرهٔ جفت‌های کلید-مقدار با `map[K]V` و `make`، بررسی وجود کلید با `v, ok`، حذف با `delete` و پیمایش با `range`.',
        en: 'Store key-value pairs with `map[K]V`, check keys with `v, ok`, delete entries, and loop with `range`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'مپ (`map`) یه ساختار کلید-مقداره که هر کلیدِ یکتا رو سریع به یه مقدار وصل می‌کنه.',
          en: 'A `map` stores unordered key-value pairs for fast lookup by key.',
        },
        {
          fa: 'مثلاً دفترچهٔ تلفن (اسم -> شماره)، یا نگهداری قیمت محصولات با اسم کالا: وقتی `"apple"` رو میدی، بلافاصله قیمتش رو می‌گیری.',
          en: 'Just like a phone book (name -> number) or price list (`"apple" -> 5`), you look up a value directly by its key.',
        },
        {
          fa: 'مپ رو با `map[string]int{...}` یا `make(map[string]int)` می‌سازی. با `v, ok := m[key]` می‌فهمی کلید واقعاً وجود داره یا نه، با `delete(m, key)` یه کلید رو پاک می‌کنی و با `for k, v := range m` روش می‌چرخی.',
          en: 'Create maps using a literal (`map[string]int{...}`) or `make(map[string]int)`. Check existence with `v, ok := m[k]`, remove keys using `delete(m, k)`, and loop with `for k, v := range m`.',
        },
      ],
      syntaxTemplate: {
        code: `scores := make(map[string]int)
scores["Ali"] = 90
v, ok := scores["Ali"]
delete(scores, "Ali")`,
        notes: [
          {
            token: 'make(map[string]int)',
            explain: {
              fa: 'یه مپِ خالی و آمادهٔ نوشتن با کلید `string` و مقدار `int` می‌سازه.',
              en: 'Allocates an empty, ready-to-use map from `string` keys to `int` values.',
            },
          },
          {
            token: 'v, ok := scores["Ali"]',
            explain: {
              fa: 'اگه کلید باشه `ok` برابر `true` می‌شه؛ وگرنه `ok` می‌شه `false` و `v` مقدار صفر (`0`) می‌گیره.',
              en: '`ok` is `true` if the key exists; otherwise `ok` is `false` and `v` is the zero value.',
            },
          },
          {
            token: 'delete(scores, "Ali")',
            explain: {
              fa: 'تابع داخلیِ `delete` کلید رو از مپ پاک می‌کنه (متدِ `m.delete` نداریم!).',
              en: 'Built-in `delete` removes the key from the map.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch07-06-ex1',
          title: { fa: 'ساخت مپ و خواندن مقدار', en: 'Create, Update & Read a Map' },
          description: {
            fa: 'ساخت یه مپ با لیترال، اضافه کردن کلید جدید و تغییر مقدار قبلی.',
            en: 'Declare a map, insert a new key, and update an existing one.',
          },
          code: `package main

import "fmt"

func main() {
\tprices := map[string]int{"tea": 2, "cake": 5}
\tprices["coffee"] = 4
\tprices["tea"] = 3
\tfmt.Println(prices["tea"], prices["coffee"])
}`,
          expectedOutput: '3 4',
          outputVerified: false,
        },
        {
          id: 'ch07-06-ex2',
          title: { fa: 'بررسی وجود کلید (`v, ok`) و حذف (`delete`)', en: 'Check Key Presence & Delete' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: تشخیص کلیدِ ناموجود و پاک کردنش با `delete`.',
            en: 'One new idea: distinguish missing keys via `v, ok` and remove with `delete`.',
          },
          code: `package main

import "fmt"

func main() {
\tm := make(map[string]int)
\tm["go"] = 100
\tdelete(m, "go")
\tv, ok := m["go"]
\tfmt.Println(v, ok)
}`,
          expectedOutput: '0 false',
          outputVerified: false,
        },
        {
          id: 'ch07-06-ex3',
          title: { fa: 'پیمایش مپ با `range`', en: 'Iterating a Map with range' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: چرخیدن روی کلیدها و مقدارها (وقتی تک‌کلیدیه ترتیبش ثابته، در چند کلید Go ترتیب رو تصادفی می‌کنه).',
            en: 'One new idea: iterate key-value pairs with `for k, v := range m`.',
          },
          code: `package main

import "fmt"

func main() {
\tages := map[string]int{"Nima": 25}
\tfor name, age := range ages {
\t\tfmt.Println(name, age)
\t}
}`,
          expectedOutput: 'Nima 25',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کارهای اصلی روی `map`', en: 'Map Operations' },
        headers: [
          { fa: 'دستور', en: 'Operation' },
          { fa: 'کارش چیه؟', en: 'What It Does' },
        ],
        rows: [
          [
            { fa: '`make(map[K]V)`', en: '`make(map[K]V)`' },
            { fa: 'ساخت مپ خالی آمادهٔ نوشتن', en: 'Create an empty writable map' },
          ],
          [
            { fa: '`m[k] = v`', en: '`m[k] = v`' },
            { fa: 'اضافه یا آپدیت مقدار کلید `k`', en: 'Insert or update key `k`' },
          ],
          [
            { fa: '`v, ok := m[k]`', en: '`v, ok := m[k]`' },
            { fa: 'خواندن همراه با چک وجود کلید', en: 'Read value and check existence' },
          ],
          [
            { fa: '`delete(m, k)`', en: '`delete(m, k)`' },
            { fa: 'پاک کردن کلید `k`', en: 'Remove key `k`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن توی مپِ `nil` یا نوشتن `m.delete`', en: 'Writing to a nil Map or Calling m.delete' },
          detail: {
            fa: 'اگه فقط بنویسی `var m map[string]int` (بدون `make` یا `{}`) و بعد توش بنویسی `m["a"] = 1`، برنامه وسط اجرا متوقف می‌شه! همچنین برای حذف باید بنویسی `delete(m, "a")` نه `m.delete("a")`.',
            en: 'A `var m map[string]int` without `make` or `{}` is `nil` and panics on writes. Also, use `delete(m, k)`, never `m.delete(k)`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tdelete(m, "go")',
          explain: {
            fa: 'کلید `"go"` پاک می‌شه، پس خط بعدی `0` و `false` برمی‌گردونه.',
            en: 'Deletes `"go"`, so the next check receives `(0, false)`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-07-06-1',
          prompt: {
            fa: 'چطور یه کلید رو از مپ `m` پاک می‌کنی؟',
            en: 'How do you remove a key from map `m`?',
          },
          options: [
            { fa: '`delete(m, key)`', en: '`delete(m, key)`' },
            { fa: '`m.delete(key)`', en: '`m.delete(key)`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go `delete` یه تابع داخلیه، نه متد روی مپ.',
            en: '`delete` is a built-in function, not a method.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'مپ‌ها توی Go متد `m.delete(...)` ندارن و این کد خطا می‌ده. از تابع داخلی `delete(m, "b")` استفاده کن.',
          en: 'Maps have no `.delete` method in Go. Switch to the built-in `delete(m, "b")`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tm := map[string]int{"a": 1, "b": 2}
\tm.delete("b")
\tfmt.Println(len(m))
}`,
        hint: {
          fa: '`m.delete("b")` رو بکن `delete(m, "b")`.',
          en: 'Replace `m.delete("b")` with `delete(m, "b")`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tm := map[string]int{"a": 1, "b": 2}
\tdelete(m, "b")
\tfmt.Println(len(m))
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `GetOrZero(m map[string]int, key string) int` رو بنویس که اگه `key` توی `m` بود مقدارش رو وگرنه `0` رو برگردونه.',
          en: 'Implement `GetOrZero(m map[string]int, key string) int` using the `v, ok` map lookup.',
        },
        starterCode: `package main

import "fmt"

func GetOrZero(m map[string]int, key string) int {
\treturn -1
}

func main() {
\tm := map[string]int{"a": 5}
\tfmt.Println(GetOrZero(m, "a"), GetOrZero(m, "b"))
}`,
        testCode: `package main

import "testing"

func TestGetOrZero(t *testing.T) {
\tm := map[string]int{"a": 5}
\tif got := GetOrZero(m, "a"); got != 5 {
\t\tt.Errorf("got %d, want 5", got)
\t}
\tif got := GetOrZero(m, "missing"); got != 0 {
\t\tt.Errorf("got %d, want 0", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func GetOrZero(m map[string]int, key string) int {
\tif v, ok := m[key]; ok {
\t\treturn v
\t}
\treturn 0
}

func main() {
\tm := map[string]int{"a": 5}
\tfmt.Println(GetOrZero(m, "a"), GetOrZero(m, "b"))
}`,
        hint: {
          fa: 'بنویس `if v, ok := m[key]; ok { return v }` و بعد `return 0`.',
          en: 'Check `if v, ok := m[key]; ok { return v }`, else `return 0`.',
        },
      },
    },
  ],
};
