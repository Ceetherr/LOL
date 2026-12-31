import type { Chapter } from '../../types';

export const CH01_FOUNDATIONS: Chapter = {
  id: 'ch01',
  number: 1,
  title: { fa: 'شروع با Go', en: 'Getting Started with Go' },
  subtitle: {
    fa: 'معرفی Go، نصب و اولین اجرا، قوانین سادهٔ نوشتن کد و کامنت‌ها',
    en: 'Introduction, getting started, syntax basics, and comments',
  },
  lessons: [
    {
      id: 'ch01-01',
      number: 1,
      chapterId: 'ch01',
      title: { fa: 'معرفی Go', en: 'Introduction' },
      summary: {
        fa: 'با Go آشنا می‌شی و اولین برنامهٔ کوتاه خودت رو می‌بینی.',
        en: 'Meet Go and see your first tiny runnable program.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'Go (یا Golang) یه زبان برنامه‌نویسیه که توی گوگل ساخته شد تا نوشتن برنامه‌های سریع، خوانا و قابل‌اعتماد ساده بشه.',
          en: 'Go (also called Golang) is a programming language created at Google to make writing fast, readable, and reliable programs simple.',
        },
        {
          fa: 'فکر کن می‌خوای یه فروشگاه آنلاین یا یه ابزار کوچیک ترمینال بسازی که سریع جواب بده و راحت روی سرور اجرا شه. Go دقیقاً برای همین کارها عالیه و به همین خاطر ابزارهای معروفی مثل Docker و Kubernetes باهاش ساخته شدن.',
          en: 'Imagine building an online store backend or a small command-line tool that responds quickly and runs easily on a server. That is why widely used tools like Docker and Kubernetes are written in Go.',
        },
        {
          fa: 'برای شروع لازم نیست همه‌چیز رو حفظ کنی. همین قالب کوتاه، اسکلت بیشتر برنامه‌های سادهٔ Go هست.',
          en: 'You do not need to memorize much to begin. This short skeleton powers almost every small Go program.',
        },
      ],
      syntaxTemplate: {
        code: `package main

import "fmt"

func main() {
	// کدت این‌جا میاد
}`,
        notes: [
          {
            token: 'package main',
            explain: {
              fa: 'به Go می‌گه این فایل یه برنامهٔ قابل‌اجراست.',
              en: 'Tells Go this file is an executable program.',
            },
          },
          {
            token: 'import "fmt"',
            explain: {
              fa: 'بستهٔ آمادهٔ `fmt` رو میاره تا بتونی متن چاپ کنی.',
              en: 'Loads the built-in `fmt` package so you can print text.',
            },
          },
          {
            token: 'func main() { ... }',
            explain: {
              fa: 'نقطهٔ شروع برنامه‌ست. هر چی داخل `{ }` بنویسی اجرا می‌شه.',
              en: 'Where the program begins. Everything inside `{ }` runs.',
            },
          },
          {
            token: 'fmt.Println(...)',
            explain: {
              fa: 'مقدار داخل پرانتز رو چاپ می‌کنه و می‌ره خط بعدی.',
              en: 'Prints what is inside the parentheses and moves to a new line.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch01-01-ex1',
          title: { fa: 'کوچیک‌ترین برنامهٔ Go', en: 'Smallest Go Program' },
          description: {
            fa: 'فقط یه پیام کوتاه روی صفحه چاپ می‌کنه.',
            en: 'Prints a single short greeting.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Salam, Go!")
}`,
          expectedOutput: 'Salam, Go!',
          outputVerified: false,
        },
        {
          id: 'ch01-01-ex2',
          title: { fa: 'یه خط دیگه اضافه کن', en: 'Add a Second Line' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: دو تا `fmt.Println` پشت‌سرهم دو خط چاپ می‌کنن.',
            en: 'One new idea: calling `fmt.Println` twice prints two lines.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Step 1: write")
	fmt.Println("Step 2: run")
}`,
          expectedOutput: 'Step 1: write\nStep 2: run',
          outputVerified: false,
        },
        {
          id: 'ch01-01-ex3',
          title: { fa: 'متن و عدد کنار هم', en: 'Text and a Number Together' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: با کاما چند تا مقدار می‌فرستی و Go بینشون فاصله می‌ذاره.',
            en: 'One new idea: pass values separated by commas and Go adds a space between them.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Go launched in", 2009)
}`,
          expectedOutput: 'Go launched in 2009',
          outputVerified: false,
        },
      ],
      gotchas: [
        {
          title: { fa: 'جا انداختن `import "fmt"`', en: 'Forgetting `import "fmt"`' },
          detail: {
            fa: 'اگه خط `import "fmt"` رو ننویسی، Go نمی‌دونه `fmt` چیه و برنامه اجرا نمی‌شه.',
            en: 'If you leave out `import "fmt"`, Go does not know what `fmt` is and refuses to run.',
          },
        },
      ],
      comparisons: [
        {
          lang: 'Python',
          code: `print("Salam, Go!")`,
          note: {
            fa: 'توی پایتون بدون `package` و `main` هم اجرا می‌شه.',
            en: 'Python runs top-level lines without `package` or `main`.',
          },
        },
        {
          lang: 'JavaScript',
          code: `console.log("Salam, Go!");`,
          note: {
            fa: 'توی جاوااسکریپت از `console.log` استفاده می‌کنی.',
            en: 'JavaScript prints using `console.log`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 1,
          code: 'package main',
          explain: {
            fa: 'این فایل رو به‌عنوان یه برنامهٔ اجرایی معرفی می‌کنه.',
            en: 'Marks this file as an executable program.',
          },
        },
        {
          line: 3,
          code: 'import "fmt"',
          explain: {
            fa: 'ابزارهای چاپ متن رو وارد فایل می‌کنه.',
            en: 'Brings in printing tools.',
          },
        },
        {
          line: 5,
          code: 'func main() {',
          explain: {
            fa: 'اجرا دقیقاً از همین‌جا شروع می‌شه.',
            en: 'Execution starts right here.',
          },
        },
        {
          line: 6,
          code: '\tfmt.Println("Salam, Go!")',
          explain: {
            fa: 'این پیام رو توی خروجی می‌نویسه.',
            en: 'Writes this message to output.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-01-01-1',
          prompt: {
            fa: 'خط `import "fmt"` این‌جا چه کاری می‌کنه؟',
            en: 'What does `import "fmt"` do in this program?',
          },
          options: [
            { fa: 'بستهٔ آمادهٔ چاپ متن رو وارد می‌کنه', en: 'Loads the built-in package for printing text' },
            { fa: 'فایل رو ذخیره می‌کنه', en: 'Saves the file to disk' },
            { fa: 'اسم برنامه رو عوض می‌کنه', en: 'Renames the program' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'بدون `import "fmt"` نمی‌تونی از `fmt.Println` استفاده کنی.',
            en: 'Without `import "fmt"`, you cannot call `fmt.Println`.',
          },
        },
        {
          id: 'q-01-01-2',
          prompt: {
            fa: 'اجرای برنامهٔ Go از کدوم بخش شروع می‌شه؟',
            en: 'Where does a Go program start running?',
          },
          options: [
            { fa: '`func main()`', en: '`func main()`' },
            { fa: '`import "fmt"`', en: '`import "fmt"`' },
            { fa: 'خط اول کامنت', en: 'The first comment line' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'Go همیشه کارش رو از داخل `func main()` شروع می‌کنه.',
            en: 'Go always begins execution inside `func main()`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'یه خط مهم این‌جا جا افتاده. اضافه‌اش کن تا `Hello Go` چاپ بشه.',
          en: 'A required line is missing here. Add it so `Hello Go` prints.',
        },
        brokenCode: `package main

func main() {
	fmt.Println("Hello Go")
}`,
        hint: {
          fa: 'بالای `func main()` بنویس `import "fmt"`.',
          en: 'Add `import "fmt"` above `func main()`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	fmt.Println("Hello Go")
}`,
      },
      task: {
        prompt: {
          fa: 'کد رو طوری کامل کن که عبارت `I am learning Go` چاپ بشه.',
          en: 'Update the code so it prints `I am learning Go`.',
        },
        starterCode: `package main

import "fmt"

func main() {
	fmt.Println("")
}`,
        testCode: '',
        expectedStdout: 'I am learning Go',
        solutionCode: `package main

import "fmt"

func main() {
	fmt.Println("I am learning Go")
}`,
        hint: {
          fa: 'بین کوتیشن‌های `fmt.Println("")` بنویس `I am learning Go`.',
          en: 'Put `I am learning Go` inside `fmt.Println("")`.',
        },
      },
    },
    {
      id: 'ch01-02',
      number: 2,
      chapterId: 'ch01',
      title: { fa: 'شروع کار و نصب Go', en: 'Get Started' },
      summary: {
        fa: 'چطور Go رو نصب کنی، با `go run` اجراش کنی، یا بدون نصب همین‌جا تست بگیری.',
        en: 'Install Go, run a file with `go run`, or try it online with zero setup.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'برای اجرای Go دو راه راحت داری: یا روی سیستمت نصبش کنی، یا همین‌جا و توی سایت رسمی `go.dev/play` آنلاین امتحانش کنی.',
          en: 'You have two easy ways to run Go: install it on your computer, or run it online in this playground or at `go.dev/play`.',
        },
        {
          fa: 'اگه می‌خوای روی لپ‌تاپت تمرین کنی، از `go.dev/dl` نسخهٔ مناسب سیستم‌عاملت رو دانلود و نصب کن. بعد توی ترمینال بزن `go version` تا مطمئن شی درست نصب شده. هر بار هم یه فایل مثل `main.go` می‌سازی و با `go run main.go` سریع اجراش می‌کنی.',
          en: 'To work locally, download Go from `go.dev/dl` and check the install with `go version` in your terminal. Then save your code as `main.go` and run it anytime with `go run main.go`.',
        },
        {
          fa: 'فایل Go همیشه با `package main` و `import` شروع می‌شه. وقتی بیشتر از یه بستهٔ آماده لازم داری، می‌تونی همه‌شون رو توی یه پرانتز گروهی بذاری.',
          en: 'Every runnable file starts with `package main` and `import`. When you need more than one built-in package, you can group them inside `import ( ... )`.',
        },
      ],
      syntaxTemplate: {
        code: `import (
	"fmt"
	"math"
)

// اجرای روی سیستم:
// go version
// go run main.go`,
        notes: [
          {
            token: 'go version',
            explain: {
              fa: 'توی ترمینال نشون می‌ده Go نصب شده یا نه و چه نسخه‌ای داره.',
              en: 'Confirms Go is installed and prints the version.',
            },
          },
          {
            token: 'go run main.go',
            explain: {
              fa: 'فایل `main.go` رو همون لحظه اجرا می‌کنه و خروجیش رو نشون می‌ده.',
              en: 'Runs `main.go` right away and shows its output.',
            },
          },
          {
            token: 'import ( ... )',
            explain: {
              fa: 'چند تا بسته رو مرتب زیر هم وارد می‌کنه، بدون کاما.',
              en: 'Imports multiple packages in one block, without commas.',
            },
          },
          {
            token: 'go.dev/play',
            explain: {
              fa: 'گزینهٔ آنلاین رسمی Go، اگه فعلاً نمی‌خوای چیزی نصب کنی.',
              en: 'The official online playground when you want zero installation.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch01-02-ex1',
          title: { fa: 'اولین فایل `main.go`', en: 'Your First `main.go`' },
          description: {
            fa: 'اگه این رو توی `main.go` بذاری و `go run main.go` بزنی، همین خروجی میاد.',
            en: 'Save this as `main.go` and run `go run main.go` to see this output.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Go is ready!")
}`,
          expectedOutput: 'Go is ready!',
          outputVerified: false,
        },
        {
          id: 'ch01-02-ex2',
          title: { fa: 'چاپ مراحل اجرا', en: 'Printing Two Steps' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: ترتیب خط‌ها دقیقاً به همون ترتیبی که می‌نویسی اجرا می‌شه.',
            en: 'One new idea: lines execute strictly from top to bottom.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Saving main.go...")
	fmt.Println("Running go run main.go")
}`,
          expectedOutput: 'Saving main.go...\nRunning go run main.go',
          outputVerified: false,
        },
        {
          id: 'ch01-02-ex3',
          title: { fa: 'استفاده از دو بستهٔ آماده', en: 'Importing Two Packages' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: بستهٔ `math` هم روی Go آماده هست؛ `math.Sqrt(16)` جذر ۱۶ رو حساب می‌کنه.',
            en: 'One new idea: `math` is built right in—`math.Sqrt(16)` computes the square root of 16.',
          },
          code: `package main

import (
	"fmt"
	"math"
)

func main() {
	fmt.Println(math.Sqrt(16))
}`,
          expectedOutput: '4',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'راه‌های اجرای کد Go', en: 'Ways to Run Go Code' },
        headers: [
          { fa: 'روش', en: 'Option' },
          { fa: 'به چه دردی می‌خوره؟', en: 'Best For' },
        ],
        rows: [
          [
            { fa: 'همین شبیه‌ساز', en: 'This playground' },
            { fa: 'تمرین سریع، آفلاین و بدون نصب', en: 'Quick offline practice with zero setup' },
          ],
          [
            { fa: '`go.dev/play`', en: '`go.dev/play`' },
            { fa: 'تست آنلاین با Go واقعی', en: 'Online testing with real Go' },
          ],
          [
            { fa: '`go run main.go`', en: '`go run main.go`' },
            { fa: 'اجرای پروژه‌های خودت روی سیستم', en: 'Running files on your own computer' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'وارد کردن بستهٔ اضافی که استفاده نمی‌شه', en: 'Unused Import Error' },
          detail: {
            fa: 'توی Go اگه یه بسته رو `import` کنی ولی اصلاً ازش استفاده نکنی، Go خطا می‌ده و برنامه رو اجرا نمی‌کنه.',
            en: 'If you import a package and never use it, Go stops with a compile error.',
          },
        },
      ],
      walkthrough: [
        {
          line: 3,
          code: 'import (',
          explain: {
            fa: 'باز کردن گروه برای وارد کردن چند بسته.',
            en: 'Starts a grouped import block.',
          },
        },
        {
          line: 4,
          code: '\t"fmt"',
          explain: {
            fa: 'برای چاپ خروجی روی صفحه.',
            en: 'For printing output.',
          },
        },
        {
          line: 5,
          code: '\t"math"',
          explain: {
            fa: 'برای محاسبات ریاضی آماده مثل جذر.',
            en: 'For built-in math helpers like square root.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-01-02-1',
          prompt: {
            fa: 'با چه دستوری توی ترمینال فایل `main.go` رو مستقیم اجرا می‌کنی؟',
            en: 'Which command runs `main.go` directly from the terminal?',
          },
          options: [
            { fa: '`go run main.go`', en: '`go run main.go`' },
            { fa: '`go start main.go`', en: '`go start main.go`' },
            { fa: '`go version main.go`', en: '`go version main.go`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'دستور `go run` فایل رو می‌خونه و همون موقع اجرا می‌کنه.',
            en: '`go run` compiles and runs the file in one step.',
          },
        },
        {
          id: 'q-01-02-2',
          prompt: {
            fa: 'اگه `"math"` رو `import` کنی ولی ازش استفاده نکنی چی می‌شه؟',
            en: 'What happens if you import `"math"` without using it?',
          },
          options: [
            { fa: 'Go خطا می‌ده و اجرا نمی‌شه', en: 'Go reports an error and will not run' },
            { fa: 'بی‌صدا رد می‌شه', en: 'Go silently ignores it' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go هر `import` بلااستفاده یه خطای واقعیه.',
            en: 'Unused imports are always errors in Go.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا `"math"` وارد شده ولی هیچ‌جا استفاده نشده. پاکش کن تا برنامه اجرا شه.',
          en: '`"math"` is imported but never used. Remove it so the code runs.',
        },
        brokenCode: `package main

import (
	"fmt"
	"math"
)

func main() {
	fmt.Println("All set!")
}`,
        hint: {
          fa: 'خط `"math"` رو از داخل `import` حذف کن.',
          en: 'Delete the `"math"` line from the import block.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	fmt.Println("All set!")
}`,
      },
      task: {
        prompt: {
          fa: 'برنامه رو طوری بنویس که عبارت `First run worked!` رو چاپ کنه.',
          en: 'Write the program so it prints `First run worked!`.',
        },
        starterCode: `package main

import "fmt"

func main() {
	fmt.Println("")
}`,
        testCode: '',
        expectedStdout: 'First run worked!',
        solutionCode: `package main

import "fmt"

func main() {
	fmt.Println("First run worked!")
}`,
        hint: {
          fa: 'داخل کوتیشن بنویس `First run worked!`.',
          en: 'Put `First run worked!` inside the quotes.',
        },
      },
    },
    {
      id: 'ch01-03',
      number: 3,
      chapterId: 'ch01',
      title: { fa: 'قوانین نوشتن کد (Syntax)', en: 'Syntax' },
      summary: {
        fa: 'چهار قانون ساده دربارهٔ خط‌ها، جای `{`، نقطه‌ویرگول `;` و حروف بزرگ و کوچک.',
        en: 'Four simple rules for lines, opening braces `{`, semicolons `;`, and letter case.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'Syntax یعنی همون قواعد املا و نگارش زبان که اگه رعایت نشن، Go نمی‌تونه کدت رو بخونه.',
          en: 'Syntax is the grammar of the language—the rules Go needs so it can read your code.',
        },
        {
          fa: 'همون‌طور که وقتی یه متن فارسی رو بدون خط‌بندی بنویسی خوندنش سخت می‌شه، Go هم چند تا قانون ساده برای جداکردن دستورها داره تا همه‌چیز همیشه یکدست و قابل‌خواندن بمونه.',
          en: 'Just like paragraphs keep writing easy to follow, Go uses a few strict rules so code from any programmer reads the same way.',
        },
        {
          fa: 'مهم‌ترین قانونش اینه: لازم نیست ته هر خط `;` بذاری، چون Go خودش این کار رو می‌کنه. فقط آکولاد باز `{` باید همون خط `func main()` بمونه و نیفته خط بعد.',
          en: 'You do not need `;` at the end of lines because Go inserts them automatically. Because of that, the opening brace `{` must stay on the same line as `func main()`.',
        },
      ],
      syntaxTemplate: {
        code: `func main() {
	fmt.Println("Line 1")
	fmt.Println("Line 2")
}`,
        notes: [
          {
            token: '{',
            explain: {
              fa: 'حتماً باید هم‌خط با `func main()` باشه.',
              en: 'Must stay on the same line as `func main()`.',
            },
          },
          {
            token: 'پایان خط',
            explain: {
              fa: 'هر خط جدید معمولاً یعنی پایان یه دستور؛ نیازی به `;` نیست.',
              en: 'A new line usually ends a statement—no `;` needed.',
            },
          },
          {
            token: 'Println vs println',
            explain: {
              fa: 'Go بین حروف بزرگ و کوچک فرق می‌ذاره. فقط `fmt.Println` درسته.',
              en: 'Go is case-sensitive. Only `fmt.Println` works, not `fmt.println`.',
            },
          },
          {
            token: ';',
            explain: {
              fa: 'فقط وقتی لازمه که دو تا دستور رو عمداً توی یه خط بذاری.',
              en: 'Only needed if you put two statements on the same line.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch01-03-ex1',
          title: { fa: 'ساده‌ترین شکل نوشتن', en: 'One Statement Per Line' },
          description: {
            fa: 'آکولاد `{` هم‌خط با `func main()` و بدون نقطه‌ویرگول اضافه.',
            en: 'Opening `{` on the same line, with no trailing semicolon.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("One line, one job")
}`,
          expectedOutput: 'One line, one job',
          outputVerified: false,
        },
        {
          id: 'ch01-03-ex2',
          title: { fa: 'شکستن یه جمع توی چند خط', en: 'Splitting a Long Sum' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: اگه `+` رو آخر خط نگه داری، Go می‌فهمه دستور هنوز ادامه داره.',
            en: 'One new idea: ending a line with `+` tells Go the statement continues on the next line.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println(
		10 +
			20 +
			30,
	)
}`,
          expectedOutput: '60',
          outputVerified: false,
        },
        {
          id: 'ch01-03-ex3',
          title: { fa: 'دو دستور در یه خط', en: 'Two Statements on One Line' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: اگه مجبور شدی دو دستور رو توی یه خط بنویسی، بینشون `;` بذار.',
            en: 'One new idea: two statements on the same line must be separated by `;`.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Hi"); fmt.Println("Bye")
}`,
          expectedOutput: 'Hi\nBye',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'خلاصهٔ قوانین Syntax', en: 'Syntax Rules Recap' },
        headers: [
          { fa: 'قانون', en: 'Rule' },
          { fa: 'توضیح کوتاه', en: 'Quick Note' },
        ],
        rows: [
          [
            { fa: 'آکولاد باز `{`', en: 'Opening brace `{`' },
            { fa: 'هم‌خط با `func main()`', en: 'Same line as `func main()`' },
          ],
          [
            { fa: 'نقطه‌ویرگول `;`', en: 'Semicolon `;`' },
            { fa: 'ته خط لازم نیست؛ فقط بین دو دستور در یه خط', en: 'Optional at line ends; required between two statements on one line' },
          ],
          [
            { fa: 'حساسیت به حروف', en: 'Case sensitivity' },
            { fa: '`fmt.Println` درسته، `fmt.println` غلطه', en: '`fmt.Println` works; `fmt.println` fails' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'بردن `{` به خط بعد', en: 'Putting `{` on the Next Line' },
          detail: {
            fa: 'توی Go اگه `{` رو بندازی خط پایین، Go خودش ته خط قبلی `;` می‌ذاره و خطا می‌گیری.',
            en: 'Moving `{` to the next line makes Go insert a `;` at the end of `func main()`, causing a syntax error.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tfmt.Println(',
          explain: {
            fa: 'باز موندن پرانتز باعث می‌شه دستور بتونه به خط بعدی بره.',
            en: 'An open parenthesis lets the statement continue.',
          },
        },
        {
          line: 7,
          code: '\t\t10 +',
          explain: {
            fa: 'چون آخر خط `+` داره، Go منتظر ادامهٔ جمع می‌مونه.',
            en: 'Trailing `+` tells Go to keep reading the next line.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-01-03-1',
          prompt: {
            fa: 'چرا آکولاد باز `{` باید کنار `func main()` باشه؟',
            en: 'Why must `{` stay on the same line as `func main()`?',
          },
          options: [
            { fa: 'چون Go خودش ته خط قبلی `;` می‌ذاره و خطا می‌شه', en: 'Because Go inserts `;` after `)` on that line' },
            { fa: 'فقط برای قشنگیه و مهم نیست', en: 'It is just style and does not matter' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'بردن `{` به خط بعد توی Go همیشه خطای Syntax می‌ده.',
            en: 'Putting `{` on its own line always causes a syntax error in Go.',
          },
        },
        {
          id: 'q-01-03-2',
          prompt: {
            fa: 'کدوم نوشتن درسته؟',
            en: 'Which call is valid in Go?',
          },
          options: [
            { fa: '`fmt.Println("Hi")`', en: '`fmt.Println("Hi")`' },
            { fa: '`fmt.println("Hi")`', en: '`fmt.println("Hi")`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'Go به بزرگی و کوچکی حروف حساسه؛ `P` باید بزرگ باشه.',
            en: 'Go is case-sensitive, so the `P` must be uppercase.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'آکولاد `{` افتاده خط بعد و برنامه ارور می‌ده. برش گردون خط بالا.',
          en: 'The opening brace `{` dropped to the next line. Move it back up.',
        },
        brokenCode: `package main

import "fmt"

func main()
{
	fmt.Println("Brace fixed!")
}`,
        hint: {
          fa: '`{` رو بیار هم‌خط با `func main()`.',
          en: 'Place `{` right after `func main()`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	fmt.Println("Brace fixed!")
}`,
      },
      task: {
        prompt: {
          fa: 'کد رو درست کن و عبارت `Go syntax is simple` رو چاپ کن.',
          en: 'Fix the syntax and print `Go syntax is simple`.',
        },
        starterCode: `package main

import "fmt"

func main()
{
	fmt.Println("Go syntax is simple")
}`,
        testCode: '',
        expectedStdout: 'Go syntax is simple',
        solutionCode: `package main

import "fmt"

func main() {
	fmt.Println("Go syntax is simple")
}`,
        hint: {
          fa: 'آکولاد `{` رو ببر همون خط `func main() {`.',
          en: 'Move `{` onto the `func main() {` line.',
        },
      },
    },
    {
      id: 'ch01-04',
      number: 4,
      chapterId: 'ch01',
      title: { fa: 'کامنت‌ها', en: 'Comments' },
      summary: {
        fa: 'نوشتن یادداشت داخل کد با `//` و `/* ... */` بدون اینکه توی اجرای برنامه اثر بذاره.',
        en: 'Leave notes inside your code with `//` and `/* ... */` that Go ignores.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'کامنت یه یادداشت برای خودمونه که Go موقع اجرا اصلاً بهش نگاه نمی‌کنه.',
          en: 'A comment is a note for humans that Go completely ignores when running the code.',
        },
        {
          fa: 'مثل وقتی روی یه برگه کنار جزوه‌ت یادداشت می‌نویسی تا هفتهٔ بعد سریع یادت بیاد چرا فلان خط رو نوشتی. همچنین وقتی یه خط کد رو موقتاً نمی‌خوای اجرا شه، می‌تونی با کامنت خاموشش کنی.',
          en: 'Think of it like a sticky note in a notebook—it reminds you later why a line exists. You can also use a comment to temporarily turn off a line without deleting it.',
        },
        {
          fa: 'دو نوع کامنت داری: تک‌خطی با `//` برای یادداشت‌های کوتاه، و چندخطی با `/* ... */` وقتی توضیحت بیشتر از یه خطه.',
          en: 'Go gives you two comment styles: single-line `//` for quick notes, and multi-line `/* ... */` for longer explanations.',
        },
      ],
      syntaxTemplate: {
        code: `// کامنت تک‌خطی

/*
	کامنت چندخطی
	روی چند سطر
*/`,
        notes: [
          {
            token: '//',
            explain: {
              fa: 'هر چی بعد از `//` توی همون خط بیاد نادیده گرفته می‌شه.',
              en: 'Everything after `//` on that line is ignored.',
            },
          },
          {
            token: '/* ... */',
            explain: {
              fa: 'هر چی بین `/*` و `*/` باشه، حتی چند خط، نادیده گرفته می‌شه.',
              en: 'Everything between `/*` and `*/` is ignored, even across lines.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch01-04-ex1',
          title: { fa: 'یه کامنت تک‌خطی ساده', en: 'Single-Line Comment' },
          description: {
            fa: 'توضیح کوتاه بالای دستور چاپ.',
            en: 'A short note sitting right above the print line.',
          },
          code: `package main

import "fmt"

func main() {
	// Print a quick greeting
	fmt.Println("Hello!")
}`,
          expectedOutput: 'Hello!',
          outputVerified: false,
        },
        {
          id: 'ch01-04-ex2',
          title: { fa: 'خاموش‌کردن یه خط کد', en: 'Turning Off a Line' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: گذاشتن `//` اول یه خط باعث می‌شه موقتاً اجرا نشه.',
            en: 'One new idea: putting `//` before a line disables it temporarily.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Println("Line 1")
	// fmt.Println("Hidden line")
	fmt.Println("Line 2")
}`,
          expectedOutput: 'Line 1\nLine 2',
          outputVerified: false,
        },
        {
          id: 'ch01-04-ex3',
          title: { fa: 'کامنت چندخطی', en: 'Multi-Line Comment' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: برای یادداشت‌های چندسطری از `/*` و `*/` استفاده می‌کنی.',
            en: 'One new idea: use `/*` and `*/` when a note spans multiple lines.',
          },
          code: `package main

import "fmt"

func main() {
	/*
		This note spans
		two lines.
	*/
	fmt.Println("Only this runs")
}`,
          expectedOutput: 'Only this runs',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'انواع کامنت در Go', en: 'Comment Styles in Go' },
        headers: [
          { fa: 'نماد', en: 'Syntax' },
          { fa: 'کی ازش استفاده کنی؟', en: 'When to Use' },
        ],
        rows: [
          [
            { fa: '`// note`', en: '`// note`' },
            { fa: 'توضیح کوتاه یا خاموش‌کردن یه خط', en: 'Quick notes or disabling a single line' },
          ],
          [
            { fa: '`/* note */`', en: '`/* note */`' },
            { fa: 'توضیح چندخطی (نباید تو در تو باشه)', en: 'Multi-line notes (cannot be nested)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'بستن یادت بره: `*/`', en: 'Forgetting the Closing `*/`' },
          detail: {
            fa: 'اگه `/*` باز کنی ولی `*/` نذاری، Go تا آخر فایل همه‌چیز رو کامنت حساب می‌کنه و خطا می‌ده.',
            en: 'If you open `/*` without closing it with `*/`, Go swallows the rest of the file into the comment and errors out.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\t// Print a quick greeting',
          explain: {
            fa: 'این خط برای ماست؛ Go ردش می‌کنه.',
            en: 'Just a note for readers; Go skips it.',
          },
        },
        {
          line: 7,
          code: '\tfmt.Println("Hello!")',
          explain: {
            fa: 'تنها خطی که واقعاً اجرا می‌شه.',
            en: 'The only line that actually runs.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-01-04-1',
          prompt: {
            fa: 'کدوم علامت یه کامنت تک‌خطی شروع می‌کنه؟',
            en: 'Which symbols start a single-line comment in Go?',
          },
          options: [
            { fa: '`//`', en: '`//`' },
            { fa: '`#`', en: '`#`' },
            { fa: '`--`', en: '`--`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go کامنت تک‌خطی همیشه با `//` شروع می‌شه.',
            en: 'Single-line comments always begin with `//` in Go.',
          },
        },
        {
          id: 'q-01-04-2',
          prompt: {
            fa: 'اگه آخر کامنت چندخطی یادت بره `*/` بذاری چی می‌شه؟',
            en: 'What happens if you forget `*/` at the end of a block comment?',
          },
          options: [
            { fa: 'خطا می‌گیری چون کل ادامهٔ فایل کامنت حساب می‌شه', en: 'You get an error because the rest of the file becomes a comment' },
            { fa: 'Go آخر خط خودش می‌بندتش', en: 'Go automatically closes it at the end of the line' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'کامنت `/* ... */` حتماً باید با `*/` بسته بشه.',
            en: 'A `/* ... */` comment must always be closed with `*/`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'کامنت چندخطی باز مونده و خط چاپ رو خورده! با `*/` ببندش.',
          en: 'The block comment is left open and hides the print line. Close it with `*/`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	/* Say hi
	fmt.Println("Visible now")
}`,
        hint: {
          fa: 'آخر خط `/* Say hi` بنویس `*/`.',
          en: 'Add `*/` at the end of `/* Say hi`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	/* Say hi */
	fmt.Println("Visible now")
}`,
      },
      task: {
        prompt: {
          fa: 'خط وسط (`Skip me`) رو با `//` کامنت کن تا فقط `Start` و `Done` چاپ بشن.',
          en: 'Comment out the middle line (`Skip me`) using `//` so only `Start` and `Done` print.',
        },
        starterCode: `package main

import "fmt"

func main() {
	fmt.Println("Start")
	fmt.Println("Skip me")
	fmt.Println("Done")
}`,
        testCode: '',
        expectedStdout: 'Start\nDone',
        solutionCode: `package main

import "fmt"

func main() {
	fmt.Println("Start")
	// fmt.Println("Skip me")
	fmt.Println("Done")
}`,
        hint: {
          fa: 'قبل از خط `fmt.Println("Skip me")` بذار `// `.',
          en: 'Add `// ` right before `fmt.Println("Skip me")`.',
        },
      },
    },
  ],
};
