import type { Chapter } from '../../types';

export const CH02_VARIABLES: Chapter = {
  id: 'ch02',
  number: 2,
  title: { fa: 'متغیرها، ثابت‌ها و چاپ خروجی', en: 'Variables, Constants & Output' },
  subtitle: {
    fa: 'متغیرها، تعریف چندتایی، قوانین نام‌گذاری، ثابت‌ها، توابع خروجی و فرمت‌دهی با `Printf`',
    en: 'Variables, multiple variables, naming rules, constants, output functions, and formatting verbs',
  },
  lessons: [
    {
      id: 'ch02-01',
      number: 5,
      chapterId: 'ch02',
      title: { fa: 'متغیرها', en: 'Variables' },
      summary: {
        fa: 'ساخت متغیر با `var` و `:=`، تغییر مقدار با `=` و مقدار پیش‌فرض اولیه.',
        en: 'Create variables with `var` and `:=`, update values with `=`, and understand starting values.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'متغیر یه اسم توی حافظه‌ست که یه مقدار رو توش نگه می‌داری تا بعداً بخونی یا عوضش کنی.',
          en: 'A variable is a named box in memory that holds a value you can read or update later.',
        },
        {
          fa: 'مثلاً توی یه فروشگاه آنلاین، اسم مشتری یا تعداد کالاهای سبد خرید رو توی متغیر نگه می‌داری تا هر وقت لازم شد آپدیت بشه.',
          en: 'In an online shop, you store the customer name or item count in variables so your program can update them as things happen.',
        },
        {
          fa: 'هر متغیر یه نوع (type) داره؛ مثلاً `string` برای متن و `int` برای عدد صحیح. توی Go می‌تونی با `var` و ذکر نوع بسازی، یا با `:=` بذاری Go خودش نوع رو از روی مقدار بفهمه.',
          en: 'Every variable has a type—like `string` for text or `int` for whole numbers. You can write `var` with an explicit type, or use `:=` so Go figures out the type from the value.',
        },
      ],
      syntaxTemplate: {
        code: `var name string = "Sara"
age := 25
var count int`,
        notes: [
          {
            token: 'var name string = "Sara"',
            explain: {
              fa: 'نوع متغیر رو خودت مشخص می‌کنی (`string`) و مقدار اولیه می‌دی. بیرون از `func main()` فقط `var` مجازه.',
              en: 'Declares the type explicitly and sets a starting value. Outside `func main()`, only `var` is allowed.',
            },
          },
          {
            token: 'age := 25',
            explain: {
              fa: 'راه کوتاه: هم می‌سازه و هم نوع رو از `25` (`int`) می‌فهمه. فقط داخل تابع کار می‌کنه.',
              en: 'Short form: declares and infers the type (`int`) from `25`. Works only inside functions.',
            },
          },
          {
            token: 'var count int',
            explain: {
              fa: 'بدون مقدار اولیه: Go خودش مقدار صفر می‌ذاره (`0` برای عدد، `""` برای متن، `false` برای بولی).',
              en: 'Without a value, Go assigns a safe default (`0` for numbers, `""` for text, `false` for booleans).',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-01-ex1',
          title: { fa: 'کوچیک‌ترین مثال با `var`', en: 'Smallest Variable Example' },
          description: {
            fa: 'ساخت یه متغیر متنی با `var` و چاپش.',
            en: 'Declare a text variable with `var` and print it.',
          },
          code: `package main

import "fmt"

func main() {
	var name string = "Sara"
	fmt.Println(name)
}`,
          expectedOutput: 'Sara',
          outputVerified: false,
        },
        {
          id: 'ch02-01-ex2',
          title: { fa: 'تعریف کوتاه با `:=`', en: 'Short Declaration with :=' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: لازم نیست نوع رو بنویسی؛ `:=` خودش از روی `25` می‌فهمه.',
            en: 'One new idea: `:=` skips writing the type and infers it from `25`.',
          },
          code: `package main

import "fmt"

func main() {
	age := 25
	fmt.Println(age)
}`,
          expectedOutput: '25',
          outputVerified: false,
        },
        {
          id: 'ch02-01-ex3',
          title: { fa: 'ساخت بدون مقدار و تغییر بعدی', en: 'Default Value & Reassignment' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: اول مقدار پیش‌فرض `0` می‌گیره و بعد با `=` عوض می‌شه.',
            en: 'One new idea: it starts at `0` and is updated later with `=`.',
          },
          code: `package main

import "fmt"

func main() {
	var count int
	fmt.Println(count)
	count = 5
	fmt.Println(count)
}`,
          expectedOutput: '0\n5',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مقایسهٔ `var` و `:=`', en: 'Comparing var and :=' },
        headers: [
          { fa: 'حالت', en: 'Case' },
          { fa: '`var`', en: '`var`' },
          { fa: '`:=`', en: '`:=`' },
        ],
        rows: [
          [
            { fa: 'داخل `func main()`', en: 'Inside `func main()`' },
            { fa: 'مجاز', en: 'Allowed' },
            { fa: 'مجاز', en: 'Allowed' },
          ],
          [
            { fa: 'بیرون از `func main()`', en: 'Outside `func main()`' },
            { fa: 'مجاز', en: 'Allowed' },
            { fa: 'غیرمجاز (خطا)', en: 'Error' },
          ],
          [
            { fa: 'بدون مقدار اولیه', en: 'No initial value' },
            { fa: 'مجاز (مقدار صفر می‌گیره)', en: 'Allowed (gets zero value)' },
            { fa: 'غیرمجاز', en: 'Not allowed' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'استفادهٔ دوباره از `:=` برای همون متغیر', en: 'Using := Twice for the Same Variable' },
          detail: {
            fa: 'علامت `:=` برای ساختن متغیر جدیده؛ برای عوض کردن مقدار قبلی باید `=` بذاری. علاوه‌بر این، توی Go اگه متغیری بسازی و ازش استفاده نکنی، خطا می‌گیری.',
            en: '`:=` creates a new variable, while `=` updates an existing one. Also, every variable you declare inside a function must be used.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tvar count int',
          explain: {
            fa: 'متغیر `count` با مقدار پیش‌فرض `0` ساخته می‌شه.',
            en: 'Creates `count` with the default value `0`.',
          },
        },
        {
          line: 8,
          code: '\tcount = 5',
          explain: {
            fa: 'با `=` مقدار `count` رو به `5` تغییر می‌دی.',
            en: 'Updates `count` to `5` using `=`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-01-1',
          prompt: {
            fa: 'توی `func main()` وقتی می‌خوای مقدار یه متغیر موجود رو عوض کنی چی می‌نویسی؟',
            en: 'How do you update a variable that already exists?',
          },
          options: [
            { fa: '`count = 10`', en: '`count = 10`' },
            { fa: '`count := 10`', en: '`count := 10`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`:=` برای ساختن متغیر جدیده؛ برای تغییر مقدار باید `=` بنویسی.',
            en: '`:=` is for creating new variables; `=` is for updating.',
          },
        },
        {
          id: 'q-02-01-2',
          prompt: {
            fa: 'وقتی `var score int` می‌نویسی و مقداری نمی‌دی، مقدار اولیه‌اش چیه؟',
            en: 'If you write `var score int` with no value, what does it start with?',
          },
          options: [
            { fa: '`0`', en: '`0`' },
            { fa: 'خطا می‌ده', en: 'It errors' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'Go به متغیرهای عددی بدون مقدار اولیه، `0` می‌ده.',
            en: 'Go gives uninitialized numbers a starting value of `0`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا برای تغییر مقدار `count` دوباره از `:=` استفاده شده و ارور می‌ده. درستش کن.',
          en: '`:=` was used again when updating `count`. Fix it so the code runs.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	count := 1
	count := 2
	fmt.Println(count)
}`,
        hint: {
          fa: 'خط دوم `:=` رو به `=` تبدیل کن.',
          en: 'Change the second `:=` to `=`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	count := 1
	count = 2
	fmt.Println(count)
}`,
      },
      task: {
        prompt: {
          fa: 'یه متغیر به اسم `city` با مقدار `"Shiraz"` و یه متغیر به اسم `year` با مقدار `2025` بساز و با یه `fmt.Println` چاپشون کن.',
          en: 'Create variables `city` (`"Shiraz"`) and `year` (`2025`), then print both on one line with `fmt.Println`.',
        },
        starterCode: `package main

import "fmt"

func main() {
	// متغیرهات رو این‌جا بساز
	fmt.Println()
}`,
        testCode: '',
        expectedStdout: 'Shiraz 2025',
        solutionCode: `package main

import "fmt"

func main() {
	city := "Shiraz"
	year := 2025
	fmt.Println(city, year)
}`,
        hint: {
          fa: 'بنویس `city := "Shiraz"` و `year := 2025`، بعد توی `fmt.Println(city, year)` چاپشون کن.',
          en: 'Declare `city := "Shiraz"` and `year := 2025`, then pass `city, year` to `fmt.Println`.',
        },
      },
    },
    {
      id: 'ch02-02',
      number: 6,
      chapterId: 'ch02',
      title: { fa: 'تعریف چند متغیر', en: 'Multiple Variables' },
      summary: {
        fa: 'تعریف چند متغیر توی یه خط یا توی یه بلوک `var ( ... )`.',
        en: 'Declare several variables on a single line or inside a `var ( ... )` block.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'توی Go می‌تونی چند تا متغیر رو توی یه خط و پشت‌سرهم تعریف کنی تا کدت کوتاه‌تر بشه.',
          en: 'Go lets you declare multiple variables on the same line so related definitions stay compact.',
        },
        {
          fa: 'مثلاً توی یه بازی می‌خوای هم‌زمان `score` و `lives` رو مقدار بدی، یا چند تا تنظیم سرور مثل `host` و `port` رو کنار هم بذاری.',
          en: 'In a game, you might set `score` and `lives` together, or group server settings like `host` and `port` in one block.',
        },
        {
          fa: 'اگه نوع رو بنویسی، همهٔ متغیرهای اون خط همون نوع رو می‌گیرن. اگه نوع رو ننویسی، هر متغیر می‌تونه نوع خودش رو داشته باشه.',
          en: 'If you write a type at the end, every variable on that line shares that type. If you leave the type out, each variable can hold a different kind of value.',
        },
      ],
      syntaxTemplate: {
        code: `var a, b int = 1, 2
name, level := "Ali", 3
var (
	host = "localhost"
	port = 8080
)`,
        notes: [
          {
            token: 'var a, b int = 1, 2',
            explain: {
              fa: 'هر دو متغیر از نوع `int` هستن و به ترتیب `1` و `2` می‌گیرن.',
              en: 'Both variables have type `int`, getting `1` and `2` in order.',
            },
          },
          {
            token: 'name, level := "Ali", 3',
            explain: {
              fa: 'چون نوع ننوشتی، `name` متن می‌شه و `level` عدد.',
              en: 'With no explicit type, `name` becomes text and `level` becomes a number.',
            },
          },
          {
            token: 'var ( ... )',
            explain: {
              fa: 'چند تا `var` رو مرتب توی یه بلوک زیر هم جمع می‌کنه.',
              en: 'Groups multiple `var` lines neatly in one block.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-02-ex1',
          title: { fa: 'چند متغیر هم‌نوع در یه خط', en: 'Same Type on One Line' },
          description: {
            fa: 'سه تا عدد توی یه خط تعریف می‌شن.',
            en: 'Declare three whole numbers in one line.',
          },
          code: `package main

import "fmt"

func main() {
	var a, b, c int = 1, 2, 3
	fmt.Println(a, b, c)
}`,
          expectedOutput: '1 2 3',
          outputVerified: false,
        },
        {
          id: 'ch02-02-ex2',
          title: { fa: 'نوع‌های متفاوت در یه خط', en: 'Mixed Values on One Line' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: بدون نوشتن نوع، متن و عدد کنار هم تعریف می‌شن.',
            en: 'One new idea: omit the type to declare text and a number together.',
          },
          code: `package main

import "fmt"

func main() {
	name, level := "Ali", 3
	fmt.Println(name, level)
}`,
          expectedOutput: 'Ali 3',
          outputVerified: false,
        },
        {
          id: 'ch02-02-ex3',
          title: { fa: 'بلوک گروهی `var ( ... )`', en: 'Grouped var Block' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: متغیرهای مرتبط رو زیر هم داخل پرانتز می‌ذاری.',
            en: 'One new idea: group related variables inside `var ( ... )`.',
          },
          code: `package main

import "fmt"

func main() {
	var (
		host  = "localhost"
		port  = 8080
		ready = true
	)
	fmt.Println(host, port, ready)
}`,
          expectedOutput: 'localhost 8080 true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'روش‌های تعریف چند متغیر', en: 'Ways to Declare Multiple Variables' },
        headers: [
          { fa: 'الگو', en: 'Pattern' },
          { fa: 'کاربرد', en: 'What It Does' },
        ],
        rows: [
          [
            { fa: '`var a, b int = 1, 2`', en: '`var a, b int = 1, 2`' },
            { fa: 'چند متغیر با یه نوع مشترک', en: 'Multiple variables sharing one type' },
          ],
          [
            { fa: '`a, b := 1, "hi"`', en: '`a, b := 1, "hi"`' },
            { fa: 'چند متغیر با نوع‌های جداگانه', en: 'Mixed values with separate types' },
          ],
          [
            { fa: '`var ( ... )`', en: '`var ( ... )`' },
            { fa: 'گروه‌بندی خوانای چند خط', en: 'Clean multi-line block' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تعداد نابرابر دو طرف', en: 'Count Mismatch' },
          detail: {
            fa: 'تعداد اسم‌های سمت چپ باید دقیقاً با تعداد مقدارهای سمت راست برابر باشه؛ وگرنه Go خطا می‌ده.',
            en: 'The number of variable names on the left must match the number of values on the right.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tname, level := "Ali", 3',
          explain: {
            fa: '`name` مقدار `"Ali"` و `level` مقدار `3` می‌گیره.',
            en: '`name` receives `"Ali"` and `level` receives `3`.',
          },
        },
        {
          line: 7,
          code: '\tfmt.Println(name, level)',
          explain: {
            fa: 'هر دو مقدار رو کنار هم چاپ می‌کنه.',
            en: 'Prints both values separated by a space.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-02-1',
          prompt: {
            fa: 'آیا توی `a, b := 5, "ok"` می‌تونی یه عدد و یه متن رو توی یه خط بسازی؟',
            en: 'Can `a, b := 5, "ok"` create a number and text on the same line?',
          },
          options: [
            { fa: 'بله، وقتی نوع ننویسی مجازه', en: 'Yes, when no explicit type is written' },
            { fa: 'نه، حتماً باید هم‌نوع باشن', en: 'No, they must always share one type' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'وقتی نوع رو نمی‌نویسی، Go نوع هر کدوم رو جدا از روی مقدارش تشخیص می‌ده.',
            en: 'Without a trailing type, Go infers each variable’s type separately.',
          },
        },
        {
          id: 'q-02-02-2',
          prompt: {
            fa: 'اشکال خط `x, y, z := 10, 20` چیه؟',
            en: 'What is wrong with `x, y, z := 10, 20`?',
          },
          options: [
            { fa: 'سمت چپ ۳ متغیر داره ولی سمت راست ۲ مقدار', en: '3 variables on the left, only 2 values on the right' },
            { fa: 'نباید از کاما استفاده کرد', en: 'Commas are not allowed' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'تعداد متغیرها و مقدارها باید یکی باشه.',
            en: 'Counts on both sides must match.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'سه تا متغیر سمت چپ هستن ولی فقط دو تا مقدار داریم. یه مقدار سوم اضافه کن.',
          en: 'Three variables are on the left, but only two values on the right. Add a third value.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	a, b, c := 10, 20
	fmt.Println(a, b, c)
}`,
        hint: {
          fa: 'آخر خط انتساب بنویس `, 30`.',
          en: 'Add `, 30` at the end of the `:=` line.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	a, b, c := 10, 20, 30
	fmt.Println(a, b, c)
}`,
      },
      task: {
        prompt: {
          fa: 'توی یه خط، `x` رو برابر `4` و `y` رو برابر `9` بذار و با `fmt.Println` چاپشون کن.',
          en: 'Declare `x` as `4` and `y` as `9` on one line, then print them.',
        },
        starterCode: `package main

import "fmt"

func main() {
	// x و y رو توی یه خط بساز
	fmt.Println()
}`,
        testCode: '',
        expectedStdout: '4 9',
        solutionCode: `package main

import "fmt"

func main() {
	x, y := 4, 9
	fmt.Println(x, y)
}`,
        hint: {
          fa: 'بنویس `x, y := 4, 9` و بعد `fmt.Println(x, y)`.',
          en: 'Write `x, y := 4, 9` and then `fmt.Println(x, y)`.',
        },
      },
    },
    {
      id: 'ch02-03',
      number: 7,
      chapterId: 'ch02',
      title: { fa: 'قوانین نام‌گذاری', en: 'Naming Rules' },
      summary: {
        fa: 'اسم‌های مجاز در Go، حساسیت به حروف بزرگ و کوچک، و سبک `camelCase`.',
        en: 'Valid identifier rules, case sensitivity, and Go naming style (`camelCase`).',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'اسم متغیر توی Go باید از چند تا قانون ساده پیروی کنه تا هم معتبر باشه و هم خوانا بمونه.',
          en: 'Variable names in Go follow a few strict rules so your code stays valid and easy to read.',
        },
        {
          fa: 'وقتی اسم متغیرت جای `x1` باشه `itemPrice`، هفتهٔ دیگه که برمی‌گردی سراغ کد توی یک ثانیه می‌فهمی اون عدد چیه.',
          en: 'Naming a value `itemPrice` instead of `x1` tells you what it means immediately when you read your code days later.',
        },
        {
          fa: 'اسم‌ها باید با حرف انگلیسی یا `_` شروع بشن، هیچ‌وقت با عدد شروع نشن، فاصله نداشته باشن، و کلمهٔ رزروشدهٔ Go (مثل `var` یا `func`) نباشن.',
          en: 'Names must start with a letter or `_`, never a digit, contain no spaces, and cannot be a Go keyword like `var` or `func`.',
        },
      ],
      syntaxTemplate: {
        code: `userName := "Nima"   // camelCase
UserName := "Ali"    // PascalCase (متغیرِ جدا)
// 1user := "bad"    // خطا: با عدد شروع شده`,
        notes: [
          {
            token: 'حرف یا _ در ابتدا',
            explain: {
              fa: 'اول اسم فقط حرف یا `_` مجازه؛ بعدش می‌تونه عدد هم داشته باشه مثل `item2`.',
              en: 'Start with a letter or `_`; digits are fine after the first character (like `item2`).',
            },
          },
          {
            token: 'camelCase',
            explain: {
              fa: 'برای اسم‌های چندکلمه‌ای توی Go کلمهٔ اول کوچیک و بقیه با حرف بزرگ نوشته می‌شن: `maxScore`.',
              en: 'For multi-word local names, lowercase the first word and capitalize the rest: `maxScore`.',
            },
          },
          {
            token: 'حساس به حروف',
            explain: {
              fa: '`item` و `Item` دو تا متغیر کاملاً جدا هستن.',
              en: '`item` and `Item` are two completely separate variables.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-03-ex1',
          title: { fa: 'یه اسم واضح و استاندارد', en: 'Clear camelCase Name' },
          description: {
            fa: 'شروع با حرف کوچیک و بزرگ کردن کلمهٔ دوم.',
            en: 'Lowercase first word, uppercase second word.',
          },
          code: `package main

import "fmt"

func main() {
	userName := "Nima"
	fmt.Println(userName)
}`,
          expectedOutput: 'Nima',
          outputVerified: false,
        },
        {
          id: 'ch02-03-ex2',
          title: { fa: 'فرق حروف کوچیک و بزرگ', en: 'Case Sensitivity' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `item` و `Item` توی Go دو تا متغیر جدان.',
            en: 'One new idea: `item` and `Item` are different variables.',
          },
          code: `package main

import "fmt"

func main() {
	item := "tea"
	Item := "coffee"
	fmt.Println(item, Item)
}`,
          expectedOutput: 'tea coffee',
          outputVerified: false,
        },
        {
          id: 'ch02-03-ex3',
          title: { fa: 'مخفف‌ها توی اسم', en: 'Short Initials in Names' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: توی Go مخفف‌هایی مثل `ID` یا `URL` رو یکدست با حروف بزرگ می‌نویسن.',
            en: 'One new idea: Go keeps short initials like `ID` or `URL` all-uppercase.',
          },
          code: `package main

import "fmt"

func main() {
	maxScore := 100
	userID := 42
	fmt.Println(maxScore, userID)
}`,
          expectedOutput: '100 42',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'درست و غلط نام‌گذاری در Go', en: 'Valid vs Invalid Names' },
        headers: [
          { fa: 'اسم', en: 'Name' },
          { fa: 'وضعیت', en: 'Status' },
        ],
        rows: [
          [
            { fa: '`firstName` / `userID`', en: '`firstName` / `userID`' },
            { fa: 'درست و مرسوم در Go', en: 'Valid and idiomatic' },
          ],
          [
            { fa: '`item2` / `_temp`', en: '`item2` / `_temp`' },
            { fa: 'مجاز', en: 'Valid' },
          ],
          [
            { fa: '`2fast` / `my name`', en: '`2fast` / `my name`' },
            { fa: 'غلط (خطا می‌ده)', en: 'Invalid (compile error)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'شروع اسم با عدد یا گذاشتن فاصله', en: 'Starting with a Digit or Space' },
          detail: {
            fa: 'اسمی مثل `1stPlace` یا `user name` توی Go مجاز نیست و همون لحظه خطا می‌ده.',
            en: 'Names like `1stPlace` or `user name` are not allowed and will fail immediately.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\titem := "tea"',
          explain: {
            fa: 'متغیر اول با `i` کوچیک.',
            en: 'First variable starting with lowercase `i`.',
          },
        },
        {
          line: 7,
          code: '\tItem := "coffee"',
          explain: {
            fa: 'متغیر دوم با `I` بزرگ که کاملاً از اولی جداست.',
            en: 'Second variable starting with uppercase `I`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-03-1',
          prompt: {
            fa: 'کدوم اسم توی Go مجازه؟',
            en: 'Which variable name is valid in Go?',
          },
          options: [
            { fa: '`score2`', en: '`score2`' },
            { fa: '`2score`', en: '`2score`' },
            { fa: '`user score`', en: '`user score`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عدد فقط می‌تونه بعد از حرف اول بیاد و فاصله اصلاً مجاز نیست.',
            en: 'Digits are allowed only after the first character, and spaces are never allowed.',
          },
        },
        {
          id: 'q-02-03-2',
          prompt: {
            fa: 'توی Go کدوم سبک نام‌گذاری مرسوم‌تره؟',
            en: 'Which style is standard for multi-word Go variables?',
          },
          options: [
            { fa: '`userName` (`camelCase`)', en: '`userName` (`camelCase`)' },
            { fa: '`user_name` (`snake_case`)', en: '`user_name` (`snake_case`)' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'Go از `camelCase` استفاده می‌کنه، نه خط زیر.',
            en: 'Go prefers `camelCase` instead of underscores.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اسم متغیر با عدد شروع شده و خطا می‌ده. اسمش رو به یه اسم مجاز تغییر بده.',
          en: 'The variable name starts with a digit. Rename it so the code runs.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	1stPlace := "Gold"
	fmt.Println(1stPlace)
}`,
        hint: {
          fa: 'هر دو جای `1stPlace` رو بکن `firstPlace`.',
          en: 'Rename `1stPlace` to `firstPlace`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	firstPlace := "Gold"
	fmt.Println(firstPlace)
}`,
      },
      task: {
        prompt: {
          fa: 'اسم غیرمجاز `2ndScore` رو به `secondScore` درست کن تا عدد `85` چاپ شه.',
          en: 'Fix the invalid name `2ndScore` to `secondScore` so `85` prints.',
        },
        starterCode: `package main

import "fmt"

func main() {
	2ndScore := 85
	fmt.Println(2ndScore)
}`,
        testCode: '',
        expectedStdout: '85',
        solutionCode: `package main

import "fmt"

func main() {
	secondScore := 85
	fmt.Println(secondScore)
}`,
        hint: {
          fa: 'به جای `2ndScore` بنویس `secondScore`.',
          en: 'Replace `2ndScore` with `secondScore`.',
        },
      },
    },
    {
      id: 'ch02-04',
      number: 8,
      chapterId: 'ch02',
      title: { fa: 'ثابت‌ها (Constants)', en: 'Constants' },
      summary: {
        fa: 'ساخت مقدارهای ثابت با `const` که بعد از تعریف هیچ‌وقت عوض نمی‌شن.',
        en: 'Create read-only values with `const` that cannot change after you define them.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'ثابت (`const`) یه اسمه که مقدارش همیشه ثابت می‌مونه و اصلاً قابل تغییر نیست.',
          en: 'A constant (`const`) is a named value that stays fixed and cannot be changed later.',
        },
        {
          fa: 'مثلاً عدد پی (`3.14`) یا تعداد روزهای هفته (`7`) نباید هیچ‌جای برنامه اشتباهی عوض بشن؛ برای همین با `const` تعریفشون می‌کنی.',
          en: 'Values like `Pi = 3.14` or `DaysInWeek = 7` should never accidentally change—so you declare them with `const`.',
        },
        {
          fa: 'می‌تونی نوع ثابت رو ننویسی تا Go خودش بفهمه، یا نوع رو صریح بذاری، یا چند تا ثابت رو داخل یه بلوک `const ( ... )` جمع کنی.',
          en: 'You can declare a `const` with or without a type, or group several constants together inside `const ( ... )`.',
        },
      ],
      syntaxTemplate: {
        code: `const Pi = 3.14
const Year int = 2025
const (
	AppName  = "GoApp"
	MaxUsers = 100
)`,
        notes: [
          {
            token: 'const Pi = 3.14',
            explain: {
              fa: 'مقدار ثابت بدون نوشتن نوع؛ دیگه نمی‌تونی `Pi = 3` بنویسی.',
              en: 'Untyped constant; you cannot reassign `Pi` later.',
            },
          },
          {
            token: 'const Year int = 2025',
            explain: {
              fa: 'مقدار ثابت با نوع مشخصِ `int`.',
              en: 'Typed constant locked to `int`.',
            },
          },
          {
            token: 'const ( ... )',
            explain: {
              fa: 'چند تا ثابت رو مرتب زیر هم داخل یه بلوک می‌ذاره.',
              en: 'Groups multiple constants in one block.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-04-ex1',
          title: { fa: 'ساده‌ترین ثابت', en: 'Simplest Constant' },
          description: {
            fa: 'تعریف یه ثابت و چاپ کردنش.',
            en: 'Define a constant and print it.',
          },
          code: `package main

import "fmt"

func main() {
	const Pi = 3.14
	fmt.Println(Pi)
}`,
          expectedOutput: '3.14',
          outputVerified: false,
        },
        {
          id: 'ch02-04-ex2',
          title: { fa: 'ثابت با نوع مشخص', en: 'Typed Constant' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: می‌تونی نوع (`int`) رو هم کنار اسم بنویسی.',
            en: 'One new idea: specify the type (`int`) right after the name.',
          },
          code: `package main

import "fmt"

func main() {
	const Year int = 2025
	fmt.Println(Year)
}`,
          expectedOutput: '2025',
          outputVerified: false,
        },
        {
          id: 'ch02-04-ex3',
          title: { fa: 'بلوک `const ( ... )`', en: 'Grouped Constants' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: چند تا ثابت رو داخل یه پرانتز زیر هم جمع کن.',
            en: 'One new idea: group multiple constants in one `const ( ... )` block.',
          },
          code: `package main

import "fmt"

func main() {
	const (
		AppName  = "GoApp"
		MaxUsers = 100
	)
	fmt.Println(AppName, MaxUsers)
}`,
          expectedOutput: 'GoApp 100',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'فرق `var` و `const`', en: 'var vs const' },
        headers: [
          { fa: 'ویژگی', en: 'Feature' },
          { fa: '`var`', en: '`var`' },
          { fa: '`const`', en: '`const`' },
        ],
        rows: [
          [
            { fa: 'تغییر مقدار بعدی', en: 'Can change later?' },
            { fa: 'بله', en: 'Yes' },
            { fa: 'خیر (همیشه ثابته)', en: 'No (read-only)' },
          ],
          [
            { fa: 'ساخت با `:=`', en: 'Can use `:=`?' },
            { fa: 'بله', en: 'Yes' },
            { fa: 'خیر (فقط با `const`)', en: 'No (must use `const`)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تلاش برای عوض کردن مقدار `const`', en: 'Trying to Reassign a const' },
          detail: {
            fa: 'ثابت‌ها فقط یک بار موقع تعریف مقدار می‌گیرن. اگه بعداً بنویسی `limit = 20`، Go خطا می‌ده. اگه قراره عوض بشه، از `var` استفاده کن.',
            en: 'Constants cannot be reassigned later. If a value needs to change, declare it with `var` instead.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tconst (',
          explain: {
            fa: 'شروع بلوک تعریف چند ثابت.',
            en: 'Starts a grouped constant block.',
          },
        },
        {
          line: 7,
          code: '\t\tAppName  = "GoApp"',
          explain: {
            fa: 'اولین ثابت متنی.',
            en: 'First string constant.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-04-1',
          prompt: {
            fa: 'اگه روی یه مقدار که با `const` ساختی دوباره با `=` مقدار جدید بریزی چی می‌شه؟',
            en: 'What happens if you try to assign a new value to a `const`?',
          },
          options: [
            { fa: 'Go خطا می‌ده و اجرا نمی‌شه', en: 'Go gives an error and refuses to run' },
            { fa: 'مقدارش عوض می‌شه', en: 'Its value updates' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'مقدار `const` بعد از تعریف هیچ‌وقت قابل تغییر نیست.',
            en: 'A `const` is read-only after declaration.',
          },
        },
        {
          id: 'q-02-04-2',
          prompt: {
            fa: 'برای ساختن ثابت می‌تونی از `:=` استفاده کنی؟',
            en: 'Can you declare a constant using `:=`?',
          },
          options: [
            { fa: 'خیر، فقط باید `const` بنویسی', en: 'No, you must use `const`' },
            { fa: 'بله، فرقی نداره', en: 'Yes, it works too' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`:=` همیشه متغیر (`var`) می‌سازه، نه ثابت.',
            en: '`:=` always creates a variable, never a constant.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'روی ثابت `limit` مقدار جدید ریخته شده و خطا داده. چون قراره عوض بشه، با `var` تعریفش کن.',
          en: 'A `const` cannot be reassigned. Change `const` to `var` so `limit` can update.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	const limit = 10
	limit = 20
	fmt.Println(limit)
}`,
        hint: {
          fa: 'به جای `const limit = 10` بنویس `var limit = 10`.',
          en: 'Replace `const limit = 10` with `var limit = 10`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	var limit = 10
	limit = 20
	fmt.Println(limit)
}`,
      },
      task: {
        prompt: {
          fa: 'داخل بلوک `const ( ... )` ثابت `App = "GoGuide"` و `Version = 1` رو بساز و چاپشون کن.',
          en: 'Inside a `const ( ... )` block, define `App = "GoGuide"` and `Version = 1`, then print them.',
        },
        starterCode: `package main

import "fmt"

func main() {
	const (
		// ثابت‌ها رو این‌جا بذار
	)
	fmt.Println(App, Version)
}`,
        testCode: '',
        expectedStdout: 'GoGuide 1',
        solutionCode: `package main

import "fmt"

func main() {
	const (
		App     = "GoGuide"
		Version = 1
	)
	fmt.Println(App, Version)
}`,
        hint: {
          fa: 'توی پرانتزهای `const` بنویس `App = "GoGuide"` و خط بعدش `Version = 1`.',
          en: 'Put `App = "GoGuide"` and `Version = 1` inside `const ( ... )`.',
        },
      },
    },
    {
      id: 'ch02-05',
      number: 9,
      chapterId: 'ch02',
      title: { fa: 'توابع خروجی', en: 'Output Functions' },
      summary: {
        fa: 'فرق `fmt.Print` و `fmt.Println` و آشنایی با `fmt.Printf`.',
        en: 'Compare `fmt.Print`, `fmt.Println`, and `fmt.Printf` for printing output.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'بستهٔ `fmt` سه تا دستور اصلی برای چاپ روی صفحه داره: `fmt.Print`، `fmt.Println` و `fmt.Printf`.',
          en: 'The `fmt` package gives you three printing functions: `fmt.Print`, `fmt.Println`, and `fmt.Printf`.',
        },
        {
          fa: 'اگه بخوای چند تا تیکه متن پشت‌سرهم روی یه خط بیفتن از `Print` استفاده می‌کنی، اگه بخوای هر پیام خط خودش رو داشته باشه از `Println`، و اگه بخوای متغیرها رو وسط یه جملهٔ مرتب بذاری از `Printf`.',
          en: 'Use `Print` to keep items on one line, `Println` to end with a new line, and `Printf` to plug variables cleanly into a sentence template.',
        },
        {
          fa: '`Println` بین مقدارها فاصله و آخر خط `\\n` می‌ذاره. اما `Print` و `Printf` خودکار به خط جدید نمی‌رن؛ باید خودت `\\n` بذاری.',
          en: '`Println` adds spaces between arguments and a newline at the end. `Print` and `Printf` do not add a newline unless you include `\\n`.',
        },
      ],
      syntaxTemplate: {
        code: `fmt.Print("Hello ")
fmt.Println("World")
fmt.Printf("Age: %v\\n", 22)`,
        notes: [
          {
            token: 'fmt.Print(...)',
            explain: {
              fa: 'بدون رفتن به خط بعد چاپ می‌کنه. فقط بین دو مقدار غیرمتنی فاصله می‌ذاره.',
              en: 'Prints without a newline. Only adds a space between two non-string values.',
            },
          },
          {
            token: 'fmt.Println(...)',
            explain: {
              fa: 'بین همهٔ مقدارها یه فاصله می‌ذاره و تهش می‌ره خط بعد.',
              en: 'Adds a space between every argument and appends a newline.',
            },
          },
          {
            token: 'fmt.Printf("...", val)',
            explain: {
              fa: 'جاهایی که `%v` گذاشتی رو با مقدار متغیرها پر می‌کنه. خط جدید خودکار نداره.',
              en: 'Replaces `%v` placeholders with your values. Does not add a newline automatically.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-05-ex1',
          title: { fa: 'چسباندن با `fmt.Print`', en: 'Staying on One Line with Print' },
          description: {
            fa: 'دو تا `fmt.Print` پشت‌سرهم خروجی رو توی یه خط چاپ می‌کنن.',
            en: 'Two `fmt.Print` calls print on the same line.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Print("Hello ")
	fmt.Print("Go")
}`,
          expectedOutput: 'Hello Go',
          outputVerified: false,
        },
        {
          id: 'ch02-05-ex2',
          title: { fa: 'فرق فاصله‌گذاری `Print` و `Println`', en: 'Spacing in Print vs Println' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `Print` بین متن‌ها فاصله نمی‌ذاره، اما بین عددها می‌ذاره.',
            en: 'One new idea: `Print` adds spaces between numbers, not strings; `Println` always adds spaces.',
          },
          code: `package main

import "fmt"

func main() {
	fmt.Print("A", "B", "\\n")
	fmt.Print(10, 20, "\\n")
	fmt.Println("A", "B")
}`,
          expectedOutput: 'AB\n10 20\nA B',
          outputVerified: false,
        },
        {
          id: 'ch02-05-ex3',
          title: { fa: 'جاگذاری داخل جمله با `Printf`', en: 'Sentence Templates with Printf' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: با `%v` مقدار متغیرها رو مستقیم وسط جمله می‌ذاری.',
            en: 'One new idea: use `%v` inside `fmt.Printf` to plug values into a sentence.',
          },
          code: `package main

import "fmt"

func main() {
	name := "Mina"
	age := 22
	fmt.Printf("Name: %v, Age: %v\\n", name, age)
}`,
          expectedOutput: 'Name: Mina, Age: 22',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مقایسهٔ توابع چاپ', en: 'Output Functions Compared' },
        headers: [
          { fa: 'تابع', en: 'Function' },
          { fa: 'فاصله بین مقدارها', en: 'Spaces' },
          { fa: 'خط جدید در انتها', en: 'Newline' },
        ],
        rows: [
          [
            { fa: '`fmt.Print`', en: '`fmt.Print`' },
            { fa: 'فقط بین مقدارهای غیرمتنی', en: 'Only between non-strings' },
            { fa: 'نداره (با `\\n`)', en: 'No (add `\\n`)' },
          ],
          [
            { fa: '`fmt.Println`', en: '`fmt.Println`' },
            { fa: 'همیشه داره', en: 'Always' },
            { fa: 'همیشه داره', en: 'Always' },
          ],
          [
            { fa: '`fmt.Printf`', en: '`fmt.Printf`' },
            { fa: 'طبق الگوی خودت', en: 'Controlled by template' },
            { fa: 'نداره (با `\\n`)', en: 'No (add `\\n`)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'یادت بره ته `Print` یا `Printf` خط جدید بذاری', en: 'Forgetting \\n in Print and Printf' },
          detail: {
            fa: 'اگه `\\n` نذاری، خط بعدی به انتهای خط قبلی می‌چسبه (`Line 1Line 2`). وقتی هر خط جدا می‌خوای یا `Println` بزن یا `\\n` بذار.',
            en: 'Without `\\n`, the next print sticks right onto the same line (`Line 1Line 2`).',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tfmt.Print("A", "B", "\\n")',
          explain: {
            fa: 'چون هر دو متن هستن، به هم می‌چسبن و `AB` چاپ می‌شه.',
            en: 'Two strings stick together as `AB`, then `\\n` ends the line.',
          },
        },
        {
          line: 8,
          code: '\tfmt.Println("A", "B")',
          explain: {
            fa: '`Println` خودش فاصله می‌ذاره و `A B` چاپ می‌کنه.',
            en: '`Println` adds a space automatically (`A B`).',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-05-1',
          prompt: {
            fa: 'خروجی `fmt.Print("Hi", "Go")` چیه؟',
            en: 'What does `fmt.Print("Hi", "Go")` print?',
          },
          options: [
            { fa: '`HiGo`', en: '`HiGo`' },
            { fa: '`Hi Go`', en: '`Hi Go`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`Print` بین دو تا متن فاصله نمی‌ذاره؛ برای فاصله یا باید توی متن بذاری یا از `Println` استفاده کنی.',
            en: '`Print` does not insert a space between strings.',
          },
        },
        {
          id: 'q-02-05-2',
          prompt: {
            fa: 'کدوم تابع خودکار آخر خروجی به خط جدید می‌ره؟',
            en: 'Which function automatically adds a newline at the end?',
          },
          options: [
            { fa: '`fmt.Println`', en: '`fmt.Println`' },
            { fa: '`fmt.Printf`', en: '`fmt.Printf`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'فقط `Println` به‌طور خودکار `\\n` آخرش می‌ذاره.',
            en: 'Only `Println` appends a newline automatically.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'هر دو پیام توی یه خط چسبیدن (`Line 1Line 2`). کاری کن توی دو خط جدا چاپ بشن.',
          en: 'Both strings stuck together on one line (`Line 1Line 2`). Print them on separate lines.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	fmt.Print("Line 1")
	fmt.Print("Line 2")
}`,
        hint: {
          fa: '`Print` ها رو عوض کن به `Println`.',
          en: 'Switch `fmt.Print` to `fmt.Println`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	fmt.Println("Line 1")
	fmt.Println("Line 2")
}`,
      },
      task: {
        prompt: {
          fa: 'با `fmt.Print` و `fmt.Println` دقیقاً این دو خط رو چاپ کن: خط اول `Go!` و خط دوم `Ready 1`.',
          en: 'Use `fmt.Print` and `fmt.Println` to print two lines: `Go!` on line 1 and `Ready 1` on line 2.',
        },
        starterCode: `package main

import "fmt"

func main() {
	fmt.Print("Go")
	// ادامه رو کامل کن
}`,
        testCode: '',
        expectedStdout: 'Go!\nReady 1',
        solutionCode: `package main

import "fmt"

func main() {
	fmt.Print("Go", "!\\n")
	fmt.Println("Ready", 1)
}`,
        hint: {
          fa: 'توی `fmt.Print("Go", "!\\n")` علامت تعجب و خط جدید رو بذار و بعد `fmt.Println("Ready", 1)` بزن.',
          en: 'Use `fmt.Print("Go", "!\\n")` followed by `fmt.Println("Ready", 1)`.',
        },
      },
    },
    {
      id: 'ch02-06',
      number: 10,
      chapterId: 'ch02',
      title: { fa: 'فرمت‌دهی خروجی (Formatting Verbs)', en: 'Formatting Verbs' },
      summary: {
        fa: 'همهٔ نشانه‌های `Printf` برای نمایش نوع، عدد صحیح، متن، بولی و اعشار.',
        en: 'All `Printf` verbs for general values, integers, strings, booleans, and floats.',
      },
      minutes: 7,
      paragraphs: [
        {
          fa: 'نشانه‌های `Printf` (که بهشون verb می‌گن) با `%` شروع می‌شن و دقیقاً به Go می‌گن هر مقدار رو چه شکلی چاپ کنه.',
          en: 'Formatting verbs start with `%` and tell `fmt.Printf` exactly how to display each value.',
        },
        {
          fa: 'مثلاً شاید بخوای قیمت رو دقیقاً با دو رقم اعشار (`3.50`) بنویسی، یا یه شمارهٔ فاکتور رو چهاررقمی با صفرِ اول (`0007`) نشون بدی، یا فقط نوع یه متغیر رو ببینی.',
          en: 'You might want prices with two decimals (`3.50`), invoice numbers padded with zeros (`0007`), or a quick look at a variable’s Go type.',
        },
        {
          fa: 'این نشونه‌ها ۵ دسته هستن: عمومی (`%v`، `%#v`، `%T`، `%%`)، عدد صحیح (`%b`، `%d`، `%+d`، `%o`، `%O`، `%x`، `%X`، `%#x`، `%4d`، `%-4d`، `%04d`)، متن (`%s`، `%q`، `%8s`، `%-8s`، `%x`، `"% x"`)، بولی (`%t`) و اعشاری (`%e`، `%f`، `%.2f`، `%6.2f`، `%g`).',
          en: 'They fall into five groups: general (`%v`, `%#v`, `%T`, `%%`), integers (`%b`, `%d`, `%+d`, `%o`, `%O`, `%x`, `%X`, `%#x`, `%4d`, `%-4d`, `%04d`), strings (`%s`, `%q`, `%8s`, `%-8s`, `%x`, `"% x"`), booleans (`%t`), and floats (`%e`, `%f`, `%.2f`, `%6.2f`, `%g`).',
        },
      ],
      syntaxTemplate: {
        code: `fmt.Printf("%v %T 100%%\\n", msg, num)
fmt.Printf("%04d %+d %#x\\n", 15, 15, 15)
fmt.Printf("%q %-8s %.2f\\n", "Hi", "Go", 3.141)`,
        notes: [
          {
            token: '%v / %#v / %T / %%',
            explain: {
              fa: '`%v` مقدار معمولی، `%#v` شکل Go همراه کوتیشن، `%T` نوع متغیر و `%%` خودِ علامت `%` رو چاپ می‌کنه.',
              en: '`%v` prints default format, `%#v` Go syntax, `%T` the type, and `%%` a literal `%`.',
            },
          },
          {
            token: '%b / %d / %+d / %o / %O / %x / %X / %#x',
            explain: {
              fa: 'دودویی (`%b`)، مبنای ده (`%d` و با علامت `%+d`)، مبنای هشت (`%o` و با پیشوند `%O`) و هگز (`%x`، `%X` و `%#x`).',
              en: 'Binary (`%b`), base 10 (`%d`, `%+d`), base 8 (`%o`, `%O`), and hex (`%x`, `%X`, `%#x`).',
            },
          },
          {
            token: '%4d / %-4d / %04d / %8s / %-8s',
            explain: {
              fa: 'تنظیم عرض ۴ یا ۸ کاراکتر: راست‌چین، چپ‌چین با `-`، یا پرکردن جای خالی با صفر (`%04d`).',
              en: 'Pad to width 4 or 8: right-aligned, left-aligned with `-`, or zero-padded (`%04d`).',
            },
          },
          {
            token: '%s / %q / %x / "% x" / %t / %e / %f / %.2f / %6.2f / %g',
            explain: {
              fa: 'متن (`%s`، کوتیشن‌دار `%q`، هگز بایت‌ها `%x` و `% x`)، بولی (`%t`) و اعشار (`%e` علمی، `%f` عادی، `%.2f` دو رقم، `%6.2f` عرض ۶ و `%g` کوتاه).',
              en: 'Strings (`%s`, `%q`, byte hex `%x` / `% x`), booleans (`%t`), and floats (`%e` scientific, `%f`, `%.2f`, `%6.2f`, `%g`).',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch02-06-ex1',
          title: { fa: 'نشونه‌های عمومی: `%v`، `%#v`، `%T` و `%%`', en: 'General Verbs: %v, %#v, %T, %%' },
          description: {
            fa: 'نمایش مقدار، شکل Go، نوع و علامت درصد واقعی.',
            en: 'Print default value, Go syntax, type name, and a literal percent sign.',
          },
          code: `package main

import "fmt"

func main() {
	msg := "Go"
	num := 15
	fmt.Printf("%v | %#v | %T | 100%%\\n", msg, msg, num)
}`,
          expectedOutput: 'Go | "Go" | int | 100%',
          outputVerified: false,
        },
        {
          id: 'ch02-06-ex2',
          title: { fa: 'نشونه‌های عدد صحیح و عرض ستون', en: 'Integer Bases & Padding' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: نمایش یک عدد توی مبناهای مختلف و ترازکردن با فاصله یا صفر.',
            en: 'One new idea: format one integer across bases (`%b`, `%o`, `%O`, `%x`, `%X`, `%#x`) and widths (`%4d`, `%-4d`, `%04d`).',
          },
          code: `package main

import "fmt"

func main() {
	n := 15
	fmt.Printf("%b %d %+d %o %O %x %X %#x\\n", n, n, n, n, n, n, n, n)
	fmt.Printf("|%4d|%-4d|%04d|\\n", n, n, n)
}`,
          expectedOutput: '1111 15 +15 17 0o17 f F 0xf\n|  15|15  |0015|',
          outputVerified: false,
        },
        {
          id: 'ch02-06-ex3',
          title: { fa: 'نشونه‌های متن، بولی و اعشار', en: 'String, Boolean & Float Verbs' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: فرمت‌دهی متن (`%s`، `%q`، `%8s`، `%-8s`، `%x`، `% x`)، بولی (`%t`) و اعشار (`%e`، `%f`، `%.2f`، `%6.2f`، `%g`).',
            en: 'One new idea: combine string, boolean (`%t`), and floating-point verbs in `Printf`.',
          },
          code: `package main

import "fmt"

func main() {
	txt := "Hello"
	flag := true
	pi := 3.141
	fmt.Printf("%s | %q | |%8s|%-8s| | %x | % x\\n", txt, txt, txt, txt, txt, txt)
	fmt.Printf("%t | %e | %f | %.2f | |%6.2f| | %g\\n", flag, pi, pi, pi, pi, pi)
}`,
          expectedOutput:
            'Hello | "Hello" | |   Hello|Hello   | | 48656c6c6f | 48 65 6c 6c 6f\ntrue | 3.141000e+00 | 3.141000 | 3.14 | |  3.14| | 3.141',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مرجع کامل Formatting Verbs', en: 'Complete Formatting Verbs Reference' },
        headers: [
          { fa: 'نشانه', en: 'Verb' },
          { fa: 'کاربرد', en: 'Meaning' },
        ],
        rows: [
          [
            { fa: '`%v` / `%#v` / `%T` / `%%`', en: '`%v` / `%#v` / `%T` / `%%`' },
            { fa: 'مقدار / شکل Go / نوع / درصد واقعی', en: 'Value / Go syntax / Type / Literal %' },
          ],
          [
            { fa: '`%b` / `%d` / `%+d`', en: '`%b` / `%d` / `%+d`' },
            { fa: 'دودویی / مبنای ۱۰ / مبنای ۱۰ با علامت `+`', en: 'Binary / Base 10 / Base 10 with sign' },
          ],
          [
            { fa: '`%o` / `%O`', en: '`%o` / `%O`' },
            { fa: 'مبنای ۸ / مبنای ۸ با پیشوند `0o`', en: 'Base 8 / Base 8 with `0o` prefix' },
          ],
          [
            { fa: '`%x` / `%X` / `%#x`', en: '`%x` / `%X` / `%#x`' },
            { fa: 'هگز کوچیک / بزرگ / با پیشوند `0x`', en: 'Hex lowercase / uppercase / `0x` prefix' },
          ],
          [
            { fa: '`%4d` / `%-4d` / `%04d`', en: '`%4d` / `%-4d` / `%04d`' },
            { fa: 'عرض ۴ راست‌چین / چپ‌چین / با صفر', en: 'Width 4 right / left / zero-padded' },
          ],
          [
            { fa: '`%s` / `%q` / `%8s` / `%-8s`', en: '`%s` / `%q` / `%8s` / `%-8s`' },
            { fa: 'متن / با کوتیشن / عرض ۸ راست / عرض ۸ چپ', en: 'String / Quoted / Width 8 right / left' },
          ],
          [
            { fa: '`%x` / `"% x"` (روی متن)', en: '`%x` / `"% x"` (string)' },
            { fa: 'هگز بایت‌های متن / هگز با فاصله', en: 'String hex bytes / hex with spaces' },
          ],
          [
            { fa: '`%t`', en: '`%t`' },
            { fa: 'مقدار بولی (`true` یا `false`)', en: 'Boolean (`true` or `false`)' },
          ],
          [
            { fa: '`%e` / `%f` / `%.2f` / `%6.2f` / `%g`', en: '`%e` / `%f` / `%.2f` / `%6.2f` / `%g`' },
            { fa: 'علمی / ۶ اعشار / ۲ اعشار / عرض ۶ / کوتاه', en: 'Scientific / 6 dec / 2 dec / width 6 / compact' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن `%` تکی به جای `%%`', en: 'Single % Instead of %%' },
          detail: {
            fa: 'اگه وسط `fmt.Printf` بخوای خودِ علامت درصد چاپ بشه، باید دو بار بنویسی (`%%`). یک `%` تنها خروجی رو به‌هم می‌ریزه.',
            en: 'Inside `fmt.Printf`, always write `%%` for a literal percent sign—a single `%` treats the next character as a verb.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tfmt.Printf("|%4d|%-4d|%04d|\\n", n, n, n)',
          explain: {
            fa: '`15` رو به ترتیب راست‌چین، چپ‌چین و صفرپرشده در عرض ۴ چاپ می‌کنه.',
            en: 'Prints `15` right-padded, left-padded, and zero-padded to width 4.',
          },
        },
        {
          line: 10,
          code: '\tfmt.Printf("%t | %e | %f | %.2f | |%6.2f| | %g\\n", ...)',
          explain: {
            fa: 'مقدار بولی و عدد اعشاری رو با ۵ قالب مختلف چاپ می‌کنه.',
            en: 'Formats a boolean and a float using five different verbs.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-02-06-1',
          prompt: {
            fa: 'کدوم نشونه عدد `7` رو به شکل `0007` چاپ می‌کنه؟',
            en: 'Which verb formats `7` as `0007`?',
          },
          options: [
            { fa: '`%04d`', en: '`%04d`' },
            { fa: '`%4d`', en: '`%4d`' },
            { fa: '`%-4d`', en: '`%-4d`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`%04d` عرض ۴ می‌گیره و جاهای خالی رو با صفر پر می‌کنه.',
            en: '`%04d` pads the number to 4 characters using leading zeros.',
          },
        },
        {
          id: 'q-02-06-2',
          prompt: {
            fa: 'فرق `%T` و `%t` چیه؟',
            en: 'What is the difference between `%T` and `%t`?',
          },
          options: [
            { fa: '`%T` نوع متغیر و `%t` مقدار بولی (`true`/`false`) رو چاپ می‌کنه', en: '`%T` prints the type; `%t` prints a boolean (`true`/`false`)' },
            { fa: 'هر دو یک کار می‌کنن', en: 'Both do the exact same thing' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'حرف بزرگ `T` برای نوع (`Type`) و حرف کوچیک `t` برای بولی (`true/false`) هست.',
            en: 'Uppercase `%T` prints the Go type; lowercase `%t` prints a boolean.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا برای چاپ علامت درصد، فقط یه `%` گذاشته شده و خروجی خراب شده. با `%%` درستش کن.',
          en: 'An unescaped `%` breaks the `Printf` output. Escape it with `%%`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
	done := 100
	fmt.Printf("Progress: %d%\\n", done)
}`,
        hint: {
          fa: 'بعد از `%d` به جای یه `%` بنویس `%%`.',
          en: 'Replace the trailing `%` after `%d` with `%%`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
	done := 100
	fmt.Printf("Progress: %d%%\\n", done)
}`,
      },
      task: {
        prompt: {
          fa: 'با `fmt.Printf` عدد `score` رو چهاررقمی با صفرِ اول (`0007`) و عدد `rate` رو با دو رقم اعشار (`3.14`) توی یه خط چاپ کن.',
          en: 'Use `fmt.Printf` to print `score` zero-padded to 4 digits (`0007`) and `rate` with 2 decimals (`3.14`) separated by a space.',
        },
        starterCode: `package main

import "fmt"

func main() {
	score := 7
	rate := 3.1415
	fmt.Printf("", score, rate)
}`,
        testCode: '',
        expectedStdout: '0007 3.14',
        solutionCode: `package main

import "fmt"

func main() {
	score := 7
	rate := 3.1415
	fmt.Printf("%04d %.2f\\n", score, rate)
}`,
        hint: {
          fa: 'الگوی `fmt.Printf` رو بذار `"%04d %.2f\\n"`.',
          en: 'Set the format string to `"%04d %.2f\\n"`.',
        },
      },
    },
  ],
};
