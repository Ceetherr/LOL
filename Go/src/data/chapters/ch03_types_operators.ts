import type { Chapter } from '../../types';

export const CH03_TYPES_OPERATORS: Chapter = {
  id: 'ch03',
  number: 3,
  title: { fa: 'انواع داده (Data Types)', en: 'Data Types' },
  subtitle: {
    fa: 'آشنایی با نوع‌های پایه: بولی (`bool`)، عدد صحیح (`int`)، عدد اعشاری (`float`) و رشته (`string`)',
    en: 'Core data types in Go: booleans (`bool`), integers (`int`), floats (`float`), and strings (`string`)',
  },
  lessons: [
    {
      id: 'ch03-01',
      number: 11,
      chapterId: 'ch03',
      title: { fa: 'آشنایی با انواع داده', en: 'Data Types' },
      summary: {
        fa: 'شناخت چهار نوع دادهٔ پایه در Go و اینکه هر متغیر فقط یک نوع مقدار نگه می‌دارد.',
        en: 'Meet the four basic data types in Go and see why each variable keeps its own type.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'نوع داده (`data type`) مشخص می‌کنه یه متغیر چه جور مقداری می‌تونه تو خودش نگه داره و چه کارهایی می‌تونی باهاش انجام بدی.',
          en: 'A data type defines the size and kind of value a variable can hold.',
        },
        {
          fa: 'مثلاً توی یه اپلیکیشن سفارش غذا، وضعیتِ «ارسال شده یا نه» یه مقدار بله/خیره، تعداد پیتزا یه عدد صحیحه، مبلغ تخفیف می‌تونه اعشاری باشه و آدرس خونه یه متنه؛ پس نمی‌شه همه‌شون رو یه جور ذخیره کرد.',
          en: 'In a food-delivery app, whether an order shipped is yes/no, item quantity is a whole number, weight is a decimal, and the street address is text.',
        },
        {
          fa: 'Go چهار نوع پایهٔ اصلی داره: `bool`، `int`، `float32`/`float64` و `string`. توی Go وقتی نوع یه متغیر مشخص شد، دیگه نمی‌تونی یه نوع کاملاً متفاوت (مثلاً متن به جای عدد) توش بریزی.',
          en: 'Go has four main basic types: `bool`, `int` (whole numbers), `float32`/`float64` (decimals), and `string` (text). Once a variable has a type, Go will not let you put a mismatched value into it.',
        },
      ],
      syntaxTemplate: {
        code: `var isOpen bool = true
var count int = 5
var price float64 = 12.5
var city string = "Tehran"`,
        notes: [
          {
            token: 'bool',
            explain: {
              fa: 'فقط `true` (درست) یا `false` (غلط) می‌گیره.',
              en: 'Holds only `true` or `false`.',
            },
          },
          {
            token: 'int',
            explain: {
              fa: 'برای عددهای صحیح (مثبت یا منفی، بدون اعشار).',
              en: 'Holds whole numbers (positive or negative, no decimals).',
            },
          },
          {
            token: 'float64',
            explain: {
              fa: 'برای عددهای اعشاری مثل `3.14` یا `12.5`.',
              en: 'Holds decimal numbers like `3.14` or `12.5`.',
            },
          },
          {
            token: 'string',
            explain: {
              fa: 'برای متن داخل دبل‌کوتیشن مثل `"Tehran"`.',
              en: 'Holds text wrapped in double quotes like `"Tehran"`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch03-01-ex1',
          title: { fa: 'چهار نوع پایه کنار هم', en: 'All Four Basic Types' },
          description: {
            fa: 'ساخت چهار متغیر با چهار نوع پایه و چاپ مقدارشون.',
            en: 'Declare one variable of each basic type and print them.',
          },
          code: `package main

import "fmt"

func main() {
\tvar isOpen bool = true
\tvar count int = 5
\tvar price float64 = 12.5
\tvar city string = "Tehran"

\tfmt.Println(isOpen)
\tfmt.Println(count)
\tfmt.Println(price)
\tfmt.Println(city)
}`,
          expectedOutput: 'true\n5\n12.5\nTehran',
          outputVerified: false,
        },
        {
          id: 'ch03-01-ex2',
          title: { fa: 'تشخیص خودکار نوع با `:=`', en: 'Type Inference with :=' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: لازم نیست اسم نوع رو بنویسی؛ با `%T` می‌بینی Go خودش چه نوعی انتخاب کرده.',
            en: 'One new idea: with `:=`, Go infers the type automatically—inspect it with `%T`.',
          },
          code: `package main

import "fmt"

func main() {
\ta := true
\tb := 42
\tc := 3.14
\td := "Go"

\tfmt.Printf("%T %T %T %T\\n", a, b, c, d)
}`,
          expectedOutput: 'bool int float64 string',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'چهار نوع دادهٔ پایه در Go', en: 'Basic Data Types Overview' },
        headers: [
          { fa: 'نوع', en: 'Type' },
          { fa: 'مثال مقدار', en: 'Example' },
          { fa: 'مقدار صفر (پیش‌فرض)', en: 'Default Zero Value' },
        ],
        rows: [
          [
            { fa: '`bool`', en: '`bool`' },
            { fa: '`true` / `false`', en: '`true` / `false`' },
            { fa: '`false`', en: '`false`' },
          ],
          [
            { fa: '`int`', en: '`int`' },
            { fa: '`-7` / `42`', en: '`-7` / `42`' },
            { fa: '`0`', en: '`0`' },
          ],
          [
            { fa: '`float64`', en: '`float64`' },
            { fa: '`3.14` / `-0.5`', en: '`3.14` / `-0.5`' },
            { fa: '`0`', en: '`0`' },
          ],
          [
            { fa: '`string`', en: '`string`' },
            { fa: '`"سلام"` / `"Go"`', en: '`"Hi"` / `"Go"`' },
            { fa: '`""` (متن خالی)', en: '`""` (empty string)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'ریختن مقدار ناهماهنگ توی متغیر', en: 'Putting the Wrong Value in a Variable' },
          detail: {
            fa: 'توی Go اگه متغیری رو `int` بسازی، نمی‌تونی یه متن مثل `"Go"` توش بذاری؛ Go همون موقع خطا می‌ده.',
            en: 'An `int` variable cannot hold `"Go"` or `3.5`. Go checks types strictly before running.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tvar isOpen bool = true',
          explain: {
            fa: 'متغیر `isOpen` فقط می‌تونه `true` یا `false` نگه داره.',
            en: 'Declares a boolean variable initialized to `true`.',
          },
        },
        {
          line: 9,
          code: '\tvar city string = "Tehran"',
          explain: {
            fa: 'متغیر `city` از نوع `string` برای نگهداری متنه.',
            en: 'Declares a string variable holding `"Tehran"`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-03-01-1',
          prompt: {
            fa: 'وقتی `x := 3.5` می‌نویسی، Go چه نوعی برای `x` انتخاب می‌کنه؟',
            en: 'What type does Go pick for `x := 3.5`?',
          },
          options: [
            { fa: '`float64`', en: '`float64`' },
            { fa: '`int`', en: '`int`' },
            { fa: '`string`', en: '`string`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عددهای اعشاری بدون ذکر نوع به‌صورت پیش‌فرض `float64` می‌شن.',
            en: 'Decimal numbers default to `float64` when inferred with `:=`.',
          },
        },
        {
          id: 'q-03-01-2',
          prompt: {
            fa: 'نوع دادهٔ `"42"` چیه؟',
            en: 'What is the data type of `"42"`?',
          },
          options: [
            { fa: '`string` (چون داخل دبل‌کوتیشنه)', en: '`string` (it is inside quotes)' },
            { fa: '`int`', en: '`int`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'هر چیزی که داخل `"..."` باشه متنه (`string`)، حتی اگه رقم باشه.',
            en: 'Anything inside double quotes is a `string`, even digits.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی خط زیر مقدار `"Go"` داخل یه متغیر `int` گذاشته شده و ارور می‌ده. نوعش رو درست کن.',
          en: '`"Go"` is assigned to an `int` variable. Fix the type so it compiles.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar lang int = "Go"
\tfmt.Println(lang)
}`,
        hint: {
          fa: 'کلمهٔ `int` رو به `string` عوض کن.',
          en: 'Change `int` to `string`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar lang string = "Go"
\tfmt.Println(lang)
}`,
      },
      task: {
        prompt: {
          fa: 'سه متغیر `ready` (`bool` با مقدار `true`)، `items` (`int` با مقدار `3`) و `tag` (`string` با مقدار `"ok"`) بساز و هر سه رو با یه `fmt.Println` چاپ کن.',
          en: 'Declare `ready` (`true`), `items` (`3`), and `tag` (`"ok"`), then print all three on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// متغیرها رو این‌جا بساز
\tfmt.Println()
}`,
        testCode: '',
        expectedStdout: 'true 3 ok',
        solutionCode: `package main

import "fmt"

func main() {
\tvar ready bool = true
\tvar items int = 3
\tvar tag string = "ok"
\tfmt.Println(ready, items, tag)
}`,
        hint: {
          fa: 'می‌تونی `var ready bool = true` یا `ready := true` بنویسی و تهش `fmt.Println(ready, items, tag)` بذاری.',
          en: 'Use `var` or `:=` for `ready`, `items`, and `tag`, then call `fmt.Println(ready, items, tag)`.',
        },
      },
    },
    {
      id: 'ch03-02',
      number: 12,
      chapterId: 'ch03',
      title: { fa: 'نوع بولی (`bool`)', en: 'Boolean' },
      summary: {
        fa: 'نگهداری مقدارهای درست و غلط (`true` و `false`) و مقدار پیش‌فرض `bool`.',
        en: 'Work with `true` and `false` values using Go’s `bool` data type.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'نوع `bool` ساده‌ترین نوع داده در Go هست که فقط دو مقدار ممکن داره: `true` (درست) یا `false` (غلط).',
          en: 'A `bool` data type can only hold one of two values: `true` or `false`.',
        },
        {
          fa: 'هر وقت بخوای وضعیت یه چیز دوحالتی رو نگه داری—مثل «کاربر لاگین کرده؟»، «حالت شب روشنه؟» یا «موجودی داریم؟»—از `bool` استفاده می‌کنی.',
          en: 'Whenever something has a yes-or-no state—like whether a user is logged in, dark mode is on, or an item is in stock—you store it in a `bool`.',
        },
        {
          fa: 'می‌تونی با `var` و مقدار اولیه، یا بدون مقدار اولیه (که خودکار `false` می‌شه)، یا با `:=` یه `bool` بسازی.',
          en: 'You can declare a `bool` with `var` and a starting value, omit the value so it defaults to `false`, or use `:=`.',
        },
      ],
      syntaxTemplate: {
        code: `var isOnline bool = true
var hasError bool
loggedIn := false`,
        notes: [
          {
            token: 'var isOnline bool = true',
            explain: {
              fa: 'نوع `bool` صریح نوشته شده و مقدارش `true` هست.',
              en: 'Explicit `bool` declaration set to `true`.',
            },
          },
          {
            token: 'var hasError bool',
            explain: {
              fa: 'بدون مقدار اولیه: Go خودش مقدار پیش‌فرض `false` رو می‌ذاره.',
              en: 'Without a value, a `bool` automatically starts as `false`.',
            },
          },
          {
            token: 'loggedIn := false',
            explain: {
              fa: 'شکل کوتاه؛ از روی `false` خودش می‌فهمه نوعش `bool` هست.',
              en: 'Short form; Go infers `bool` from `false`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch03-02-ex1',
          title: { fa: 'ساده‌ترین مثال `bool`', en: 'Simplest Boolean Example' },
          description: {
            fa: 'ساخت دو متغیر `bool` با مقدارهای `true` و `false`.',
            en: 'Declare and print `true` and `false` booleans.',
          },
          code: `package main

import "fmt"

func main() {
\tvar isCodingFun bool = true
\tvar isTired bool = false
\tfmt.Println(isCodingFun, isTired)
}`,
          expectedOutput: 'true false',
          outputVerified: false,
        },
        {
          id: 'ch03-02-ex2',
          title: { fa: 'مقدار صفر `bool` و تعریف کوتاه', en: 'Default bool Value & Short Syntax' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: یه `bool` بدون مقدار، `false` شروع می‌شه.',
            en: 'One new idea: an uninitialized `bool` starts as `false`.',
          },
          code: `package main

import "fmt"

func main() {
\tvar pending bool
\tverified := true
\tfmt.Println(pending, verified)
}`,
          expectedOutput: 'false true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'حالت‌های مختلف تعریف `bool`', en: 'Ways to Declare bool' },
        headers: [
          { fa: 'کد', en: 'Code' },
          { fa: 'مقدار', en: 'Value' },
        ],
        rows: [
          [
            { fa: '`var a bool = true`', en: '`var a bool = true`' },
            { fa: '`true`', en: '`true`' },
          ],
          [
            { fa: '`var b bool`', en: '`var b bool`' },
            { fa: '`false` (پیش‌فرض)', en: '`false` (default)' },
          ],
          [
            { fa: '`c := false`', en: '`c := false`' },
            { fa: '`false`', en: '`false`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'گذاشتن کوتیشن دور `true` یا عدد به جای `bool`', en: 'Quoting true or Using 1/0' },
          detail: {
            fa: '`"true"` (با کوتیشن) یه متنه (`string`) نه `bool`؛ همچنین توی Go عددهای `1` و `0` به عنوان `bool` قبول نمی‌شن.',
            en: '`"true"` in quotes is a `string`, not a `bool`. And unlike some languages, `1` and `0` are not booleans in Go.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tvar pending bool',
          explain: {
            fa: 'چون مقداری ندادیم، مقدار صفر `false` می‌گیره.',
            en: 'No initial value given, so `pending` starts at `false`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-03-02-1',
          prompt: {
            fa: 'مقدار پیش‌فرض `var active bool` چیه؟',
            en: 'What is the default value of `var active bool`?',
          },
          options: [
            { fa: '`false`', en: '`false`' },
            { fa: '`true`', en: '`true`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'هر متغیر `bool` بدون مقدار اولیه با `false` شروع می‌شه.',
            en: 'An uninitialized `bool` always starts as `false`.',
          },
        },
        {
          id: 'q-03-02-2',
          prompt: {
            fa: 'کدوم یک متغیر `bool` درست می‌سازه؟',
            en: 'Which declares a valid `bool` variable?',
          },
          options: [
            { fa: '`var ok bool = true`', en: '`var ok bool = true`' },
            { fa: '`var ok bool = "true"`', en: '`var ok bool = "true"`' },
            { fa: '`var ok bool = 1`', en: '`var ok bool = 1`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'مقدار `bool` باید بدون کوتیشن `true` یا `false` باشه.',
            en: 'Booleans accept only unquoted `true` or `false`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا مقدار `"true"` با کوتیشن نوشته شده و متن حساب می‌شه نه `bool`. کوتیشن‌ها رو بردار.',
          en: '`"true"` in quotes is a `string`, not a `bool`. Remove the quotes so it compiles.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar active bool = "true"
\tfmt.Println(active)
}`,
        hint: {
          fa: '`"true"` رو عوض کن به `true`.',
          en: 'Change `"true"` to `true`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar active bool = true
\tfmt.Println(active)
}`,
      },
      task: {
        prompt: {
          fa: 'متغیر `darkMode` رو با مقدار `true` بساز و بعد `hasAlert` رو با `var hasAlert bool` تعریف کن، سپس هر دو رو با یه `fmt.Println` چاپ کن.',
          en: 'Create `darkMode := true` and `var hasAlert bool`, then print both on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// کد خودت رو این‌جا بنویس
\tfmt.Println()
}`,
        testCode: '',
        expectedStdout: 'true false',
        solutionCode: `package main

import "fmt"

func main() {
\tdarkMode := true
\tvar hasAlert bool
\tfmt.Println(darkMode, hasAlert)
}`,
        hint: {
          fa: 'بنویس `darkMode := true` و `var hasAlert bool` و تهش `fmt.Println(darkMode, hasAlert)`.',
          en: 'Write `darkMode := true`, `var hasAlert bool`, and `fmt.Println(darkMode, hasAlert)`.',
        },
      },
    },
    {
      id: 'ch03-03',
      number: 13,
      chapterId: 'ch03',
      title: { fa: 'اعداد صحیح (`int` و `uint`)', en: 'Integer' },
      summary: {
        fa: 'شناخت اعداد صحیح علامت‌دار (`int`) و بدون‌علامت (`uint`) و اندازه‌های `8` تا `64` بیتی.',
        en: 'Store whole numbers with signed (`int`) and unsigned (`uint`) integer types.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'نوع `int` برای نگهداری عددهای صحیحِ بدون اعشاره؛ چه مثبت، چه منفی و چه صفر.',
          en: 'Integer types store whole numbers without decimals.',
        },
        {
          fa: 'مثلاً تعداد پیام‌های خوانده‌نشده، سال تولد یا دمای منفی هوا (مثل `-5`) همگی عدد صحیح هستن و اعشار ندارن.',
          en: 'Unread message counts, birth years, or sub-zero temperatures like `-5` are all whole numbers.',
        },
        {
          fa: 'Go دو دسته عدد صحیح داره: **علامت‌دار (`int`)** که هم منفی و هم مثبت می‌گیرن، و **بدون‌علامت (`uint`)** که فقط صفر و عدد مثبت می‌گیرن. در حالت عادی تقریباً همیشه همون `int` ساده کافیه؛ فقط وقتی اندازهٔ خیلی مشخصی لازمه (مثل `uint8` یا `int64`) نوع دقیق‌تر رو می‌نویسی.',
          en: 'Go has two integer families: **signed (`int`)** for both negative and positive values, and **unsigned (`uint`)** for `0` and positive values only. For everyday code, plain `int` is the default choice.',
        },
      ],
      syntaxTemplate: {
        code: `var temp int = -12
var port uint16 = 8080
population := 85_000_000`,
        notes: [
          {
            token: 'int',
            explain: {
              fa: 'نوع پیش‌فرض عدد صحیح (۳۲ یا ۶۴ بیتی بسته به سیستم)؛ هم منفی هم مثبت می‌پذیره.',
              en: 'Standard signed integer (32 or 64 bits depending on platform); holds negatives and positives.',
            },
          },
          {
            token: 'uint16',
            explain: {
              fa: 'عدد صحیح بدون علامت ۱۶ بیتی (فقط از `0` تا `65535`)؛ مثلاً برای پورت شبکه.',
              en: 'Unsigned 16-bit integer (`0` to `65535`); great for values that are never negative.',
            },
          },
          {
            token: '85_000_000',
            explain: {
              fa: 'خط زیر (`_`) بین رقم‌ها تأثیری روی عدد نداره و فقط خوندن عددهای بزرگ رو راحت‌تر می‌کنه.',
              en: 'Underscores inside numbers don’t change the value—they just make big numbers easier to read.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch03-03-ex1',
          title: { fa: 'عدد مثبت و منفی با `int`', en: 'Positive and Negative int' },
          description: {
            fa: 'ساخت دو عدد صحیح با `int` و چاپ نوع و مقدارشون.',
            en: 'Store positive and negative integers in `int`.',
          },
          code: `package main

import "fmt"

func main() {
\tvar apples int = 12
\tvar delta int = -4
\tfmt.Printf("apples=%d (%T), delta=%d\\n", apples, apples, delta)
}`,
          expectedOutput: 'apples=12 (int), delta=-4',
          outputVerified: false,
        },
        {
          id: 'ch03-03-ex2',
          title: { fa: 'اندازه‌های مشخص و `_` خوانا', en: 'Sized Integers & Readable Digits' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `uint16` برای عدد غیرمنفی کوچک و `_` برای خوانایی میلیون‌ها.',
            en: 'One new idea: sized `uint16` and underscores for large integers.',
          },
          code: `package main

import "fmt"

func main() {
\tvar port uint16 = 8080
\tusers := 1_250_000
\tfmt.Printf("port=%d (%T), users=%d\\n", port, port, users)
}`,
          expectedOutput: 'port=8080 (uint16), users=1250000',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'خانوادهٔ اعداد صحیح در Go', en: 'Integer Types in Go' },
        headers: [
          { fa: 'نوع', en: 'Type' },
          { fa: 'بازهٔ مقدار', en: 'Range' },
        ],
        rows: [
          [
            { fa: '`int` / `uint`', en: '`int` / `uint`' },
            { fa: 'پیش‌فرض سیستم (معمولاً ۶۴ بیت)', en: 'Platform default (usually 64-bit)' },
          ],
          [
            { fa: '`int8` / `uint8`', en: '`int8` / `uint8`' },
            { fa: '`-128..127` / `0..255`', en: '`-128..127` / `0..255`' },
          ],
          [
            { fa: '`int16` / `uint16`', en: '`int16` / `uint16`' },
            { fa: '`-32768..32767` / `0..65535`', en: '`-32768..32767` / `0..65535`' },
          ],
          [
            { fa: '`int64` / `uint64`', en: '`int64` / `uint64`' },
            { fa: 'عددهای بسیار بزرگ علامت‌دار / غیرمنفی', en: 'Very large signed / unsigned integers' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'گذاشتن اعشار توی `int`', en: 'Putting a Decimal Inside int' },
          detail: {
            fa: 'نوع `int` اصلاً بخش اعشاری نداره؛ اگه بنویسی `var age int = 18.5`، Go خطا می‌ده. برای اعشار باید از `float64` استفاده کنی.',
            en: '`int` only holds whole numbers—assigning `18.5` fails to compile. Use `float64` for decimals.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tvar port uint16 = 8080',
          explain: {
            fa: 'چون پورت همیشه مثبته و زیر ۶۵۵۳۵ قرار داره، توی `uint16` جا می‌شه.',
            en: 'Ports are non-negative and fit within `0..65535`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-03-03-1',
          prompt: {
            fa: 'تفاوت اصلی `int` و `uint` چیه؟',
            en: 'What is the main difference between `int` and `uint`?',
          },
          options: [
            { fa: '`int` منفی هم می‌گیره، ولی `uint` فقط صفر و مثبت', en: '`int` allows negatives; `uint` holds only 0 and positive values' },
            { fa: '`uint` عدد اعشاری می‌گیره', en: '`uint` holds decimals' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'حرف `u` اول `uint` به معنی unsigned (بدون علامت منفی) هست.',
            en: 'The `u` stands for unsigned (non-negative only).',
          },
        },
        {
          id: 'q-03-03-2',
          prompt: {
            fa: 'کاراکتر `_` توی `1_000_000` چیکار می‌کنه؟',
            en: 'What does `_` do in `1_000_000`?',
          },
          options: [
            { fa: 'فقط عدد رو خواناتر می‌کنه', en: 'Only makes large numbers easier to read' },
            { fa: 'عدد رو به متن تبدیل می‌کنه', en: 'Turns the number into a string' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی مقدار `1_000_000` هیچ تفاوتی با `1000000` نیست.',
            en: '`1_000_000` is identical in value to `1000000`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'عدد `18.5` اعشاریه ولی متغیر از نوع `int` تعریف شده. نوعش رو عوض کن تا درست بشه.',
          en: '`18.5` has a decimal part, so it cannot fit in an `int`. Fix the variable type.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar score int = 18.5
\tfmt.Println(score)
}`,
        hint: {
          fa: '`int` رو بکن `float64` (یا عدد رو صحیح کن).',
          en: 'Change `int` to `float64`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar score float64 = 18.5
\tfmt.Println(score)
}`,
      },
      task: {
        prompt: {
          fa: 'دو متغیر صحیح `min` با مقدار `-10` و `max` با مقدار `100` بساز و با یه `fmt.Println` چاپشون کن.',
          en: 'Declare whole numbers `min` (`-10`) and `max` (`100`), then print both on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// min و max رو بساز
\tfmt.Println()
}`,
        testCode: '',
        expectedStdout: '-10 100',
        solutionCode: `package main

import "fmt"

func main() {
\tvar min int = -10
\tvar max int = 100
\tfmt.Println(min, max)
}`,
        hint: {
          fa: 'بنویس `var min int = -10` و `var max int = 100`، بعد `fmt.Println(min, max)`.',
          en: 'Declare `min` and `max` as `int` values, then call `fmt.Println(min, max)`.',
        },
      },
    },
    {
      id: 'ch03-04',
      number: 14,
      chapterId: 'ch03',
      title: { fa: 'اعداد اعشاری (`float`)', en: 'Float' },
      summary: {
        fa: 'ذخیرهٔ عددهای اعشاری با `float64` و `float32` و تفاوت دقتشون.',
        en: 'Store numbers with decimals using `float64` and `float32` and compare their precision.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'انواع `float` برای ذخیرهٔ عددهایی هستن که بخش اعشاری دارن (مثل `3.14` یا `0.25`).',
          en: 'Float data types store numbers with a decimal point (such as `3.14` or `-19.99`).',
        },
        {
          fa: 'معدل نمرات (`18.75`)، وزن بسته (`2.4` کیلوگرم) یا درصد پیشرفت (`99.5`) رو با اعشار نگه می‌داریم چون عدد صحیح بخش مهمی از مقدار رو حذف می‌کنه.',
          en: 'Things like GPA (`18.75`), package weight (`2.4`), or progress percentages (`99.5`) need decimals rather than whole numbers.',
        },
        {
          fa: 'Go دو نوع اعشاری داره: `float32` (۳۲ بیتی، حدود ۷ رقم دقت) و `float64` (۶۴ بیتی، حدود ۱۵ رقم دقت). وقتی با `:=` یه عدد اعشاری می‌سازی، Go به‌طور پیش‌فرض `float64` انتخاب می‌کنه و توی بیشتر کارها هم همین بهترین انتخابه.',
          en: 'Go provides `float32` (~7 digits of precision) and `float64` (~15 digits of precision). Decimal literals default to `float64`, which is the right choice for almost every program.',
        },
      ],
      syntaxTemplate: {
        code: `var pi float64 = 3.14
var small float32 = 1.5
rate := 0.25`,
        notes: [
          {
            token: 'float64',
            explain: {
              fa: 'نوع استاندارد و پیش‌فرض برای اعداد اعشاری با دقت بالا.',
              en: 'Default, high-precision decimal type in Go.',
            },
          },
          {
            token: 'float32',
            explain: {
              fa: 'نصف `float64` حافظه می‌بره، اما ارقام اعشار دقیق کمتری نگه می‌داره.',
              en: 'Uses half the memory of `float64`, with fewer accurate decimal digits.',
            },
          },
          {
            token: 'rate := 0.25',
            explain: {
              fa: 'تعریف کوتاه؛ نوع `rate` خودکار `float64` می‌شه.',
              en: 'Short syntax; `rate` automatically gets type `float64`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch03-04-ex1',
          title: { fa: 'مثال ساده با `float64`', en: 'Basic float64 Example' },
          description: {
            fa: 'تعریف دو عدد اعشاری و چاپ با دو رقم اعشار.',
            en: 'Declare decimal values and print them.',
          },
          code: `package main

import "fmt"

func main() {
\tvar weight float64 = 2.75
\tdiscount := 0.15
\tfmt.Println(weight, discount)
}`,
          expectedOutput: '2.75 0.15',
          outputVerified: false,
        },
        {
          id: 'ch03-04-ex2',
          title: { fa: 'فرق دقت `float32` و `float64`', en: 'float32 vs float64 Precision' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `float32` عدد خیلی طولانی رو زودتر گرد می‌کنه.',
            en: 'One new idea: `float32` rounds long decimals sooner than `float64`.',
          },
          code: `package main

import "fmt"

func main() {
\tvar f32 float32 = 1.123456789
\tvar f64 float64 = 1.123456789
\tfmt.Println("float32:", f32)
\tfmt.Println("float64:", f64)
}`,
          expectedOutput: 'float32: 1.1234568\nfloat64: 1.123456789',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مقایسهٔ `float32` و `float64`', en: 'float32 vs float64' },
        headers: [
          { fa: 'نوع', en: 'Type' },
          { fa: 'اندازه', en: 'Size' },
          { fa: 'دقت تقریبی', en: 'Approximate Precision' },
        ],
        rows: [
          [
            { fa: '`float32`', en: '`float32`' },
            { fa: '۳۲ بیت (۴ بایت)', en: '32 bits' },
            { fa: 'حدود ۷ رقم دقیق', en: '~7 decimal digits' },
          ],
          [
            { fa: '`float64`', en: '`float64`' },
            { fa: '۶۴ بیت (۸ بایت)', en: '64 bits' },
            { fa: 'حدود ۱۵ رقم دقیق (پیش‌فرض)', en: '~15 decimal digits (default)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن کلمهٔ `float` به جای `float64`', en: 'Writing float Instead of float64' },
          detail: {
            fa: 'توی Go نوعی به اسمِ تنها `float` وجود نداره؛ حتماً باید `float32` یا `float64` بنویسی.',
            en: 'There is no plain `float` keyword in Go—you must write `float32` or `float64`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tvar f32 float32 = 1.123456789',
          explain: {
            fa: '`float32` حدود ۷ رقم رو دقیق نگه می‌داره و بقیه رو گرد می‌کنه.',
            en: '`float32` rounds off after ~7 significant digits.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-03-04-1',
          prompt: {
            fa: 'کدوم نوع اعشاری پیش‌فرضِ Go هست و دقت بالاتری داره؟',
            en: 'Which decimal type is the default in Go and has higher precision?',
          },
          options: [
            { fa: '`float64`', en: '`float64`' },
            { fa: '`float32`', en: '`float32`' },
            { fa: '`float`', en: '`float`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go نوع اعشاری پیش‌فرض `float64` هست و اصلاً نوعِ خالیِ `float` نداریم.',
            en: '`float64` is the default, and there is no plain `float` type.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا نوع متغیر به اشتباه `float` نوشته شده که توی Go وجود نداره. به `float64` تغییرش بده.',
          en: 'Plain `float` does not exist in Go. Change it to `float64`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar gpa float = 19.25
\tfmt.Println(gpa)
}`,
        hint: {
          fa: '`float` رو عوض کن به `float64`.',
          en: 'Replace `float` with `float64`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tvar gpa float64 = 19.25
\tfmt.Println(gpa)
}`,
      },
      task: {
        prompt: {
          fa: 'یه متغیر اعشاری به اسم `price` با مقدار `19.5` بساز و با `fmt.Printf` فقط مقدار و نوعش رو این‌طوری چاپ کن: `19.5 (float64)`.',
          en: 'Create `price := 19.5` and print it with its type as `19.5 (float64)` using `fmt.Printf`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// price رو بساز و با Printf چاپ کن
}`,
        testCode: '',
        expectedStdout: '19.5 (float64)',
        solutionCode: `package main

import "fmt"

func main() {
\tprice := 19.5
\tfmt.Printf("%v (%T)\\n", price, price)
}`,
        hint: {
          fa: 'بنویس `price := 19.5` و بعد `fmt.Printf("%v (%T)\\n", price, price)`.',
          en: 'Declare `price := 19.5` and run `fmt.Printf("%v (%T)\\n", price, price)`.',
        },
      },
    },
    {
      id: 'ch03-05',
      number: 15,
      chapterId: 'ch03',
      title: { fa: 'رشته‌ها (`string`)', en: 'String' },
      summary: {
        fa: 'ساخت متن با `string`، گرفتن طول با `len` و چسباندن متن‌ها با `+`.',
        en: 'Store text with `string`, join strings with `+`, and measure byte length with `len`.',
      },
      minutes: 4,
      paragraphs: [
        {
          fa: 'نوع `string` برای نگهداری متن—مثل اسم، پیام، آدرس وب یا یه جملهٔ کامل—به کار می‌ره.',
          en: 'The `string` type stores a sequence of characters such as names, messages, or sentences.',
        },
        {
          fa: 'مقدارهای `string` همیشه باید بین دو دبل‌کوتیشن `"..."` نوشته بشن. می‌تونی با `+` دو تا رشته رو به هم بچسبونی یا با `len(s)` اندازهٔ یه رشته رو بگیری.',
          en: 'String values must be wrapped in double quotes `"..."`. You can join strings with `+` or measure a string’s byte length with `len(s)`.',
        },
        {
          fa: 'اگه متغیری از نوع `string` بدون مقدار اولیه بسازی، مقدار صفرش رشتهٔ خالی `""` می‌شه.',
          en: 'If you declare a `string` without an initial value, it defaults to an empty string `""`.',
        },
      ],
      syntaxTemplate: {
        code: `var greeting string = "Hello"
var empty string
full := greeting + " Go"`,
        notes: [
          {
            token: '"Hello"',
            explain: {
              fa: 'متن حتماً داخل دبل‌کوتیشن `"..."` قرار می‌گیره.',
              en: 'Strings use double quotes `"..."`.',
            },
          },
          {
            token: 'var empty string',
            explain: {
              fa: 'رشتهٔ بدون مقدار اولیه برابر `""` (طول `0`) هست.',
              en: 'An uninitialized string starts empty (`""`, length `0`).',
            },
          },
          {
            token: 'a + b',
            explain: {
              fa: 'دو رشته رو پشت‌سرهم به هم می‌چسبونه.',
              en: 'Joins two strings end-to-end.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch03-05-ex1',
          title: { fa: 'ساخت و چاپ یه `string`', en: 'Declaring a String' },
          description: {
            fa: 'تعریف متغیر متنی با `var` و `:=` و چاپشون.',
            en: 'Declare text variables with `var` and `:=`.',
          },
          code: `package main

import "fmt"

func main() {
\tvar name string = "Sara"
\tcity := "Tabriz"
\tfmt.Println(name, city)
}`,
          expectedOutput: 'Sara Tabriz',
          outputVerified: false,
        },
        {
          id: 'ch03-05-ex2',
          title: { fa: 'چسباندن دو رشته و گرفتن طول با `len`', en: 'Joining Strings & Checking len' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: دو متن رو با `+` به هم بچسبون و طولش رو با `len` ببین.',
            en: 'One new idea: concatenate strings with `+` and inspect length with `len`.',
          },
          code: `package main

import "fmt"

func main() {
\tfirst := "Go"
\tsecond := "Lang"
\tword := first + second
\tfmt.Println(word, len(word))
}`,
          expectedOutput: 'GoLang 6',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کارهای پایه با `string`', en: 'Basic String Operations' },
        headers: [
          { fa: 'کد', en: 'Expression' },
          { fa: 'نتیجه', en: 'Result' },
        ],
        rows: [
          [
            { fa: '`"Hi " + "Go"`', en: '`"Hi " + "Go"`' },
            { fa: '`"Hi Go"`', en: '`"Hi Go"`' },
          ],
          [
            { fa: '`len("Go")`', en: '`len("Go")`' },
            { fa: '`2` (تعداد بایت)', en: '`2` (bytes)' },
          ],
          [
            { fa: '`var s string`', en: '`var s string`' },
            { fa: '`""` (خالی)', en: '`""` (empty)' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'چسباندن متن به عدد با `+`', en: 'Adding a Number to a String with +' },
          detail: {
            fa: 'توی Go نمی‌تونی بنویسی `"Age: " + 20`؛ عملگر `+` فقط دو تا `string` رو به هم می‌چسبونه. برای ترکیب متن و عدد از `fmt.Println` یا `fmt.Printf` استفاده کن.',
            en: '`"Age: " + 20` fails in Go because `+` cannot mix `string` and `int`. Use `fmt.Println` or `fmt.Printf` instead.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tword := first + second',
          explain: {
            fa: 'رشتهٔ `"Go"` و `"Lang"` به هم می‌چسبن و `"GoLang"` می‌سازن.',
            en: 'Joins `"Go"` and `"Lang"` into `"GoLang"`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-03-05-1',
          prompt: {
            fa: 'کدوم خط در Go درست اجرا می‌شه؟',
            en: 'Which statement runs without an error in Go?',
          },
          options: [
            { fa: '`msg := "Go" + "!"`', en: '`msg := "Go" + "!"`' },
            { fa: '`msg := "Go" + 1`', en: '`msg := "Go" + 1`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عملگر `+` فقط بین دو مقدار هم‌نوع کار می‌کنه؛ ترکیب `string` و `int` خطاست.',
            en: '`+` requires matching types; `"Go" + 1` is a compile error.',
          },
        },
        {
          id: 'q-03-05-2',
          prompt: {
            fa: 'خروجی `len("Hello")` چیه؟',
            en: 'What does `len("Hello")` return?',
          },
          options: [
            { fa: '`5`', en: '`5`' },
            { fa: '`6`', en: '`6`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'کلمهٔ `"Hello"` ۵ حرف (و ۵ بایت) داره.',
            en: '`"Hello"` has 5 bytes.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا رشته و عدد با `+` جمع شدن که توی Go غیرمجازه. به جای `+`، هر دو رو جداگانه به `fmt.Println` بده.',
          en: 'You cannot add `"Level: "` and `5` with `+`. Pass them separately to `fmt.Println`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tfmt.Println("Level: " + 5)
}`,
        hint: {
          fa: 'به جای `+` از کاما `,` inside `fmt.Println` استفاده کن (فاصلهٔ اضافی توی متن رو هم دقت کن).',
          en: 'Replace `+` with `,` inside `fmt.Println("Level:", 5)`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tfmt.Println("Level:", 5)
}`,
      },
      task: {
        prompt: {
          fa: 'متغیر `first` رو برابر `"Go"` و `second` رو برابر `"Guide"` بذار، با `+` به هم بچسبون و حاصل و طولش رو با یه `fmt.Println` چاپ کن.',
          en: 'Join `first := "Go"` and `second := "Guide"` with `+`, then print the joined string and its `len` on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tfirst := "Go"
\tsecond := "Guide"
\t// این‌جا به هم بچسبون و طولش رو چاپ کن
}`,
        testCode: '',
        expectedStdout: 'GoGuide 7',
        solutionCode: `package main

import "fmt"

func main() {
\tfirst := "Go"
\tsecond := "Guide"
\tword := first + second
\tfmt.Println(word, len(word))
}`,
        hint: {
          fa: 'بنویس `word := first + second` و بعد `fmt.Println(word, len(word))`.',
          en: 'Write `word := first + second` and `fmt.Println(word, len(word))`.',
        },
      },
    },
  ],
};
