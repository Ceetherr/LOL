import type { BiText, Chapter } from '../types';

export interface LessonMeta {
  id: string;
  number: number;
  chapterId: string;
  title: BiText;
  summary: BiText;
  minutes: number;
}

export interface ChapterMeta {
  id: string;
  number: number;
  title: BiText;
  subtitle: BiText;
  isAdvanced?: boolean;
  lessons: LessonMeta[];
}

export const CHAPTER_META: ChapterMeta[] = [
  {
    "id": "ch01",
    "number": 1,
    "title": {
      "fa": "شروع با Go",
      "en": "Getting Started with Go"
    },
    "subtitle": {
      "fa": "معرفی Go، نصب و اولین اجرا، قوانین سادهٔ نوشتن کد و کامنت‌ها",
      "en": "Introduction, getting started, syntax basics, and comments"
    },
    "lessons": [
      {
        "id": "ch01-01",
        "number": 1,
        "chapterId": "ch01",
        "title": {
          "fa": "معرفی Go",
          "en": "Introduction"
        },
        "summary": {
          "fa": "با Go آشنا می‌شی و اولین برنامهٔ کوتاه خودت رو می‌بینی.",
          "en": "Meet Go and see your first tiny runnable program."
        },
        "minutes": 4
      },
      {
        "id": "ch01-02",
        "number": 2,
        "chapterId": "ch01",
        "title": {
          "fa": "شروع کار و نصب Go",
          "en": "Get Started"
        },
        "summary": {
          "fa": "چطور Go رو نصب کنی، با `go run` اجراش کنی، یا بدون نصب همین‌جا تست بگیری.",
          "en": "Install Go, run a file with `go run`, or try it online with zero setup."
        },
        "minutes": 5
      },
      {
        "id": "ch01-03",
        "number": 3,
        "chapterId": "ch01",
        "title": {
          "fa": "قوانین نوشتن کد (Syntax)",
          "en": "Syntax"
        },
        "summary": {
          "fa": "چهار قانون ساده دربارهٔ خط‌ها، جای `{`، نقطه‌ویرگول `;` و حروف بزرگ و کوچک.",
          "en": "Four simple rules for lines, opening braces `{`, semicolons `;`, and letter case."
        },
        "minutes": 4
      },
      {
        "id": "ch01-04",
        "number": 4,
        "chapterId": "ch01",
        "title": {
          "fa": "کامنت‌ها",
          "en": "Comments"
        },
        "summary": {
          "fa": "نوشتن یادداشت داخل کد با `//` و `/* ... */` بدون اینکه توی اجرای برنامه اثر بذاره.",
          "en": "Leave notes inside your code with `//` and `/* ... */` that Go ignores."
        },
        "minutes": 4
      }
    ]
  },
  {
    "id": "ch02",
    "number": 2,
    "title": {
      "fa": "متغیرها، ثابت‌ها و چاپ خروجی",
      "en": "Variables, Constants & Output"
    },
    "subtitle": {
      "fa": "متغیرها، تعریف چندتایی، قوانین نام‌گذاری، ثابت‌ها، توابع خروجی و فرمت‌دهی با `Printf`",
      "en": "Variables, multiple variables, naming rules, constants, output functions, and formatting verbs"
    },
    "lessons": [
      {
        "id": "ch02-01",
        "number": 5,
        "chapterId": "ch02",
        "title": {
          "fa": "متغیرها",
          "en": "Variables"
        },
        "summary": {
          "fa": "ساخت متغیر با `var` و `:=`، تغییر مقدار با `=` و مقدار پیش‌فرض اولیه.",
          "en": "Create variables with `var` and `:=`, update values with `=`, and understand starting values."
        },
        "minutes": 5
      },
      {
        "id": "ch02-02",
        "number": 6,
        "chapterId": "ch02",
        "title": {
          "fa": "تعریف چند متغیر",
          "en": "Multiple Variables"
        },
        "summary": {
          "fa": "تعریف چند متغیر توی یه خط یا توی یه بلوک `var ( ... )`.",
          "en": "Declare several variables on a single line or inside a `var ( ... )` block."
        },
        "minutes": 4
      },
      {
        "id": "ch02-03",
        "number": 7,
        "chapterId": "ch02",
        "title": {
          "fa": "قوانین نام‌گذاری",
          "en": "Naming Rules"
        },
        "summary": {
          "fa": "اسم‌های مجاز در Go، حساسیت به حروف بزرگ و کوچک، و سبک `camelCase`.",
          "en": "Valid identifier rules, case sensitivity, and Go naming style (`camelCase`)."
        },
        "minutes": 4
      },
      {
        "id": "ch02-04",
        "number": 8,
        "chapterId": "ch02",
        "title": {
          "fa": "ثابت‌ها (Constants)",
          "en": "Constants"
        },
        "summary": {
          "fa": "ساخت مقدارهای ثابت با `const` که بعد از تعریف هیچ‌وقت عوض نمی‌شن.",
          "en": "Create read-only values with `const` that cannot change after you define them."
        },
        "minutes": 4
      },
      {
        "id": "ch02-05",
        "number": 9,
        "chapterId": "ch02",
        "title": {
          "fa": "توابع خروجی",
          "en": "Output Functions"
        },
        "summary": {
          "fa": "فرق `fmt.Print` و `fmt.Println` و آشنایی با `fmt.Printf`.",
          "en": "Compare `fmt.Print`, `fmt.Println`, and `fmt.Printf` for printing output."
        },
        "minutes": 5
      },
      {
        "id": "ch02-06",
        "number": 10,
        "chapterId": "ch02",
        "title": {
          "fa": "فرمت‌دهی خروجی (Formatting Verbs)",
          "en": "Formatting Verbs"
        },
        "summary": {
          "fa": "همهٔ نشانه‌های `Printf` برای نمایش نوع، عدد صحیح، متن، بولی و اعشار.",
          "en": "All `Printf` verbs for general values, integers, strings, booleans, and floats."
        },
        "minutes": 7
      }
    ]
  },
  {
    "id": "ch03",
    "number": 3,
    "title": {
      "fa": "انواع داده (Data Types)",
      "en": "Data Types"
    },
    "subtitle": {
      "fa": "آشنایی با نوع‌های پایه: بولی (`bool`)، عدد صحیح (`int`)، عدد اعشاری (`float`) و رشته (`string`)",
      "en": "Core data types in Go: booleans (`bool`), integers (`int`), floats (`float`), and strings (`string`)"
    },
    "lessons": [
      {
        "id": "ch03-01",
        "number": 11,
        "chapterId": "ch03",
        "title": {
          "fa": "آشنایی با انواع داده",
          "en": "Data Types"
        },
        "summary": {
          "fa": "شناخت چهار نوع دادهٔ پایه در Go و اینکه هر متغیر فقط یک نوع مقدار نگه می‌دارد.",
          "en": "Meet the four basic data types in Go and see why each variable keeps its own type."
        },
        "minutes": 4
      },
      {
        "id": "ch03-02",
        "number": 12,
        "chapterId": "ch03",
        "title": {
          "fa": "نوع بولی (`bool`)",
          "en": "Boolean"
        },
        "summary": {
          "fa": "نگهداری مقدارهای درست و غلط (`true` و `false`) و مقدار پیش‌فرض `bool`.",
          "en": "Work with `true` and `false` values using Go’s `bool` data type."
        },
        "minutes": 4
      },
      {
        "id": "ch03-03",
        "number": 13,
        "chapterId": "ch03",
        "title": {
          "fa": "اعداد صحیح (`int` و `uint`)",
          "en": "Integer"
        },
        "summary": {
          "fa": "شناخت اعداد صحیح علامت‌دار (`int`) و بدون‌علامت (`uint`) و اندازه‌های `8` تا `64` بیتی.",
          "en": "Store whole numbers with signed (`int`) and unsigned (`uint`) integer types."
        },
        "minutes": 5
      },
      {
        "id": "ch03-04",
        "number": 14,
        "chapterId": "ch03",
        "title": {
          "fa": "اعداد اعشاری (`float`)",
          "en": "Float"
        },
        "summary": {
          "fa": "ذخیرهٔ عددهای اعشاری با `float64` و `float32` و تفاوت دقتشون.",
          "en": "Store numbers with decimals using `float64` and `float32` and compare their precision."
        },
        "minutes": 4
      },
      {
        "id": "ch03-05",
        "number": 15,
        "chapterId": "ch03",
        "title": {
          "fa": "رشته‌ها (`string`)",
          "en": "String"
        },
        "summary": {
          "fa": "ساخت متن با `string`، گرفتن طول با `len` و چسباندن متن‌ها با `+`.",
          "en": "Store text with `string`, join strings with `+`, and measure byte length with `len`."
        },
        "minutes": 4
      }
    ]
  },
  {
    "id": "ch04",
    "number": 4,
    "title": {
      "fa": "آرایه‌ها و اسلایس‌ها",
      "en": "Arrays & Slices"
    },
    "subtitle": {
      "fa": "آرایه‌های با طول ثابت، ساخت اسلایس و تغییر، رشد و کپی اسلایس‌ها",
      "en": "Fixed-size arrays, creating slices, and modifying or growing slices with `append` and `copy`"
    },
    "lessons": [
      {
        "id": "ch04-01",
        "number": 16,
        "chapterId": "ch04",
        "title": {
          "fa": "آرایه‌ها (Arrays)",
          "en": "Arrays"
        },
        "summary": {
          "fa": "ساخت لیست‌هایی با اندازهٔ ثابت، دسترسی با اندیس (شروع از `0`)، تغییر عنصر و اندازهٔ خودکار با `[...]`.",
          "en": "Store multiple values of the same type in a fixed-length array, read/update by index, and use `[...]`."
        },
        "minutes": 5
      },
      {
        "id": "ch04-02",
        "number": 17,
        "chapterId": "ch04",
        "title": {
          "fa": "ساخت اسلایس‌ها (Create Slices)",
          "en": "Create Slices"
        },
        "summary": {
          "fa": "آشنایی با اسلایس (`[]T`)، سه روش ساختش (لیترال، برش از آرایه، `make`) و تفاوت `len` و `cap`.",
          "en": "Create flexible slices using literals, array slicing (`a[low:high]`), and `make`, plus `len` and `cap`."
        },
        "minutes": 5
      },
      {
        "id": "ch04-03",
        "number": 18,
        "chapterId": "ch04",
        "title": {
          "fa": "تغییر اسلایس‌ها (Modify Slices)",
          "en": "Modify Slices"
        },
        "summary": {
          "fa": "تغییر مقدار خونه‌ها، اضافه کردن با `append`، چسباندن دو اسلایس با `...` و کپی ایمن با `copy`.",
          "en": "Update slice items, grow slices with `append`, merge with `...`, and clone safely using `copy`."
        },
        "minutes": 5
      }
    ]
  },
  {
    "id": "ch05",
    "number": 5,
    "title": {
      "fa": "عملگرها (Operators)",
      "en": "Operators"
    },
    "subtitle": {
      "fa": "مرور عملگرها، حسابی، انتساب، مقایسه‌ای، منطقی و بیتی",
      "en": "Operators overview: arithmetic, assignment, comparison, logical, and bitwise operators"
    },
    "lessons": [
      {
        "id": "ch05-01",
        "number": 19,
        "chapterId": "ch05",
        "title": {
          "fa": "آشنایی با عملگرها",
          "en": "Operators Overview"
        },
        "summary": {
          "fa": "عملگر چیه، چطور مقدارها رو ترکیب می‌کنه و ۵ دستهٔ اصلی عملگرها در Go.",
          "en": "See how operators combine values and explore the five operator groups in Go."
        },
        "minutes": 4
      },
      {
        "id": "ch05-02",
        "number": 20,
        "chapterId": "ch05",
        "title": {
          "fa": "عملگرهای حسابی",
          "en": "Arithmetic Operators"
        },
        "summary": {
          "fa": "جمع، تفریق، ضرب، تقسیم، باقی‌مانده (`%`) و قواعد `++` و `--` در Go.",
          "en": "Use `+`, `-`, `*`, `/`, `%`, plus `++` and `--` statements."
        },
        "minutes": 5
      },
      {
        "id": "ch05-03",
        "number": 21,
        "chapterId": "ch05",
        "title": {
          "fa": "عملگرهای انتساب (Assignment)",
          "en": "Assignment Operators"
        },
        "summary": {
          "fa": "مقدار دادن با `=` و عملگرهای ترکیبی مثل `+=`، `-=`، `*=` و `/=`.",
          "en": "Assign and update values cleanly using `=` and compound operators like `+=`, `-=`, `*=` and `/=`."
        },
        "minutes": 4
      },
      {
        "id": "ch05-04",
        "number": 22,
        "chapterId": "ch05",
        "title": {
          "fa": "عملگرهای مقایسه‌ای (Comparison)",
          "en": "Comparison Operators"
        },
        "summary": {
          "fa": "مقایسهٔ دو مقدار با `==`، `!=`، `>`، `<`، `>=`، `<=` که نتیجهٔ `true` یا `false` می‌دن.",
          "en": "Compare two values using `==`, `!=`, `>`, `<`, `>=`, and `<=` to get `true` or `false`."
        },
        "minutes": 4
      },
      {
        "id": "ch05-05",
        "number": 23,
        "chapterId": "ch05",
        "title": {
          "fa": "عملگرهای منطقی (Logical)",
          "en": "Logical Operators"
        },
        "summary": {
          "fa": "ترکیب چند شرط بولی با `&&` (و)، `||` (یا) و برعکس کردن با `!` (نقیض).",
          "en": "Combine boolean conditions with `&&` (and), `||` (or), and `!` (not)."
        },
        "minutes": 4
      },
      {
        "id": "ch05-06",
        "number": 24,
        "chapterId": "ch05",
        "title": {
          "fa": "عملگرهای بیتی (Bitwise)",
          "en": "Bitwise Operators"
        },
        "summary": {
          "fa": "کار مستقیم روی بیت‌های عدد با `&`، `|`، `^`، `<<`، `>>` و `&^` (روشن و خاموش کردن پرچم‌ها).",
          "en": "Manipulate binary bits with `&`, `|`, `^`, `<<`, `>>`, and Go’s `&^` bit-clear operator."
        },
        "minutes": 5
      }
    ]
  },
  {
    "id": "ch06",
    "number": 6,
    "title": {
      "fa": "شرط‌ها و حلقه‌ها",
      "en": "Conditions & Loops"
    },
    "subtitle": {
      "fa": "تصمیم‌گیری با `if`، `else`، `else if`، `if` تودرتو، `switch` تک‌موردی و چندموردی، و تکرار با `for` و `range`",
      "en": "Branching with `if`, `if else`, `else if`, nested `if`, single/multi-case `switch`, and `for` / `range` loops"
    },
    "lessons": [
      {
        "id": "ch06-01",
        "number": 25,
        "chapterId": "ch06",
        "title": {
          "fa": "دستور شرطی `if`",
          "en": "if Statement"
        },
        "summary": {
          "fa": "اجرای یک بلوک کد فقط وقتی شرط درست (`true`) باشد، بدون پرانتز دور شرط.",
          "en": "Run a block of code only when a boolean condition is `true`, without parentheses around the condition."
        },
        "minutes": 4
      },
      {
        "id": "ch06-02",
        "number": 26,
        "chapterId": "ch06",
        "title": {
          "fa": "شرط دوشاخه‌ای `if else`",
          "en": "if else Statement"
        },
        "summary": {
          "fa": "انتخاب بین دو مسیر: وقتی شرط درسته بلوک اول، وگرنه بلوک `else` اجرا بشه.",
          "en": "Pick between two paths using `if { ... } else { ... }`."
        },
        "minutes": 4
      },
      {
        "id": "ch06-03",
        "number": 27,
        "chapterId": "ch06",
        "title": {
          "fa": "زنجیرهٔ شرطی `else if`",
          "en": "else if Statement"
        },
        "summary": {
          "fa": "بررسی چند شرط پشت‌سرهم وقتی بیش از دو حالت داری.",
          "en": "Test multiple conditions in order using `else if`."
        },
        "minutes": 4
      },
      {
        "id": "ch06-04",
        "number": 28,
        "chapterId": "ch06",
        "title": {
          "fa": "شرط‌های تودرتو (Nested if)",
          "en": "Nested if"
        },
        "summary": {
          "fa": "گذاشتن یک `if` داخل `if` دیگر وقتی شرط دوم فقط در صورت درستیِ شرط اول معنی داره.",
          "en": "Place an `if` inside another `if` when a second check depends on the first."
        },
        "minutes": 4
      },
      {
        "id": "ch06-05",
        "number": 29,
        "chapterId": "ch06",
        "title": {
          "fa": "دستور `switch`",
          "en": "switch Statement"
        },
        "summary": {
          "fa": "انتخاب یکی از چندین حالت تکی با `switch` بدون نیاز به `break` در آخر هر `case`.",
          "en": "Select one of many code blocks cleanly with `switch` (no `break` keyword needed)."
        },
        "minutes": 5
      },
      {
        "id": "ch06-06",
        "number": 30,
        "chapterId": "ch06",
        "title": {
          "fa": "`switch` چندموردی (Multi-case)",
          "en": "Multi-case switch"
        },
        "summary": {
          "fa": "قرار دادن چند مقدار توی یک `case` با کاما، و `switch` بدون شرط به جای `else if` طولانی.",
          "en": "Match multiple values in one `case` with commas, plus tagless `switch`."
        },
        "minutes": 4
      },
      {
        "id": "ch06-07",
        "number": 31,
        "chapterId": "ch06",
        "title": {
          "fa": "حلقه‌های `for` و `range`",
          "en": "for Loops & range"
        },
        "summary": {
          "fa": "تکرار کد با تنها حلقهٔ Go (`for`): شمارنده، `break` و `continue`، حلقهٔ شرطی و پیمایش اسلایس با `range`.",
          "en": "Repeat work using Go’s single loop keyword `for`, `break`/`continue`, and `for ... range`."
        },
        "minutes": 6
      }
    ]
  },
  {
    "id": "ch07",
    "number": 7,
    "title": {
      "fa": "توابع، استراکت‌ها و مپ‌ها",
      "en": "Functions, Structs & Maps"
    },
    "subtitle": {
      "fa": "ساخت تابع، پارامترها، خروجی و چندخروجی، بازگشت (`Recursion`)، ساختارها (`Structs`) و جدول کلید-مقدار (`Maps`)",
      "en": "Functions, parameters, return values, recursion, `struct` types, and `map` collections"
    },
    "lessons": [
      {
        "id": "ch07-01",
        "number": 32,
        "chapterId": "ch07",
        "title": {
          "fa": "توابع (Functions)",
          "en": "Functions"
        },
        "summary": {
          "fa": "بسته‌بندی یه تیکه کد داخل `func` تا هر وقت خواستی با اسمش صداش بزنی.",
          "en": "Group reusable statements inside a named `func` and call it when needed."
        },
        "minutes": 4
      },
      {
        "id": "ch07-02",
        "number": 33,
        "chapterId": "ch07",
        "title": {
          "fa": "پارامترهای تابع (Parameters)",
          "en": "Function Parameters"
        },
        "summary": {
          "fa": "فرستادن اطلاعات ورودی به تابع (`name string`)، چند پارامتر و نوشتن کوتاهِ پارامترهای هم‌نوع (`a, b int`).",
          "en": "Pass data into functions using parameters (`name string`), multiple parameters, and shared types (`a, b int`)."
        },
        "minutes": 5
      },
      {
        "id": "ch07-03",
        "number": 34,
        "chapterId": "ch07",
        "title": {
          "fa": "مقادیر بازگشتی (Return Values)",
          "en": "Return Values"
        },
        "summary": {
          "fa": "برگرداندن نتیجه از تابع با `return`، خروجی‌های اسم‌دار و برگرداندن چند مقدار هم‌زمان.",
          "en": "Return results from functions with `return`, named return values, and multiple return values."
        },
        "minutes": 5
      },
      {
        "id": "ch07-04",
        "number": 35,
        "chapterId": "ch07",
        "title": {
          "fa": "توابع بازگشتی (Recursion)",
          "en": "Recursion"
        },
        "summary": {
          "fa": "وقتی یه تابع خودش رو صدا می‌زنه، و شرط توقف (Base Case) برای جلوگیری از تکرار بی‌نهایت.",
          "en": "Write functions that call themselves with a clear base case to stop."
        },
        "minutes": 5
      },
      {
        "id": "ch07-05",
        "number": 36,
        "chapterId": "ch07",
        "title": {
          "fa": "ساختارها (`Structs`)",
          "en": "Structs"
        },
        "summary": {
          "fa": "جمع کردن چند فیلدِ با نوع‌های مختلف داخل یه ساختارِ واحد با `type ... struct`.",
          "en": "Group related fields of different types into one custom `struct` type."
        },
        "minutes": 5
      },
      {
        "id": "ch07-06",
        "number": 37,
        "chapterId": "ch07",
        "title": {
          "fa": "مپ‌ها (`Maps`)",
          "en": "Maps"
        },
        "summary": {
          "fa": "ذخیرهٔ جفت‌های کلید-مقدار با `map[K]V` و `make`، بررسی وجود کلید با `v, ok`، حذف با `delete` و پیمایش با `range`.",
          "en": "Store key-value pairs with `map[K]V`, check keys with `v, ok`, delete entries, and loop with `range`."
        },
        "minutes": 6
      }
    ]
  },
  {
    "id": "ch08",
    "number": 8,
    "title": {
      "fa": "رشته‌های عمیق، پوینتر، متد و اینترفیس",
      "en": "Runes, strconv, Pointers, Methods & Interfaces"
    },
    "subtitle": {
      "fa": "بخش پیشرفته: کاراکترهای UTF-8 و `rune`، تبدیل `strconv`، پوینترها، متدهای `*T`، ترکیب `struct`، اینترفیس‌ها و `fmt.Stringer`",
      "en": "Advanced track: UTF-8 `rune`s & `strings`, `strconv`, pointers, `*T` methods, embedding, interfaces & `fmt.Stringer`"
    },
    "isAdvanced": true,
    "lessons": [
      {
        "id": "ch08-01",
        "number": 38,
        "chapterId": "ch08",
        "title": {
          "fa": "رشته‌ها، Runeها و پکیج `strings`",
          "en": "Strings, Runes & the strings Package"
        },
        "summary": {
          "fa": "چرا `len(s)` بایت می‌شمره نه حرف، کار با `rune`، رشته‌های خام `` `...` `` و ابزارهای پکیج `strings`.",
          "en": "Why `len(s)` counts UTF-8 bytes, iterating `rune`s, raw backtick strings, and common `strings` helpers."
        },
        "minutes": 6
      },
      {
        "id": "ch08-02",
        "number": 39,
        "chapterId": "ch08",
        "title": {
          "fa": "تبدیل رشته و عدد با پکیج `strconv`",
          "en": "String Conversions with strconv"
        },
        "summary": {
          "fa": "تبدیل متن به عدد صحیح، اعشاری و بولی (و برعکس) با مدیریت خطا توسط پکیج استاندارد `strconv`.",
          "en": "Parse and format integers, floats, and booleans reliably using `strconv`."
        },
        "minutes": 5
      },
      {
        "id": "ch08-03",
        "number": 40,
        "chapterId": "ch08",
        "title": {
          "fa": "اشاره‌گرها (`&` و `*`)",
          "en": "Pointers (& and *)"
        },
        "summary": {
          "fa": "گرفتن آدرس حافظه با `&`، خواندن و تغییر مقدار اصلی با `*` و چک کردن `nil`.",
          "en": "Take addresses with `&`, dereference with `*` to modify values in place, and guard against `nil`."
        },
        "minutes": 6
      },
      {
        "id": "ch08-04",
        "number": 41,
        "chapterId": "ch08",
        "title": {
          "fa": "متدها و گیرندهٔ پوینتری (`*T`)",
          "en": "Methods & Pointer Receivers (*T)"
        },
        "summary": {
          "fa": "چسباندن تابع به `struct` به اسم متد، و فرق گیرندهٔ مقداری `(T)` با گیرندهٔ پوینتری `(*T)`.",
          "en": "Attach methods to defined types and choose between value `(T)` and pointer `(*T)` receivers."
        },
        "minutes": 6
      },
      {
        "id": "ch08-05",
        "number": 42,
        "chapterId": "ch08",
        "title": {
          "fa": "ترکیب استراکت‌ها (`Struct Embedding`)",
          "en": "Struct Embedding"
        },
        "summary": {
          "fa": "قرار دادن یه استراکت بدون اسم فیلد توی استراکت دیگه و بالا کشیده شدن متدها و فیلدهاش.",
          "en": "Compose structs without inheritance by embedding inner structs and promoting their fields and methods."
        },
        "minutes": 5
      },
      {
        "id": "ch08-06",
        "number": 43,
        "chapterId": "ch08",
        "title": {
          "fa": "اینترفیس‌ها، `any` و بررسی نوع (`Type Assertion`)",
          "en": "Interfaces, any & Type Assertions"
        },
        "summary": {
          "fa": "قراردادهای رفتاری بدون `implements`، پذیرش همه‌چیز با `any` و باز کردن ایمن مقدار واقعی با `v, ok := x.(T)`.",
          "en": "Implicit interfaces without `implements`, generic `any` values, and safe `v, ok := x.(T)` type assertions."
        },
        "minutes": 7
      },
      {
        "id": "ch08-07",
        "number": 44,
        "chapterId": "ch08",
        "title": {
          "fa": "قالب‌بندی سفارشی با `fmt.Stringer`",
          "en": "Custom Formatting with fmt.Stringer"
        },
        "summary": {
          "fa": "نوشتن متد `String() string` روی نوع‌های خودت تا `fmt.Println` و `%v` خودکار مرتب چاپشون کنن.",
          "en": "Implement `String() string` so `fmt.Println` and `%v` format your custom types automatically."
        },
        "minutes": 5
      }
    ]
  },
  {
    "id": "ch09",
    "number": 9,
    "title": {
      "fa": "مدیریت خطا، defer/panic و پکیج‌ها",
      "en": "Error Handling, defer/panic & Packages"
    },
    "subtitle": {
      "fa": "بخش پیشرفته: خطا به‌عنوان مقدار (`error`)، بررسی استاندارد خطا، `defer`/`panic`/`recover` و سازمان‌دهی پکیج‌ها",
      "en": "Advanced track: `error` values, idiomatic error checking, `defer`/`panic`/`recover`, and package exports"
    },
    "isAdvanced": true,
    "lessons": [
      {
        "id": "ch09-01",
        "number": 45,
        "chapterId": "ch09",
        "title": {
          "fa": "مدیریت خطا (`errors.New` و `fmt.Errorf`)",
          "en": "Error Handling (errors.New & fmt.Errorf)"
        },
        "summary": {
          "fa": "چرا خطا توی Go یه مقدار عادیه، ساخت خطا با `errors.New` و `fmt.Errorf`، و بسته‌بندی با `%w` و `errors.Is`.",
          "en": "Errors as ordinary values with Go’s `error` interface, `errors.New`, `fmt.Errorf`, `%w`, and `errors.Is`."
        },
        "minutes": 6
      },
      {
        "id": "ch09-02",
        "number": 46,
        "chapterId": "ch09",
        "title": {
          "fa": "بررسی و برگرداندن استاندارد خطاها",
          "en": "Checking & Returning Errors Idiomatically"
        },
        "summary": {
          "fa": "الگوی `if err != nil`، رد کردن خطا به تابع بالاتر و چرا نباید با `_` خطای ورودی رو قورت بدی.",
          "en": "Guard early with `if err != nil`, add caller context when propagating, and never ignore errors with `_`."
        },
        "minutes": 5
      },
      {
        "id": "ch09-03",
        "number": 47,
        "chapterId": "ch09",
        "title": {
          "fa": "دستورهای `defer`، `panic` و `recover`",
          "en": "defer, panic & recover"
        },
        "summary": {
          "fa": "به تعویق انداختن پاک‌سازی با `defer` (به ترتیب معکوس)، توقف اضطراری با `panic` و مهارش با `recover`.",
          "en": "Schedule cleanup calls in LIFO order with `defer`, abort with `panic`, and recover cleanly inside a deferred function."
        },
        "minutes": 6
      },
      {
        "id": "ch09-04",
        "number": 48,
        "chapterId": "ch09",
        "title": {
          "fa": "پکیج‌ها و شناسه‌های عمومی (`Exported`)",
          "en": "Packages & Exported Identifiers"
        },
        "summary": {
          "fa": "چیدمان ماژول (`go.mod`)، فرق حروف بزرگ (عمومی) و حروف کوچک (خصوصی) و استفاده از چند پکیج کنار هم.",
          "en": "Module organization (`go.mod`), capitalization rules for exported symbols, and combining standard packages."
        },
        "minutes": 5
      }
    ]
  },
  {
    "id": "ch10",
    "number": 10,
    "title": {
      "fa": "هم‌زمانی و پروژهٔ پایانی",
      "en": "Concurrency & Capstone"
    },
    "subtitle": {
      "fa": "بخش پیشرفته: گوروتین‌ها (`go`)، کانال‌ها (`chan`)، بستن کانال و `Deadlock`، `select` و `WaitGroup` و پروژهٔ پایانی",
      "en": "Advanced track: goroutines, unbuffered & buffered channels, `close`/`range`/deadlocks, `select` & `WaitGroup`, and capstone"
    },
    "isAdvanced": true,
    "lessons": [
      {
        "id": "ch10-01",
        "number": 49,
        "chapterId": "ch10",
        "title": {
          "fa": "گوروتین‌ها (کلمهٔ کلیدی `go`)",
          "en": "Goroutines (The go Keyword)"
        },
        "summary": {
          "fa": "اجرای هم‌روند یه تابع با یه کلمهٔ `go`، سبک بودن گوروتین‌ها و چرا نباید اجازه بدی `main` زودتر تموم شه.",
          "en": "Launch lightweight concurrent tasks with `go` and wait for them properly before `main` exits."
        },
        "minutes": 6
      },
      {
        "id": "ch10-02",
        "number": 50,
        "chapterId": "ch10",
        "title": {
          "fa": "کانال‌ها (`chan`، بی‌بافر و بافردار)",
          "en": "Channels (Unbuffered & Buffered)"
        },
        "summary": {
          "fa": "ارسال و دریافت امنِ داده بین گوروتین‌ها با `<-`، فرق کانال هم‌گام با کانال بافردار `make(chan T, n)`.",
          "en": "Pass typed values between goroutines with `<-`, contrasting unbuffered rendezvous with buffered `make(chan T, n)`."
        },
        "minutes": 6
      },
      {
        "id": "ch10-03",
        "number": 51,
        "chapterId": "ch10",
        "title": {
          "fa": "بستن کانال (`close`)، `range` و پیشگیری از `Deadlock`",
          "en": "close, range & Deadlock Prevention"
        },
        "summary": {
          "fa": "اعلام پایانِ ارسال با `close(ch)`، پیمایش خودکار با `for v := range ch` و تشخیص بسته شدن کانال.",
          "en": "Close channels from the sender side, drain cleanly with `for v := range ch`, and prevent deadlocks."
        },
        "minutes": 6
      },
      {
        "id": "ch10-04",
        "number": 52,
        "chapterId": "ch10",
        "title": {
          "fa": "دستور `select` و `sync.WaitGroup`",
          "en": "select & sync.WaitGroup"
        },
        "summary": {
          "fa": "انتظار هم‌زمان روی چند کانال با `select`، تایم‌اوت با `time.After` و صبر برای دستهٔ گوروتین‌ها با `WaitGroup`.",
          "en": "Multiplex channels with `select`, non-blocking `default` / timeouts, and wait for goroutine batches with `sync.WaitGroup`."
        },
        "minutes": 6
      },
      {
        "id": "ch10-05",
        "number": 53,
        "chapterId": "ch10",
        "title": {
          "fa": "جمع‌بندی: استخر کارگر و بررسی هزینه",
          "en": "Capstone: Concurrent Worker Pool"
        },
        "summary": {
          "fa": "ترکیب استراکت، خطا، اسلایس، کانال و `WaitGroup` برای ساخت یک استخر کارگر هم‌روند.",
          "en": "Combine structs, errors, slices, channels, and `WaitGroup` in a practical worker pool pattern."
        },
        "minutes": 8
      }
    ]
  }
];
export const ALL_LESSON_META: LessonMeta[] = CHAPTER_META.flatMap((ch) => ch.lessons);

