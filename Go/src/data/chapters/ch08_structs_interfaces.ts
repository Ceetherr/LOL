import type { Chapter } from '../../types';

export const CH08_STRUCTS_INTERFACES: Chapter = {
  id: 'ch08',
  number: 8,
  isAdvanced: true,
  title: { fa: 'رشته‌های عمیق، پوینتر، متد و اینترفیس', en: 'Runes, strconv, Pointers, Methods & Interfaces' },
  subtitle: {
    fa: 'بخش پیشرفته: کاراکترهای UTF-8 و `rune`، تبدیل `strconv`، پوینترها، متدهای `*T`، ترکیب `struct`، اینترفیس‌ها و `fmt.Stringer`',
    en: 'Advanced track: UTF-8 `rune`s & `strings`, `strconv`, pointers, `*T` methods, embedding, interfaces & `fmt.Stringer`',
  },
  lessons: [
    {
      id: 'ch08-01',
      number: 38,
      chapterId: 'ch08',
      title: { fa: 'رشته‌ها، Runeها و پکیج `strings`', en: 'Strings, Runes & the strings Package' },
      summary: {
        fa: 'چرا `len(s)` بایت می‌شمره نه حرف، کار با `rune`، رشته‌های خام `` `...` `` و ابزارهای پکیج `strings`.',
        en: 'Why `len(s)` counts UTF-8 bytes, iterating `rune`s, raw backtick strings, and common `strings` helpers.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'توی Go هر `string` یه رشتهٔ تغییرناپذیر از بایت‌های UTF-8 هست و هر کاراکتر یونیکد (مثل حرف فارسی یا ایموجی) به اسم `rune` شناخته می‌شه.',
          en: 'In Go, a `string` is an immutable sequence of UTF-8 bytes, and each Unicode character is represented by a `rune`.',
        },
        {
          fa: 'وقتی توی پیامک یا فرم ثبت‌نام متن فارسی یا ایموجی می‌گیری، اگه بخوای طول یا تک‌تک حروف رو بشمری `len("سلام")` به جای ۴ می‌گه ۸ چون هر حرف فارسی دو بایته؛ اینجاست که `for _, r := range s` و `utf8.RuneCountInString` به دادت می‌رسن.',
          en: 'For Persian text or emoji, `len("سلام")` returns 8 bytes instead of 4 characters—so `for _, r := range s` and `utf8.RuneCountInString` decode full characters properly.',
        },
        {
          fa: 'برای متن‌های چندخطی هم به جای `"..."` می‌تونی از بَک‌تیک `` `...` `` استفاده کنی تا `\\n` و کوتیشن‌ها رو بدون فرار (`escape`) بنویسی، و با پکیج `strings` متن‌ها رو تیکه‌تیکه، جست‌وجو یا مرتب کنی.',
          en: 'Use raw backtick literals (`` `...` ``) for multi-line strings without escape codes, and use the standard `strings` package to trim, split, join, and replace text.',
        },
      ],
      syntaxTemplate: {
        code: `utf8.RuneCountInString(s)
for i, r := range s { ... }
strings.TrimSpace(s)`,
        notes: [
          {
            token: 'utf8.RuneCountInString(s)',
            explain: {
              fa: 'تعداد واقعی کاراکترها (`rune`) رو می‌شمره، نه تعداد بایت‌ها رو.',
              en: 'Counts actual Unicode characters (`rune`s) rather than raw bytes.',
            },
          },
          {
            token: 'for i, r := range s',
            explain: {
              fa: 'توی هر دور `i` اندیس بایت شروع کاراکتره و `r` خود حرف (`rune`) هست.',
              en: 'Decodes each UTF-8 character as `r` (`rune`) with its starting byte offset `i`.',
            },
          },
          {
            token: '`raw\\ntext`',
            explain: {
              fa: 'رشتهٔ خام داخل بک‌تیک؛ کاراکترهای `\\n` رو عیناً نگه می‌داره و خط جدید واقعی می‌پذیره.',
              en: 'Raw string literal; backslashes stay literal and newlines work directly.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-01-ex1',
          title: { fa: 'شمارش بایت در برابر کاراکتر (`rune`)', en: 'Bytes vs Rune Count' },
          description: {
            fa: 'مقایسهٔ `len(s)` با `utf8.RuneCountInString(s)` روی متن فارسی.',
            en: 'Compare byte length vs Unicode rune count on UTF-8 text.',
          },
          code: `package main

import (
\t"fmt"
\t"unicode/utf8"
)

func main() {
\tword := "گو!"
\tfmt.Println("bytes:", len(word), "runes:", utf8.RuneCountInString(word))
}`,
          expectedOutput: 'bytes: 5 runes: 3',
          outputVerified: false,
        },
        {
          id: 'ch08-01-ex2',
          title: { fa: 'رشتهٔ خام و ابزارهای `strings`', en: 'Raw Strings & strings Helpers' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: مرتب کردن ورودی با `strings.TrimSpace`، `strings.Fields` و `strings.Join`.',
            en: 'One new idea: tidy text using `strings.TrimSpace`, `strings.Fields`, and `strings.Join`.',
          },
          code: `package main

import (
\t"fmt"
\t"strings"
)

func main() {
\traw := \`  go   rust   zig  \`
\twords := strings.Fields(strings.TrimSpace(raw))
\tfmt.Println(strings.Join(words, " | "))
\tfmt.Println(strings.Contains(raw, "rust"), strings.EqualFold("Go", "go"))
}`,
          expectedOutput: 'go | rust | zig\ntrue true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کاربردی‌ترین توابع رشته‌ای', en: 'Handy String & Rune Tools' },
        headers: [
          { fa: 'دستور', en: 'Function' },
          { fa: 'کاربرد', en: 'Purpose' },
        ],
        rows: [
          [{ fa: '`utf8.RuneCountInString(s)`', en: '`utf8.RuneCountInString(s)`' }, { fa: 'شمارش کاراکترهای واقعی UTF-8', en: 'Count actual Unicode characters' }],
          [{ fa: '`strings.TrimSpace(s)`', en: '`strings.TrimSpace(s)`' }, { fa: 'حذف فاصله‌های اول و آخر متن', en: 'Remove leading/trailing whitespace' }],
          [{ fa: '`strings.Split(s, sep)`', en: '`strings.Split(s, sep)`' }, { fa: 'برش متن به اسلایس بر اساس جداکننده', en: 'Split string into a slice' }],
          [{ fa: '`strings.Join(xs, sep)`', en: '`strings.Join(xs, sep)`' }, { fa: 'چسباندن اسلایس به یک متن', en: 'Join slice elements into one string' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تغییر مستقیم کاراکتر رشته با `s[0] = ...`', en: 'Trying to Mutate s[0] Directly' },
          detail: {
            fa: 'رشته‌ها توی Go تغییرناپذیرن (`immutable`)؛ نمی‌تونی بنویسی `s[0] = \'A\'`. اگه تغییر لازم داری تبدیلش کن به `[]rune(s)`، عوضش کن و دوباره `string(...)` بگیر.',
            en: 'Strings cannot be mutated in place (`s[0] = ...` fails). Convert to `[]rune`, modify, and convert back with `string(runes)`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\tword := "گو!"',
          explain: {
            fa: 'دو حرف فارسی هر کدوم ۲ بایتن و `!` ۱ بایته؛ جمعاً ۵ بایت ولی ۳ تا کاراکتر واقعی.',
            en: 'Two 2-byte characters plus one 1-byte `!` equal 5 bytes and 3 runes.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-01-1',
          prompt: { fa: 'تابع `len("سلام")` توی Go چی برمی‌گردونه؟', en: 'What does `len("سلام")` return in Go?' },
          options: [
            { fa: 'تعداد بایت‌های UTF-8 (یعنی ۸)', en: 'The number of UTF-8 bytes (8)' },
            { fa: 'تعداد حروف فارسی (یعنی ۴)', en: 'The number of Persian letters (4)' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`len(s)` روی رشته همیشه تعداد بایت‌ها رو می‌شمره؛ برای تعداد حرف‌ها از `utf8.RuneCountInString` استفاده کن.',
            en: '`len(s)` always counts raw bytes; use `utf8.RuneCountInString` for rune counts.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'می‌خوایم تعداد حروفِ کلمهٔ `"گو!"` (۳ کاراکتر) رو چاپ کنیم ولی `len` تعداد بایت‌ها (۵) رو برمی‌گردونه! با `utf8.RuneCountInString` درستش کن.',
          en: '`len("گو!")` counts UTF-8 bytes (5) instead of characters (3). Switch to `utf8.RuneCountInString`.',
        },
        brokenCode: `package main

import (
\t"fmt"
\t"unicode/utf8"
)

func main() {
\t_ = utf8.RuneCountInString
\tword := "گو!"
\tfmt.Println(len(word))
}`,
        hint: {
          fa: 'به جای `len(word)` بنویس `utf8.RuneCountInString(word)`.',
          en: 'Replace `len(word)` with `utf8.RuneCountInString(word)`.',
        },
        fixedCode: `package main

import (
\t"fmt"
\t"unicode/utf8"
)

func main() {
\tword := "گو!"
\tfmt.Println(utf8.RuneCountInString(word))
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `CleanJoin(csv string) string` رو بنویس که یک متن با ویرگول رو از وسط `,` جدا کنه، فاصلهٔ دور هر تیکه رو با `strings.TrimSpace` پاک کنه و با `" - "` به هم بچسبونه.',
          en: 'Implement `CleanJoin(csv string) string` that splits `csv` on `","`, trims spaces around each part, and joins them with `" - "`.',
        },
        starterCode: `package main

import (
\t"fmt"
\t"strings"
)

func CleanJoin(csv string) string {
\tparts := strings.Split(csv, ",")
\t_ = parts
\treturn ""
}

func main() {
\tfmt.Println(CleanJoin(" go , rust , python "))
}`,
        testCode: `package main

import "testing"

func TestCleanJoin(t *testing.T) {
\tgot := CleanJoin(" go , rust , python ")
\tif got != "go - rust - python" {
\t\tt.Errorf("got %q, want %q", got, "go - rust - python")
\t}
}`,
        solutionCode: `package main

import (
\t"fmt"
\t"strings"
)

func CleanJoin(csv string) string {
\tparts := strings.Split(csv, ",")
\tfor i, p := range parts {
\t\tparts[i] = strings.TrimSpace(p)
\t}
\treturn strings.Join(parts, " - ")
}

func main() {
\tfmt.Println(CleanJoin(" go , rust , python "))
}`,
        hint: {
          fa: 'توی یک حلقهٔ `for i, p := range parts` هر عضو رو `strings.TrimSpace(p)` کن و آخرش `strings.Join(parts, " - ")` رو برگردون.',
          en: 'Loop over `parts` trimming each entry with `strings.TrimSpace`, then return `strings.Join(parts, " - ")`.',
        },
      },
    },
    {
      id: 'ch08-02',
      number: 39,
      chapterId: 'ch08',
      title: { fa: 'تبدیل رشته و عدد با پکیج `strconv`', en: 'String Conversions with strconv' },
      summary: {
        fa: 'تبدیل متن به عدد صحیح، اعشاری و بولی (و برعکس) با مدیریت خطا توسط پکیج استاندارد `strconv`.',
        en: 'Parse and format integers, floats, and booleans reliably using `strconv`.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'پکیج `strconv` کارش تبدیل بین `string` و نوع‌های عددی و بولی (`int`، `float64`، `bool`) هست.',
          en: 'The `strconv` package converts between `string` values and numeric or boolean primitives.',
        },
        {
          fa: 'تبدیل ساده مثل `int("42")` توی Go کار نمی‌کنه؛ اگه توی فرم وب کاربر سن یا قیمت رو به‌صورت متن بفرسته، برای تبدیل واقعی متن `"42"` به عدد `42` حتماً باید از `strconv.Atoi` استفاده کنی و خطاش رو هم چک کنی.',
          en: 'A conversion like `int("42")` is illegal in Go; when reading user input or config text, use `strconv.Atoi` and check the returned `error`.',
        },
        {
          fa: 'برای برعکسش (تبدیل عدد `42` به متن `"42"`) هم از `strconv.Itoa(42)` استفاده می‌کنی که سریع و بی‌خطاست، و برای اعشار و بولی `strconv.ParseFloat` و `strconv.ParseBool` رو داریم.',
          en: 'Going from `int` to `string` uses `strconv.Itoa`, while `strconv.ParseFloat` and `strconv.ParseBool` handle floats and booleans.',
        },
      ],
      syntaxTemplate: {
        code: `n, err := strconv.Atoi(s)
text := strconv.Itoa(n)`,
        notes: [
          {
            token: 'strconv.Atoi(s)',
            explain: {
              fa: 'متن رو به `int` تبدیل می‌کنه و دو مقدار (`int`, `error`) برمی‌گردونه.',
              en: 'Parses an integer string and returns `(int, error)`.',
            },
          },
          {
            token: 'strconv.Itoa(n)',
            explain: {
              fa: 'عدد صحیح `n` رو مستقیم به `string` تبدیل می‌کنه.',
              en: 'Converts an `int` directly into its decimal string.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-02-ex1',
          title: { fa: 'تبدیل دوطرفه با `Atoi` و `Itoa`', en: 'Round-Trip with Atoi & Itoa' },
          description: {
            fa: 'تبدیل متن `"25"` به عدد، اضافه کردن ۵ و برگردوندن به متن.',
            en: 'Parse `"25"` to an `int`, add 5, and format it back.',
          },
          code: `package main

import (
\t"fmt"
\t"strconv"
)

func main() {
\tn, err := strconv.Atoi("25")
\tif err != nil {
\t\tfmt.Println("bad number")
\t\treturn
\t}
\tfmt.Println("next:", strconv.Itoa(n+5))
}`,
          expectedOutput: 'next: 30',
          outputVerified: false,
        },
        {
          id: 'ch08-02-ex2',
          title: { fa: 'پارس اعشار و بولی با `ParseFloat` و `ParseBool`', en: 'Parsing Floats and Booleans' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: گرفتن عدد اعشاری و مقدار درست/غلط از رشته و نمایش مبنای ۲ با `FormatInt`.',
            en: 'One new idea: parse a float and boolean, and format a number in binary with `FormatInt`.',
          },
          code: `package main

import (
\t"fmt"
\t"strconv"
)

func main() {
\trate, _ := strconv.ParseFloat("3.14", 64)
\tflag, _ := strconv.ParseBool("true")
\tfmt.Println(rate, flag, strconv.FormatInt(10, 2))
}`,
          expectedOutput: '3.14 true 1010',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'توابع کلیدی `strconv`', en: 'Core strconv Functions' },
        headers: [
          { fa: 'تابع', en: 'Function' },
          { fa: 'تبدیل', en: 'Conversion' },
        ],
        rows: [
          [{ fa: '`strconv.Atoi(s)`', en: '`strconv.Atoi(s)`' }, { fa: 'متن به عدد (`int, error`)', en: '`string` to `(int, error)`' }],
          [{ fa: '`strconv.Itoa(n)`', en: '`strconv.Itoa(n)`' }, { fa: 'عدد صحیح به متن (`string`)', en: '`int` to `string`' }],
          [{ fa: '`strconv.ParseFloat(s, 64)`', en: '`strconv.ParseFloat(s, 64)`' }, { fa: 'متن به اعشار (`float64, error`)', en: '`string` to `(float64, error)`' }],
          [{ fa: '`strconv.ParseBool(s)`', en: '`strconv.ParseBool(s)`' }, { fa: 'متن به بولی (`bool, error`)', en: '`string` to `(bool, error)`' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'ریختن خروجی `Atoi` توی یه متغیر تکی', en: 'Assigning Atoi to One Variable' },
          detail: {
            fa: '`strconv.Atoi` همیشه دو مقدار برمی‌گردونه (`int` و `error`)؛ نوشتن `var n int = strconv.Atoi("123")` خطای کامپایل می‌ده.',
            en: '`strconv.Atoi` returns two values `(int, error)`; storing it in a single variable is a compile error.',
          },
        },
      ],
      walkthrough: [
        {
          line: 9,
          code: '\tn, err := strconv.Atoi("25")',
          explain: {
            fa: 'هم عدد رو می‌گیره هم خطا رو؛ اگه متن مثلاً `"abc"` باشه `err` غیرِ `nil` می‌شه.',
            en: 'Captures both the parsed integer and any parse error.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-02-1',
          prompt: { fa: 'برای تبدیل `int` به `string` (مثلاً `99` به `"99"`) کدوم گزینه درسته؟', en: 'Which converts `99` (`int`) to `"99"` (`string`)?' },
          options: [
            { fa: 'strconv.Itoa(99)', en: 'strconv.Itoa(99)' },
            { fa: 'string(99)', en: 'string(99)' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`string(99)` حرف ASCII کد ۹۹ یعنی `"c"` رو می‌سازه، ولی `strconv.Itoa(99)` رشتهٔ `"99"` رو می‌ده.',
            en: '`string(99)` produces `"c"` (Unicode code point 99), whereas `strconv.Itoa(99)` yields `"99"`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'تابع `strconv.Atoi` دو مقدار برمی‌گردونه، نه یه مقدار! خطا رو هم کنار `n` دریافت کن تا کد درست کامپایل بشه.',
          en: '`strconv.Atoi` returns `(int, error)` so it cannot fit in a single variable declaration. Capture `n, err := strconv.Atoi("123")`.',
        },
        brokenCode: `package main

import (
\t"fmt"
\t"strconv"
)

func main() {
\tvar n int = strconv.Atoi("123")
\tfmt.Println(n)
}`,
        hint: {
          fa: 'بنویس `n, err := strconv.Atoi("123")` و بعد `if err != nil { return }`.',
          en: 'Use `n, err := strconv.Atoi("123")` and check `err`.',
        },
        fixedCode: `package main

import (
\t"fmt"
\t"strconv"
)

func main() {
\tn, err := strconv.Atoi("123")
\tif err != nil {
\t\treturn
\t}
\tfmt.Println(n)
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `AddStrings(a, b string) (int, error)` رو بنویس که دو متن عددی رو با `strconv.Atoi` تبدیل کنه و جمعشون رو برگردونه (اگه هر کدوم خراب بود `0, err` بده).',
          en: 'Implement `AddStrings(a, b string) (int, error)` parsing both strings with `strconv.Atoi` and returning their sum (or `0, err` on failure).',
        },
        starterCode: `package main

import (
\t"fmt"
\t"strconv"
)

func AddStrings(a, b string) (int, error) {
\t_ = strconv.Atoi
\treturn 0, nil
}

func main() {
\tfmt.Println(AddStrings("14", "28"))
}`,
        testCode: `package main

import "testing"

func TestAddStrings(t *testing.T) {
\tif sum, err := AddStrings("14", "28"); err != nil || sum != 42 {
\t\tt.Errorf("got (%d, %v), want (42, nil)", sum, err)
\t}
\tif _, err := AddStrings("x", "5"); err == nil {
\t\tt.Errorf("expected error for invalid number")
\t}
}`,
        solutionCode: `package main

import (
\t"fmt"
\t"strconv"
)

func AddStrings(a, b string) (int, error) {
\tx, err := strconv.Atoi(a)
\tif err != nil {
\t\treturn 0, err
\t}
\ty, err := strconv.Atoi(b)
\tif err != nil {
\t\treturn 0, err
\t}
\treturn x + y, nil
}

func main() {
\tfmt.Println(AddStrings("14", "28"))
}`,
        hint: {
          fa: 'اول `a` و بعد `b` رو با `strconv.Atoi` تبدیل کن و در هر مرحله `if err != nil` رو چک کن.',
          en: 'Parse `a` then `b` with `strconv.Atoi`, returning `0, err` immediately on error.',
        },
      },
    },
    {
      id: 'ch08-03',
      number: 40,
      chapterId: 'ch08',
      title: { fa: 'اشاره‌گرها (`&` و `*`)', en: 'Pointers (& and *)' },
      summary: {
        fa: 'گرفتن آدرس حافظه با `&`، خواندن و تغییر مقدار اصلی با `*` و چک کردن `nil`.',
        en: 'Take addresses with `&`, dereference with `*` to modify values in place, and guard against `nil`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'اشاره‌گر (`pointer`) یه متغیره که به جای خودِ عدد یا متن، آدرسِ خونهٔ حافظهٔ یه متغیر دیگه رو نگه می‌داره.',
          en: 'A pointer holds the memory address of a value rather than holding a copy of the value itself.',
        },
        {
          fa: 'معمولاً توی Go وقتی متغیری رو به تابع پاس می‌دی یه کپی ازش ساخته می‌شه و تغییرش روی متغیر اصلی اثر نداره؛ اگه بخوای تابع دقیقاً همون متغیرِ بیرونی (مثلاً امتیاز یا موجودی کیف پول) رو تغییر بده، با `&` آدرسش رو می‌فرستی و با `*` عوضش می‌کنی.',
          en: 'Because Go passes arguments by value, passing `&score` lets a function mutate the caller’s variable directly instead of modifying a local copy.',
        },
        {
          fa: 'روی پوینترِ خالی (`nil`) هرگز نمی‌شه `*p` خوند یا نوشت و برنامه می‌ترکه (`panic`)؛ همیشه قبلش `if p != nil` بذار. توی Go ریاضیات پوینتر مثل `p++` هم ممنوعه تا کار با حافظه ساده و امن بمونه.',
          en: 'A zero-valued pointer is `nil`; always guard `p != nil` before dereferencing `*p`. Unlike C, Go forbids pointer arithmetic (`p++`).',
        },
      ],
      syntaxTemplate: {
        code: `p := &x
*p = 20`,
        notes: [
          {
            token: '&x',
            explain: {
              fa: 'آدرس حافظهٔ متغیر `x` رو می‌گیره (مثلاً نوعش می‌شه `*int`).',
              en: 'Produces a pointer to `x` (of type `*T`).',
            },
          },
          {
            token: '*p',
            explain: {
              fa: 'به خودِ مقداری که `p` بهش اشاره می‌کنه سر می‌زنه؛ هم برای خوندن هم تغییر دادن.',
              en: 'Dereferences `p` to read or update the target variable.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-03-ex1',
          title: { fa: 'تغییر متغیر از داخل تابع با پوینتر', en: 'Mutating via a Pointer' },
          description: {
            fa: 'فرستادن `&score` تا تابع `doubleIt` مقدار اصلی رو دو برابر کنه.',
            en: 'Pass `&score` so `doubleIt` modifies `score` in place.',
          },
          code: `package main

import "fmt"

func doubleIt(p *int) {
\tif p == nil {
\t\treturn
\t}
\t*p *= 2
}

func main() {
\tscore := 21
\tdoubleIt(&score)
\tfmt.Println("score:", score)
}`,
          expectedOutput: 'score: 42',
          outputVerified: false,
        },
        {
          id: 'ch08-03-ex2',
          title: { fa: 'تغییر فیلد `struct` با پوینتر', en: 'Updating Struct Fields via Pointer' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: روی پوینترِ استراکت، Go خودش مستقیم `c.Value` رو می‌فهمه و نیازی به نوشتن `(*c).Value` نیست.',
            en: 'One new idea: Go auto-dereferences `c.Value` on struct pointers.',
          },
          code: `package main

import "fmt"

type Counter struct{ Value int }

func reset(c *Counter) {
\tc.Value = 0
}

func main() {
\tc := &Counter{Value: 9}
\treset(c)
\tfmt.Println(c.Value)
}`,
          expectedOutput: '0',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'عملگرهای پوینتر', en: 'Pointer Basics' },
        headers: [
          { fa: 'نشانه', en: 'Syntax' },
          { fa: 'کاربرد', en: 'Meaning' },
        ],
        rows: [
          [{ fa: '`*int`', en: '`*int`' }, { fa: 'نوع داده: اشاره‌گر به `int`', en: 'Type: pointer to an `int`' }],
          [{ fa: '`&x`', en: '`&x`' }, { fa: 'گرفتن آدرسِ متغیر `x`', en: 'Address of variable `x`' }],
          [{ fa: '`*p`', en: '`*p`' }, { fa: 'خواندن یا نوشتن مقدارِ درون آدرس `p`', en: 'Read or modify target value' }],
          [{ fa: '`new(int)`', en: '`new(int)`' }, { fa: 'ساخت یه `int` صفرشده و برگرداندن آدرسش', en: 'Allocates zeroed `int`, returns `*int`' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن روی پوینترِ `nil`', en: 'Dereferencing a nil Pointer' },
          detail: {
            fa: 'اگه بنویسی `var p *int` و بدون مقداردهی بنویسی `*p = 10`، برنامه همون لحظه می‌ترکه (`nil pointer dereference`).',
            en: 'Writing `*p = 10` when `p` is `nil` panics at runtime.',
          },
        },
      ],
      walkthrough: [
        {
          line: 14,
          code: '\tdoubleIt(&score)',
          explain: {
            fa: 'با `&` آدرس `score` فرستاده می‌شه تا `*p *= 2` روی خودِ `score` اعمال بشه.',
            en: 'Passes `&score` so `*p *= 2` updates `score` in the caller.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-03-1',
          prompt: { fa: 'کدام عملگر آدرس حافظهٔ متغیر `x` را برمی‌گرداند؟', en: 'Which operator returns the address of `x`?' },
          options: [
            { fa: '`&x`', en: '`&x`' },
            { fa: '`*x`', en: '`*x`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: '`&` آدرس رو می‌گیره و `*` مقدار داخل آدرس رو می‌خونه یا عوض می‌کنه.',
            en: '`&` takes the address; `*` dereferences the pointer.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'پوینتر `p` مقدار `nil` داره و `*p = 10` باعث panic می‌شه! یه متغیر `x := 0` بساز و `p := &x` بذار.',
          en: '`p` is `nil`, so `*p = 10` panics. Point `p` to an integer before dereferencing.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tvar p *int
\t*p = 10
\tfmt.Println(*p)
}`,
        hint: {
          fa: '`x := 0` بساز و `p := &x` بنویس.',
          en: 'Initialize `x := 0` and set `p := &x`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tx := 0
\tp := &x
\t*p = 10
\tfmt.Println(*p)
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `SwapPtr(a, b *int)` رو بنویس که مقدار دو متغیر رو در جا با هم جابه‌جا کنه.',
          en: 'Implement `SwapPtr(a, b *int)` to swap the two pointed integers in place.',
        },
        starterCode: `package main

import "fmt"

func SwapPtr(a, b *int) {
\t// مقدار *a و *b رو جابه‌جا کن
}

func main() {
\tx, y := 1, 9
\tSwapPtr(&x, &y)
\tfmt.Println(x, y)
}`,
        testCode: `package main

import "testing"

func TestSwapPtr(t *testing.T) {
\tx, y := 3, 7
\tSwapPtr(&x, &y)
\tif x != 7 || y != 3 {
\t\tt.Errorf("got (%d, %d), want (7, 3)", x, y)
\t}
}`,
        solutionCode: `package main

import "fmt"

func SwapPtr(a, b *int) {
\t*a, *b = *b, *a
}

func main() {
\tx, y := 1, 9
\tSwapPtr(&x, &y)
\tfmt.Println(x, y)
}`,
        hint: {
          fa: 'به صورت هم‌زمان بنویس `*a, *b = *b, *a`.',
          en: 'Write `*a, *b = *b, *a`.',
        },
      },
    },
    {
      id: 'ch08-04',
      number: 41,
      chapterId: 'ch08',
      title: { fa: 'متدها و گیرندهٔ پوینتری (`*T`)', en: 'Methods & Pointer Receivers (*T)' },
      summary: {
        fa: 'چسباندن تابع به `struct` به اسم متد، و فرق گیرندهٔ مقداری `(T)` با گیرندهٔ پوینتری `(*T)`.',
        en: 'Attach methods to defined types and choose between value `(T)` and pointer `(*T)` receivers.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'توی Go متد همون تابعه که بین کلمهٔ `func` و اسم متد یه گیرنده (`receiver`) گرفته تا مستقیم با نقطه روی متغیر صداش بزنی.',
          en: 'A method in Go is a function with a receiver argument between `func` and the method name, called with dot syntax.',
        },
        {
          fa: 'مثلاً روی یه حساب بانکی (`Account`)، متدی که فقط موجودی رو چاپ می‌کنه کپی می‌گیره (`(a Account)`), اما متدی مثل واریز (`Deposit`) که باید موجودیِ خودِ حساب رو بالا ببره حتماً باید گیرندهٔ پوینتری `(a *Account)` داشته باشه.',
          en: 'Read-only methods like `Display` can use a value receiver `(a Account)`, whereas mutating methods like `Deposit` require a pointer receiver `(a *Account)`.',
        },
        {
          fa: 'نکتهٔ راحت Go: اگه متغیر قابل آدرس‌دهی باشه و بنویسی `acc.Deposit(25)`، خود Go با اینکه `Deposit` روی `*Account` تعریف شده خودکار `&acc` رو می‌فرسته؛ همچنین روی هر نوع نام‌دار محلی (مثل `type Celsius float64`) می‌تونی متد بسازی.',
          en: 'Go automatically addresses `acc` when calling a `*Account` method via `acc.Deposit(...)`, and you can attach methods to any local defined type such as `type Celsius float64`.',
        },
      ],
      syntaxTemplate: {
        code: `func (a Account) Display() string { ... }
func (a *Account) Deposit(n int) { ... }`,
        notes: [
          {
            token: '(a Account)',
            explain: {
              fa: 'گیرندهٔ مقداری: یک کپی می‌گیره؛ فیلدهای استراکت اصلی رو عوض نمی‌کنه.',
              en: 'Value receiver: operates on a copy; cannot mutate caller fields.',
            },
          },
          {
            token: '(a *Account)',
            explain: {
              fa: 'گیرندهٔ پوینتری: آدرس استراکت اصلی رو می‌گیره تا بتونه مقدارش رو عوض کنه.',
              en: 'Pointer receiver: operates on the original value so mutations stick.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-04-ex1',
          title: { fa: 'گیرندهٔ مقداری در برابر پوینتری', en: 'Value vs Pointer Receiver' },
          description: {
            fa: 'تغییر موجودیِ حساب فقط وقتی ممکنه که گیرنده `*Account` باشه.',
            en: 'Mutate `Balance` using `*Account` and read it with a value method.',
          },
          code: `package main

import "fmt"

type Account struct {
\tBalance int
}

func (a Account) Display() string {
\treturn fmt.Sprintf("$%d", a.Balance)
}

func (a *Account) Deposit(amount int) {
\ta.Balance += amount
}

func main() {
\tacc := Account{Balance: 50}
\tacc.Deposit(25)
\tfmt.Println(acc.Display())
}`,
          expectedOutput: '$75',
          outputVerified: false,
        },
        {
          id: 'ch08-04-ex2',
          title: { fa: 'متد روی نوع سفارشی غیر از `struct`', en: 'Method on a Non-Struct Defined Type' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: هر نوع جدیدی که با `type` بسازی می‌تونه متد داشته باشه.',
            en: 'One new idea: attach a conversion method directly to `type Celsius float64`.',
          },
          code: `package main

import "fmt"

type Celsius float64

func (c Celsius) ToFahrenheit() float64 {
\treturn float64(c)*9/5 + 32
}

func main() {
\ttemp := Celsius(25)
\tfmt.Printf("%.1fF\\n", temp.ToFahrenheit())
}`,
          expectedOutput: '77.0F',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کدام گیرنده رو انتخاب کنم؟', en: 'Value vs Pointer Receiver' },
        headers: [
          { fa: 'نوع گیرنده', en: 'Receiver' },
          { fa: 'کی استفاده می‌شه', en: 'When to Use' },
        ],
        rows: [
          [{ fa: '`(v T)`', en: '`(v T)`' }, { fa: 'فقط خواندن؛ داده‌های کوچک و بدون تغییر', en: 'Read-only, small values' }],
          [{ fa: '`(v *T)`', en: '`(v *T)`' }, { fa: 'وقتی متد باید فیلدی رو عوض کنه یا استراکت بزرگه', en: 'Mutates fields or avoids copying large structs' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تغییر فیلد توی متد با گیرندهٔ مقداری', en: 'Mutating Inside a Value Receiver' },
          detail: {
            fa: 'اگه توی `func (u User) Rename(...)` بنویسی `u.Name = ...`، فقط کپی موقت عوض می‌شه و وقتی متد تموم شه هیچ تغییری نمی‌مونه!',
            en: 'Field changes inside a value receiver `(u User)` only affect the temporary copy and vanish on return.',
          },
        },
      ],
      walkthrough: [
        {
          line: 13,
          code: 'func (a *Account) Deposit(amount int) {',
          explain: {
            fa: 'علامت `*` باعث می‌شه افزایش موجودی روی خود `acc` بمونه.',
            en: '`*Account` ensures `a.Balance += amount` updates `acc` in `main`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-04-1',
          prompt: { fa: 'اگه متد قرار باشه فیلد استراکت رو تغییر بده، گیرنده‌ش چی باید باشه؟', en: 'Which receiver is needed for a method to mutate struct fields?' },
          options: [
            { fa: 'گیرندهٔ پوینتری `(*T)`', en: 'Pointer receiver `(*T)`' },
            { fa: 'گیرندهٔ مقداری `(T)`', en: 'Value receiver `(T)`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'فقط با `*T` متد به استراکت اصلی دسترسی داره.',
            en: 'Only `*T` receives a pointer to the original struct.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'متد `Rename` با گیرندهٔ مقداری `(u User)` نوشته شده برای همین اسمِ `u` بعد از صدا زدن عوض نمی‌شه (`Old` می‌مونه)! تبدیلش کن به `(u *User)`.',
          en: '`Rename` uses a value receiver so `u.Name` stays `"Old"`. Change `(u User)` to `(u *User)`.',
        },
        brokenCode: `package main

import "fmt"

type User struct{ Name string }

func (u User) Rename(n string) {
\tu.Name = n
}

func main() {
\tu := User{Name: "Old"}
\tu.Rename("New")
\tfmt.Println(u.Name)
}`,
        hint: {
          fa: 'امضای متد رو بکن `func (u *User) Rename(n string)`.',
          en: 'Change `(u User)` to `(u *User)`.',
        },
        fixedCode: `package main

import "fmt"

type User struct{ Name string }

func (u *User) Rename(n string) {
\tu.Name = n
}

func main() {
\tu := User{Name: "Old"}
\tu.Rename("New")
\tfmt.Println(u.Name)
}`,
      },
      task: {
        prompt: {
          fa: 'متد `Tick(sec int)` رو روی `Timer` طوری درست کن که `t.Seconds += sec` روی خود استراکت باقی بمونه.',
          en: 'Fix `Tick(sec int)` on `Timer` so `t.Seconds += sec` persists on the caller’s struct.',
        },
        starterCode: `package main

import "fmt"

type Timer struct {
\tSeconds int
}

func (t Timer) Tick(sec int) {
\tt.Seconds += sec
}

func main() {
\tt := Timer{}
\tt.Tick(5)
\tfmt.Println(t.Seconds)
}`,
        testCode: `package main

import "testing"

func TestTimer(t *testing.T) {
\ttm := Timer{}
\ttm.Tick(5)
\ttm.Tick(3)
\tif tm.Seconds != 8 {
\t\tt.Errorf("got %d, want 8", tm.Seconds)
\t}
}`,
        solutionCode: `package main

import "fmt"

type Timer struct {
\tSeconds int
}

func (t *Timer) Tick(sec int) {
\tt.Seconds += sec
}

func main() {
\tt := Timer{}
\tt.Tick(5)
\tfmt.Println(t.Seconds)
}`,
        hint: {
          fa: 'فقط یک `*` قبل از `Timer` توی گیرنده بذار: `(t *Timer)`.',
          en: 'Use `(t *Timer)` as the receiver.',
        },
      },
    },
    {
      id: 'ch08-05',
      number: 42,
      chapterId: 'ch08',
      title: { fa: 'ترکیب استراکت‌ها (`Struct Embedding`)', en: 'Struct Embedding' },
      summary: {
        fa: 'قرار دادن یه استراکت بدون اسم فیلد توی استراکت دیگه و بالا کشیده شدن متدها و فیلدهاش.',
        en: 'Compose structs without inheritance by embedding inner structs and promoting their fields and methods.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'توی Go وراثتِ کلاس‌ها (`extends`) نداریم؛ به جاش یه استراکت رو بدون اسم فیلد داخل استراکت دیگه می‌ذاری که بهش می‌گن `Struct Embedding`.',
          en: 'Go has no class inheritance; instead, you embed one struct anonymously inside another.',
        },
        {
          fa: 'وقتی `Admin` استراکتِ `User` رو داخل خودش جا می‌ده، هم فیلدها (`a.Name`) و هم متدهای `User` (`a.Greet()`) مستقیم روی `Admin` در دسترسن—انگار مال خودش باشن.',
          en: 'Embedded fields and methods are promoted, letting you write `admin.Name` or `admin.Greet()` directly on the outer struct.',
        },
        {
          fa: 'اگه استراکت بیرونی هم متدی هم‌نام استراکت درونی داشته باشه نسخهٔ بیرونی اولویت می‌گیره، ولی همچنان با اسم استراکت درونی (`b.Base.Info()`) به قبلی هم دسترسی داری.',
          en: 'An outer method with the same name shadows the inner one, while `b.Base.Info()` stays explicitly reachable.',
        },
      ],
      syntaxTemplate: {
        code: `type Admin struct {
\tUser
\tLevel int
}`,
        notes: [
          {
            token: 'User',
            explain: {
              fa: 'بدون اسم فیلد نوشته شده؛ یعنی فیلدها و متدهای `User` روی `Admin` ارتقا پیدا می‌کنن.',
              en: 'Embedded without a field name so `User`’s fields and methods are promoted.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-05-ex1',
          title: { fa: 'ارتقای فیلد و متد با `Embedding`', en: 'Promoted Fields & Methods' },
          description: {
            fa: 'دسترسی مستقیم `Admin` به فیلد `Name` و متد `Greet()` از `User`.',
            en: 'Access `a.Name` and `a.Greet()` directly via embedded `User`.',
          },
          code: `package main

import "fmt"

type User struct {
\tName string
}

func (u User) Greet() string {
\treturn "Hello, " + u.Name
}

type Admin struct {
\tUser
\tLevel int
}

func main() {
\ta := Admin{User: User{Name: "Nika"}, Level: 9}
\tfmt.Println(a.Name, a.Level, "|", a.Greet())
}`,
          expectedOutput: 'Nika 9 | Hello, Nika',
          outputVerified: false,
        },
        {
          id: 'ch08-05-ex2',
          title: { fa: 'پوشش متد درونی از لایهٔ بیرون', en: 'Shadowing a Promoted Method' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `Box` متد `Info()` خودش رو می‌نویسه و از `x.Base.Info()` هم کمک می‌گیره.',
            en: 'One new idea: `Box` overrides `Info()` while still calling `x.Base.Info()`.',
          },
          code: `package main

import "fmt"

type Base struct{ Label string }

func (b Base) Info() string { return "base:" + b.Label }

type Box struct {
\tBase
\tSize int
}

func (x Box) Info() string { return fmt.Sprintf("box(%d) -> %s", x.Size, x.Base.Info()) }

func main() {
\tb := Box{Base: Base{Label: "A"}, Size: 4}
\tfmt.Println(b.Info())
}`,
          expectedOutput: 'box(4) -> base:A',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'دسترسی در `Struct Embedding`', en: 'Embedded Access Rules' },
        headers: [
          { fa: 'الگو', en: 'Pattern' },
          { fa: 'رفتار', en: 'Behavior' },
        ],
        rows: [
          [{ fa: '`a.Name`', en: '`a.Name`' }, { fa: 'دسترسی مستقیم به فیلد ارتقایافته', en: 'Promoted field shorthand' }],
          [{ fa: '`a.User.Name`', en: '`a.User.Name`' }, { fa: 'دسترسی صریح از طریق نام استراکت درونی', en: 'Qualified inner struct field' }],
          [{ fa: '`a.Greet()`', en: '`a.Greet()`' }, { fa: 'فراخوانی متد ارتقایافته', en: 'Promoted method call' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تعارض اسم بین دو استراکتِ هم‌سطح', en: 'Ambiguous Promoted Field Names' },
          detail: {
            fa: 'در Go 1.27 می‌تونی فیلدهای ارتقایافته رو توی لیترال هم مستقیم بذاری، ولی اگه دو تا استراکتِ embedشده هر دو فیلدی با یه اسم (مثل `Code`) داشته باشن، دسترسی مستقیم `c.Code` مبهمه و خطای کامپایل می‌ده—باید بنویسی `c.Engine.Code`.',
            en: 'If two embedded structs at the same depth share a field name like `Code`, `c.Code` is ambiguous—qualify it with `c.Engine.Code`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 14,
          code: '\tUser',
          explain: {
            fa: 'نوشتن نام `User` بدون فیلدِ جدا باعث می‌شه هرچی داره بیاد سطح بالا روی `Admin`.',
            en: 'Embedding `User` promotes `Name` and `Greet()` directly onto `Admin`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-05-1',
          prompt: { fa: 'چطوری `Base` رو توی `Child` ترکیب (`embed`) می‌کنیم؟', en: 'How do you embed `Base` inside `Child`?' },
          options: [
            { fa: '`type Child struct { Base }`', en: '`type Child struct { Base }`' },
            { fa: '`type Child extends Base {}`', en: '`type Child extends Base {}`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'کافیه اسم استراکتِ دیگه رو بدون اسم فیلد داخل `struct` بذاری.',
            en: 'List the embedded type without a field name inside `Child`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'هر دو استراکت `Engine` و `Body` فیلد `Code` دارن، برای همین `c.Code` مبهمه و کامپایل نمی‌شه! مشخص کن کدومش رو می‌خوای (`c.Engine.Code`).',
          en: 'Both `Engine` and `Body` define `Code`, making `c.Code` ambiguous. Qualify it as `c.Engine.Code`.',
        },
        brokenCode: `package main

import "fmt"

type Engine struct{ Code string }
type Body struct{ Code string }
type Car struct {
\tEngine
\tBody
\tBrand string
}

func main() {
\tc := Car{Engine: Engine{Code: "E-150"}, Body: Body{Code: "B-9"}, Brand: "GoCar"}
\tfmt.Println(c.Code, c.Brand)
}`,
        hint: {
          fa: '`c.Code` رو به `c.Engine.Code` تغییر بده.',
          en: 'Replace `c.Code` with `c.Engine.Code`.',
        },
        fixedCode: `package main

import "fmt"

type Engine struct{ Code string }
type Body struct{ Code string }
type Car struct {
\tEngine
\tBody
\tBrand string
}

func main() {
\tc := Car{Engine: Engine{Code: "E-150"}, Body: Body{Code: "B-9"}, Brand: "GoCar"}
\tfmt.Println(c.Engine.Code, c.Brand)
}`,
      },
      task: {
        prompt: {
          fa: 'استراکت `Base` رو توی `Item` جا بده (`embed` کن) تا `it.ID()` مستقیماً مقدار `7` رو برگردونه.',
          en: 'Embed `Base` inside `Item` so `it.ID()` works directly on an `Item`.',
        },
        starterCode: `package main

import "fmt"

type Base struct{ id int }

func (b Base) ID() int { return b.id }

type Item struct {
\tTitle string
}

func main() {
\tfmt.Println("fix Item embedding")
}`,
        testCode: `package main

import "testing"

func TestEmbedding(t *testing.T) {
\tit := Item{Base: Base{id: 7}, Title: "Pen"}
\tif it.ID() != 7 {
\t\tt.Errorf("got %d, want 7", it.ID())
\t}
}`,
        solutionCode: `package main

import "fmt"

type Base struct{ id int }

func (b Base) ID() int { return b.id }

type Item struct {
\tBase
\tTitle string
}

func main() {
\tit := Item{Base: Base{id: 7}, Title: "Pen"}
\tfmt.Println(it.ID(), it.Title)
}`,
        hint: {
          fa: 'توی `type Item struct` خط `Base` رو بدون اسم فیلد اضافه کن.',
          en: 'Add `Base` as an anonymous field inside `Item`.',
        },
      },
    },
    {
      id: 'ch08-06',
      number: 43,
      chapterId: 'ch08',
      title: { fa: 'اینترفیس‌ها، `any` و بررسی نوع (`Type Assertion`)', en: 'Interfaces, any & Type Assertions' },
      summary: {
        fa: 'قراردادهای رفتاری بدون `implements`، پذیرش همه‌چیز با `any` و باز کردن ایمن مقدار واقعی با `v, ok := x.(T)`.',
        en: 'Implicit interfaces without `implements`, generic `any` values, and safe `v, ok := x.(T)` type assertions.',
      },
      minutes: 7,
      paragraphs: [
        {
          fa: 'توی Go یک `interface` لیستی از امضای متدهاست؛ هر نوعی که اون متدها رو داشته باشه خودکار و بدون هیچ کلمهٔ اضافه‌ای اون قرارداد رو برآورده می‌کنه.',
          en: 'A Go `interface` defines a set of method signatures, and any type having those methods satisfies it implicitly—no `implements` keyword exists.',
        },
        {
          fa: 'مثلاً درگاه پرداخت یا چاپگر گزارش لازم نیست بدونه طرف مقابل دقیقاً `Rect` هست یا `Square`؛ کافیه جفتشون متد `Area() float64` رو داشته باشن تا یک تابع با همه کار کنه.',
          en: 'A function taking `Shape` works on both `Rect` and `Square` simply because both define `Area() float64`.',
        },
        {
          fa: 'اینترفیس خالی `any` (هم‌نام `interface{}`) هیچ متدی نمی‌خواد، پس همهٔ مقادیر رو می‌پذیره؛ برای اینکه نوع واقعی توش رو بفهمی همیشه از `v, ok := x.(T)` یا `switch v := x.(type)` استفاده کن تا اگه نوعش نخورد برنامه نترکه.',
          en: 'The empty interface `any` accepts any value; recover the underlying type safely with `v, ok := x.(T)` or a type switch (`switch x := v.(type)`).',
        },
      ],
      syntaxTemplate: {
        code: `type Shape interface { Area() float64 }
if s, ok := v.(string); ok { ... }`,
        notes: [
          {
            token: 'type Shape interface { ... }',
            explain: {
              fa: 'هر نوعی که همهٔ متدهای داخل این بلوک رو داشته باشه، یک `Shape` حساب می‌شه.',
              en: 'Any type implementing all listed methods satisfies `Shape` automatically.',
            },
          },
          {
            token: 's, ok := v.(string)',
            explain: {
              fa: 'تست ایمنِ `Type Assertion`: اگه `v` واقعاً `string` باشه `ok` می‌شه `true` و می‌ریزه توی `s`.',
              en: 'Safe comma-ok type assertion: avoids a panic when `v` is not a `string`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-06-ex1',
          title: { fa: 'چندریختی ساده با `Interface`', en: 'Polymorphism with Implicit Interfaces' },
          description: {
            fa: 'جمع زدن مساحت `Rect` و `Square` توی یک اسلایس از نوع `[]Shape`.',
            en: 'Sum areas across `Rect` and `Square` inside a `[]Shape` slice.',
          },
          code: `package main

import "fmt"

type Shape interface {
\tArea() float64
}

type Rect struct{ W, H float64 }

func (r Rect) Area() float64 { return r.W * r.H }

type Square struct{ Side float64 }

func (s Square) Area() float64 { return s.Side * s.Side }

func totalArea(shapes []Shape) float64 {
\tsum := 0.0
\tfor _, sh := range shapes {
\t\tsum += sh.Area()
\t}
\treturn sum
}

func main() {
\tfmt.Println(totalArea([]Shape{Rect{W: 3, H: 4}, Square{Side: 5}}))
}`,
          expectedOutput: '37',
          outputVerified: false,
        },
        {
          id: 'ch08-06-ex2',
          title: { fa: 'تشخیص چند نوع مختلف با `Type Switch`', en: 'Type Switch on []any' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: `switch val := v.(type)` روی مقدار `any` که چند نوع مختلف توش هست.',
            en: 'One new idea: branch across concrete types stored in `[]any` with `v.(type)`.',
          },
          code: `package main

import "fmt"

func printKind(v any) {
\tswitch val := v.(type) {
\tcase int:
\t\tfmt.Println("int doubled:", val*2)
\tcase string:
\t\tfmt.Println("string len:", len(val))
\tdefault:
\t\tfmt.Printf("unknown: %v\\n", val)
\t}
}

func main() {
\tfor _, item := range []any{10, "golang", false} {
\t\tprintKind(item)
\t}
}`,
          expectedOutput: 'int doubled: 20\nstring len: 6\nunknown: false',
          outputVerified: false,
        },
        {
          id: 'ch08-06-ex3',
          title: { fa: 'بررسی پیاده‌سازی اینترفیس در زمان اجرا', en: 'Checking Interface Implementation with Comma-Ok' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: بررسی اینکه یه مقدار `any` قرارداد `fmt.Stringer` رو داره یا نه.',
            en: 'One new idea: check whether an `any` value satisfies `fmt.Stringer`.',
          },
          code: `package main

import "fmt"

type badge struct{ Tag string }

func (b badge) String() string { return "[" + b.Tag + "]" }

func showIfStringer(v any) {
\tif s, ok := v.(fmt.Stringer); ok {
\t\tfmt.Println("Stringer:", s.String())
\t} else {
\t\tfmt.Println("Plain:", v)
\t}
}

func main() {
\tshowIfStringer(badge{Tag: "v1"})
\tshowIfStringer(123)
}`,
          expectedOutput: 'Stringer: [v1]\nPlain: 123',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'الگوهای اینترفیس و `any`', en: 'Interface & any Patterns' },
        headers: [
          { fa: 'الگو', en: 'Pattern' },
          { fa: 'معنا', en: 'Meaning' },
        ],
        rows: [
          [{ fa: '`any`', en: '`any`' }, { fa: 'معادل `interface{}`؛ همه‌چیز رو قبول می‌کنه', en: 'Alias for `interface{}`; accepts any type' }],
          [{ fa: '`v, ok := x.(T)`', en: '`v, ok := x.(T)`' }, { fa: 'استخراج ایمن مقدار واقعی بدون کرش', en: 'Safe comma-ok type assertion' }],
          [{ fa: '`switch x.(type)`', en: '`switch x.(type)`' }, { fa: 'شاخه‌بندی روی نوعِ واقعی مقدار `any`', en: 'Branch on dynamic concrete type' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'استفاده از `x.(T)` بدون `ok` روی مقدار نامطمئن', en: 'Unchecked Type Assertion x.(T)' },
          detail: {
            fa: 'اگه بنویسی `s := x.(string)` و توی `x` عدد باشه، برنامه همون لحظه `panic` می‌ده! همیشه `s, ok := x.(string)` بنویس.',
            en: 'Single-value `x.(string)` panics if `x` is not a string; always use `s, ok := x.(string)`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 10,
          code: '\tif s, ok := v.(fmt.Stringer); ok {',
          explain: {
            fa: 'بررسی می‌کنه آیا نوع واقعی درون `v` متد `String() string` داره یا نه.',
            en: 'Checks dynamically whether the value implements `fmt.Stringer`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-06-1',
          prompt: { fa: 'توی Go برای اینکه یه `struct` یه `interface` رو پیاده‌سازی کنه کدوم کلمه لازمه؟', en: 'Which keyword makes a struct implement an interface?' },
          options: [
            { fa: 'هیچی! کافیه همون متدها رو داشته باشه', en: 'None — having the required methods is enough' },
            { fa: '`implements`', en: '`implements`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'اینترفیس‌ها توی Go ضمنی (`implicit`) هستن.',
            en: 'Interfaces are satisfied implicitly in Go.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اینترفیس `Speaker` متد `Speak() string` می‌خواد ولی روی `Dog` متد `Talk()` نوشته شده؛ اسمش رو درست کن تا `Dog` قرارداد رو پاس کنه.',
          en: '`Dog` defines `Talk()` instead of `Speak()`, so passing `Dog{}` to `say` fails to compile. Rename it to `Speak`.',
        },
        brokenCode: `package main

import "fmt"

type Speaker interface {
\tSpeak() string
}

type Dog struct{}

func (d Dog) Talk() string { return "Woof" }

func say(s Speaker) { fmt.Println(s.Speak()) }

func main() {
\tsay(Dog{})
}`,
        hint: {
          fa: 'اسم متد `Talk` رو بکن `Speak`.',
          en: 'Rename `Talk` to `Speak`.',
        },
        fixedCode: `package main

import "fmt"

type Speaker interface {
\tSpeak() string
}

type Dog struct{}

func (d Dog) Speak() string { return "Woof" }

func say(s Speaker) { fmt.Println(s.Speak()) }

func main() {
\tsay(Dog{})
}`,
      },
      task: {
        prompt: {
          fa: 'روی `Book` متد `Price() int` رو اضافه کن و تابع `SumPrices(items []Pricer) int` رو طوری بنویس که جمع قیمت‌ها رو برگردونه.',
          en: 'Add `Price() int` to `Book` and implement `SumPrices(items []Pricer) int`.',
        },
        starterCode: `package main

import "fmt"

type Pricer interface {
\tPrice() int
}

type Book struct {
\tCost int
}

func SumPrices(items []Pricer) int {
\treturn 0
}

func main() {
\tfmt.Println("implement Book.Price and SumPrices")
}`,
        testCode: `package main

import "testing"

func TestSumPrices(t *testing.T) {
\tgot := SumPrices([]Pricer{Book{Cost: 12}, Book{Cost: 8}})
\tif got != 20 {
\t\tt.Errorf("got %d, want 20", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

type Pricer interface {
\tPrice() int
}

type Book struct {
\tCost int
}

func (b Book) Price() int { return b.Cost }

func SumPrices(items []Pricer) int {
\ttotal := 0
\tfor _, it := range items {
\t\ttotal += it.Price()
\t}
\treturn total
}

func main() {
\tfmt.Println(SumPrices([]Pricer{Book{Cost: 12}, Book{Cost: 8}}))
}`,
        hint: {
          fa: '`func (b Book) Price() int { return b.Cost }` رو اضافه کن و توی `SumPrices` روی `items` جمع بزن.',
          en: 'Add `(b Book) Price() int` and loop over `items` summing `it.Price()`.',
        },
      },
    },
    {
      id: 'ch08-07',
      number: 44,
      chapterId: 'ch08',
      title: { fa: 'قالب‌بندی سفارشی با `fmt.Stringer`', en: 'Custom Formatting with fmt.Stringer' },
      summary: {
        fa: 'نوشتن متد `String() string` روی نوع‌های خودت تا `fmt.Println` و `%v` خودکار مرتب چاپشون کنن.',
        en: 'Implement `String() string` so `fmt.Println` and `%v` format your custom types automatically.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: '`fmt.Stringer` یکی از معروف‌ترین اینترفیس‌های Go با فقط یه متده: `String() string`.',
          en: '`fmt.Stringer` is a single-method standard library interface: `String() string`.',
        },
        {
          fa: 'هر وقت نوع جدیدی مثل آدرس IP یا مبلغ پول (`Money`) می‌سازی، اگه نخوای موقع چاپ یه چیز خام مثل `{1995}` یا `[127 0 0 1]` ببینی، متد `String() string` رو براش می‌نویسی تا توی کل برنامه با `fmt.Println` قشنگ چاپ بشه.',
          en: 'Whenever you define custom types like `IPAddr` or `Money`, adding `String() string` turns raw `{1995}` prints into readable `$19.95` across `fmt.Println` and `%v`.',
        },
        {
          fa: 'نوع‌های جدید مثل `type Status int` در کنار ثابت‌های `iota` هم با یه `String()` ساده تبدیل به اسم‌های خوانا (`pending`، `running`، `done`) می‌شن.',
          en: 'Custom enum types paired with `iota` constants also use `String()` to display human-friendly names.',
        },
      ],
      syntaxTemplate: {
        code: `func (t MyType) String() string {
\treturn fmt.Sprintf("...", t.Field)
}`,
        notes: [
          {
            token: 'String() string',
            explain: {
              fa: 'امضای دقیق اینترفیس `fmt.Stringer`؛ خود `fmt` قبل از چاپ این متد رو صدا می‌زنه.',
              en: 'Exact `fmt.Stringer` method signature invoked automatically by `fmt`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch08-07-ex1',
          title: { fa: 'چاپ خوانای آدرس IP با `String()`', en: 'Formatting IPAddr with String()' },
          description: {
            fa: 'تبدیل آرایهٔ چهارعددی `[4]int` به متنِ نقطه‌دارِ `127.0.0.1` موقع چاپ.',
            en: 'Implement `String()` on `IPAddr` so `fmt.Println` prints `127.0.0.1`.',
          },
          code: `package main

import "fmt"

type IPAddr [4]int

func (ip IPAddr) String() string {
\treturn fmt.Sprintf("%d.%d.%d.%d", ip[0], ip[1], ip[2], ip[3])
}

func main() {
\thost := IPAddr{127, 0, 0, 1}
\tfmt.Println("Loopback:", host)
}`,
          expectedOutput: 'Loopback: 127.0.0.1',
          outputVerified: false,
        },
        {
          id: 'ch08-07-ex2',
          title: { fa: 'کد وضعیت با `iota` و متد `String()`', en: 'Readable Enum via iota & String()' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: چاپ اسم وضعیت به جای عددهای ۰ و ۱ و ۲.',
            en: 'One new idea: pair `type Status int` and `iota` with `String()`.',
          },
          code: `package main

import "fmt"

type Status int

const (
\tPending Status = iota
\tRunning
\tDone
)

func (s Status) String() string {
\tswitch s {
\tcase Pending: return "pending"
\tcase Running: return "running"
\tcase Done:    return "done"
\tdefault:      return "unknown"
\t}
}

func main() {
\tfmt.Println(Pending, Running, Done)
}`,
          expectedOutput: 'pending running done',
          outputVerified: false,
        },
        {
          id: 'ch08-07-ex3',
          title: { fa: 'فرمت پول در `Sprintf` و `%s`', en: 'Stringer with Sprintf & %s' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: کارکرد خودکار `String()` داخل `fmt.Sprintf("%s", price)`.',
            en: 'One new idea: `%s` in `fmt.Sprintf` also calls `String()`.',
          },
          code: `package main

import "fmt"

type Money struct{ Cents int }

func (m Money) String() string {
\treturn fmt.Sprintf("$%d.%02d", m.Cents/100, m.Cents%100)
}

func main() {
\tprice := Money{Cents: 1995}
\tfmt.Println(fmt.Sprintf("Total = %s", price))
}`,
          expectedOutput: 'Total = $19.95',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'زمان‌های فراخوانی `String()`', en: 'When fmt Calls String()' },
        headers: [
          { fa: 'فراخوانی', en: 'Call' },
          { fa: 'نتیجه', en: 'Behavior' },
        ],
        rows: [
          [{ fa: '`fmt.Println(x)`', en: '`fmt.Println(x)`' }, { fa: 'مستقیم خروجی `x.String()` رو چاپ می‌کنه', en: 'Prints `x.String()`' }],
          [{ fa: '`fmt.Printf("%v", x)`', en: '`fmt.Printf("%v", x)`' }, { fa: 'از `x.String()` استفاده می‌کنه', en: 'Uses `x.String()`' }],
          [{ fa: '`fmt.Sprintf("%s", x)`', en: '`fmt.Sprintf("%s", x)`' }, { fa: 'این هم `x.String()` رو صدا می‌زنه', en: 'Also uses `x.String()`' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'صدا زدن `%v` روی خودِ گیرنده داخل `String()`', en: 'Infinite Recursion Inside String()' },
          detail: {
            fa: 'توی `String()` هیچ‌وقت `fmt.Sprintf("%v", m)` ننویس چون `fmt` دوباره `m.String()` رو صدا می‌زنه و تا ابد می‌چرخه! فیلدهای داخلی رو فرمت کن.',
            en: 'Do not pass the receiver directly to `%v` inside `String()`—format its individual fields instead.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: 'func (ip IPAddr) String() string {',
          explain: {
            fa: 'همین امضای دقیق باعث می‌شه `fmt.Println` خودکار این متد رو اجرا کنه.',
            en: 'Satisfies `fmt.Stringer` implicitly so `fmt.Println` formats `host` cleanly.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-08-07-1',
          prompt: { fa: 'اسم متدِ اینترفیس `fmt.Stringer` چیه؟', en: 'What is the single method of `fmt.Stringer`?' },
          options: [
            { fa: '`String() string`', en: '`String() string`' },
            { fa: '`ToString() string`', en: '`ToString() string`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'دقیقاً `String() string`؛ هر اسم دیگه‌ای رو `fmt` نادیده می‌گیره.',
            en: 'It must be `String() string`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اسم متد اشتباهی `ToString` نوشته شده، برای همین خروجی به جای `10x20` می‌شه `{10 20}`! اسمش رو بکن `String`.',
          en: '`ToString` is not recognized by `fmt.Stringer`, so `{10 20}` prints instead of `10x20`. Rename it to `String`.',
        },
        brokenCode: `package main

import "fmt"

type Size struct{ W, H int }

func (s Size) ToString() string {
\treturn fmt.Sprintf("%dx%d", s.W, s.H)
}

func main() {
\tfmt.Println(Size{W: 10, H: 20})
}`,
        hint: {
          fa: '`ToString` رو تغییر بده به `String`.',
          en: 'Rename `ToString` to `String`.',
        },
        fixedCode: `package main

import "fmt"

type Size struct{ W, H int }

func (s Size) String() string {
\treturn fmt.Sprintf("%dx%d", s.W, s.H)
}

func main() {
\tfmt.Println(Size{W: 10, H: 20})
}`,
      },
      task: {
        prompt: {
          fa: 'روی استراکت `Tag{Key, Value string}` متد `String() string` رو بنویس تا `"key=value"` رو برگردونه.',
          en: 'Add `(t Tag) String() string` returning `"key=value"`.',
        },
        starterCode: `package main

import "fmt"

type Tag struct {
\tKey   string
\tValue string
}

func main() {
\tfmt.Println(Tag{Key: "env", Value: "prod"})
}`,
        testCode: `package main

import "testing"

func TestTagString(t *testing.T) {
\tgot := Tag{Key: "env", Value: "prod"}.String()
\tif got != "env=prod" {
\t\tt.Errorf("got %q, want env=prod", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

type Tag struct {
\tKey   string
\tValue string
}

func (t Tag) String() string {
\treturn fmt.Sprintf("%s=%s", t.Key, t.Value)
}

func main() {
\tfmt.Println(Tag{Key: "env", Value: "prod"})
}`,
        hint: {
          fa: '`func (t Tag) String() string { return fmt.Sprintf("%s=%s", t.Key, t.Value) }`.',
          en: 'Implement `func (t Tag) String() string` with `fmt.Sprintf`.',
        },
      },
    },
  ],
};