export const TOTAL_LESSONS = ALL_LESSON_META.length;

export function getLessonMetaById(id: string): LessonMeta | undefined {
  return ALL_LESSON_META.find((l) => l.id === id);
}

export function getChapterMetaForLesson(lessonId: string): ChapterMeta | undefined {
  return CHAPTER_META.find((ch) => ch.lessons.some((l) => l.id === lessonId));
}

const CHAPTER_LOADERS: Record<string, () => Promise<Chapter>> = {
  ch01: () => import('./chapters/ch01_foundations').then((m) => m.CH01_FOUNDATIONS),
  ch02: () => import('./chapters/ch02_variables').then((m) => m.CH02_VARIABLES),
  ch03: () => import('./chapters/ch03_types_operators').then((m) => m.CH03_TYPES_OPERATORS),
  ch04: () => import('./chapters/ch04_strings_runes').then((m) => m.CH04_STRINGS_RUNES),
  ch05: () => import('./chapters/ch05_control_flow').then((m) => m.CH05_CONTROL_FLOW),
  ch06: () => import('./chapters/ch06_collections').then((m) => m.CH06_COLLECTIONS),
  ch07: () => import('./chapters/ch07_functions').then((m) => m.CH07_FUNCTIONS),
  ch08: () => import('./chapters/ch08_structs_interfaces').then((m) => m.CH08_STRUCTS_INTERFACES),
  ch09: () => import('./chapters/ch09_errors_packages').then((m) => m.CH09_ERRORS_PACKAGES),
  ch10: () => import('./chapters/ch10_concurrency').then((m) => m.CH10_CONCURRENCY),
};

const chapterCache = new Map<string, Chapter>();

export function getCachedChapter(chapterId: string): Chapter | undefined {
  return chapterCache.get(chapterId);
}

export async function loadChapter(chapterId: string): Promise<Chapter> {
  const cached = chapterCache.get(chapterId);
  if (cached) return cached;
  const loader = CHAPTER_LOADERS[chapterId];
  if (!loader) {
    throw new Error(`Unknown chapter id: ${chapterId}`);
  }
  const ch = await loader();
  chapterCache.set(chapterId, ch);
  return ch;
}

export async function loadAllChapters(): Promise<Chapter[]> {
  return Promise.all(CHAPTER_META.map((ch) => loadChapter(ch.id)));
}
