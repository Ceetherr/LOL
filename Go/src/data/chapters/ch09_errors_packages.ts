import type { Chapter } from '../../types';

export const CH09_ERRORS_PACKAGES: Chapter = {
  id: 'ch09',
  number: 9,
  isAdvanced: true,
  title: { fa: 'مدیریت خطا، defer/panic و پکیج‌ها', en: 'Error Handling, defer/panic & Packages' },
  subtitle: {
    fa: 'بخش پیشرفته: خطا به‌عنوان مقدار (`error`)، بررسی استاندارد خطا، `defer`/`panic`/`recover` و سازمان‌دهی پکیج‌ها',
    en: 'Advanced track: `error` values, idiomatic error checking, `defer`/`panic`/`recover`, and package exports',
  },
  lessons: [
    {
      id: 'ch09-01',
      number: 45,
      chapterId: 'ch09',
      title: { fa: 'مدیریت خطا (`errors.New` و `fmt.Errorf`)', en: 'Error Handling (errors.New & fmt.Errorf)' },
      summary: {
        fa: 'چرا خطا توی Go یه مقدار عادیه، ساخت خطا با `errors.New` و `fmt.Errorf`، و بسته‌بندی با `%w` و `errors.Is`.',
        en: 'Errors as ordinary values with Go’s `error` interface, `errors.New`, `fmt.Errorf`, `%w`, and `errors.Is`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'توی Go خبری از `try/catch` نیست؛ خطا (`error`) یه مقدارِ عادیه که تابع مثل هر خروجی دیگه برش می‌گردونه تا خودت ببینی مشکلی پیش اومده یا نه.',
          en: 'Go has no `try/catch` exceptions; an `error` is simply a returned value checked directly by the caller.',
        },
        {
          fa: 'وقتی کاربر توی فرم نام کاربری خالی می‌فرسته یا سرور کد ۴۰۴ برمی‌گردونه، می‌تونی پیام ساده رو با `errors.New` بسازی، با `fmt.Errorf` جزئیات عددی/متنی بهش اضافه کنی، یا یه نوع سفارشی با متد `Error() string` بسازی.',
          en: 'Create fixed messages with `errors.New`, add runtime values with `fmt.Errorf`, or define custom error structs implementing `Error() string`.',
        },
        {
          fa: 'برای خطاهای مشخصی که شاید جای دیگه باهاشون تصمیم بگیری (مثل `ErrPermission`)، با `fmt.Errorf("...: %w", err)` خطای اصلی رو داخلش می‌پیچی تا با `errors.Is` قابل تشخیص بمونه.',
          en: 'Wrap sentinel errors with `%w` inside `fmt.Errorf` so callers can still match the root cause with `errors.Is`.',
        },
      ],
      syntaxTemplate: {
        code: `var ErrEmpty = errors.New("empty")
return fmt.Errorf("read config: %w", err)`,
        notes: [
          {
            token: 'errors.New("...")',
            explain: {
              fa: 'یه مقدارِ خطای ثابت می‌سازه (برای خطاهای نگهبان با پیشوند `Err`).',
              en: 'Creates a static `error` value (commonly stored in `Err...` sentinels).',
            },
          },
          {
            token: 'fmt.Errorf("...: %w", err)',
            explain: {
              fa: 'توضیح جدید رو جلوی خطا اضافه می‌کنه و اصل خطا رو با `%w` نگه می‌داره.',
              en: 'Annotates an error with context while preserving matching via `errors.Is`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch09-01-ex1',
          title: { fa: 'ساخت خطا با `errors.New` و `fmt.Errorf`', en: 'errors.New & fmt.Errorf' },
          description: {
            fa: 'برگرداندن `nil` در حالت سالم و خطای متنی وقتی ورودی مشکل داره.',
            en: 'Return `nil` on success or descriptive errors for invalid inputs.',
          },
          code: `package main

import (
\t"errors"
\t"fmt"
)

var ErrEmpty = errors.New("input is empty")

func ParseCode(s string) (string, error) {
\tif s == "" {
\t\treturn "", ErrEmpty
\t}
\tif len(s) < 3 {
\t\treturn "", fmt.Errorf("code %q too short", s)
\t}
\treturn "OK:" + s, nil
}

func main() {
\t_, err1 := ParseCode("")
\tfmt.Println("is ErrEmpty?", errors.Is(err1, ErrEmpty))
\t_, err2 := ParseCode("hi")
\tfmt.Println("err2:", err2)
}`,
          expectedOutput: 'is ErrEmpty? true\nerr2: code "hi" too short',
          outputVerified: false,
        },
        {
          id: 'ch09-01-ex2',
          title: { fa: 'خطای سفارشی با متد `Error() string`', en: 'Custom Error Struct' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: هر استراکتی که متد `Error() string` داشته باشه می‌تونه به‌عنوان `error` برگردونده بشه.',
            en: 'One new idea: any struct with `Error() string` satisfies `error`.',
          },
          code: `package main

import "fmt"

type HTTPError struct {
\tCode int
\tMsg  string
}

func (e HTTPError) Error() string {
\treturn fmt.Sprintf("http %d: %s", e.Code, e.Msg)
}

func fetch() error {
\treturn HTTPError{Code: 404, Msg: "not found"}
}

func main() {
\tfmt.Println("err:", fetch())
}`,
          expectedOutput: 'err: http 404: not found',
          outputVerified: false,
        },
        {
          id: 'ch09-01-ex3',
          title: { fa: 'پیچیدن خطا با `%w` و بررسی با `errors.Is`', en: 'Wrapping with %w & errors.Is' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: با `%w` هم توضیح می‌دی کجا خراب شده، هم `errors.Is` هنوز خطای اصلی رو می‌شناسه.',
            en: 'One new idea: wrap a sentinel error with `%w` so `errors.Is` still matches.',
          },
          code: `package main

import (
\t"errors"
\t"fmt"
)

var ErrPermission = errors.New("permission denied")

func openSecret() error {
\treturn fmt.Errorf("read config: %w", ErrPermission)
}

func main() {
\terr := openSecret()
\tfmt.Println(err, "| matches sentinel?", errors.Is(err, ErrPermission))
}`,
          expectedOutput: 'read config: permission denied | matches sentinel? true',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'ابزارهای ساخت و بررسی `error`', en: 'Error Creation & Matching' },
        headers: [
          { fa: 'ابزار', en: 'Tool' },
          { fa: 'کاربرد', en: 'Purpose' },
        ],
        rows: [
          [{ fa: '`errors.New("msg")`', en: '`errors.New("msg")`' }, { fa: 'ساخت پیام خطای ثابت', en: 'Create a static error message' }],
          [{ fa: '`fmt.Errorf("...: %w", e)`', en: '`fmt.Errorf("...: %w", e)`' }, { fa: 'افزودن متن با حفظ خطای زیرین', en: 'Wrap an underlying error with context' }],
          [{ fa: '`errors.Is(err, target)`', en: '`errors.Is(err, target)`' }, { fa: 'بررسی تطابق حتی داخل خطاهای پیچیده‌شده', en: 'Check error chain against a target' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن پیام خطا با حرف بزرگ یا نقطهٔ آخر', en: 'Capitalizing Error Strings' },
          detail: {
            fa: 'توی Go پیام‌های خطا رو با حرف کوچک شروع کن و آخرشون نقطه نذار (مثل `"not found"`), چون ممکنه بعداً با `fmt.Errorf` به خطاهای دیگه بچسبن.',
            en: 'Go error strings conventionally start lowercase with no trailing period so layered messages compose nicely.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: 'var ErrEmpty = errors.New("input is empty")',
          explain: {
            fa: 'نام خطاهای ثابتِ سطح پکیج رو با پیشوند `Err` می‌نویسیم.',
            en: 'Package-level sentinel errors start with `Err` by convention.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-09-01-1',
          prompt: { fa: 'نوع `error` توی Go دقیقاً چیه؟', en: 'What is Go’s built-in `error` type?' },
          options: [
            { fa: 'یه `interface` با یه متد `Error() string`', en: 'An interface with `Error() string`' },
            { fa: 'یه استثنای سیستمی برای `try/catch`', en: 'A runtime exception class for `try/catch`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'هر نوعی که متد `Error() string` رو داشته باشه می‌تونه نقش `error` رو بازی کنه.',
            en: 'Any type implementing `Error() string` satisfies `error`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی حالت عادی (`n >= 0`) تابع هیچی برنمی‌گردونه و کامپایل نمی‌شه! انتهای تابع `return n * 2, nil` اضافه کن.',
          en: 'The non-error path is missing a `return` statement. Return `n * 2, nil` at the end.',
        },
        brokenCode: `package main

import (
\t"errors"
\t"fmt"
)

func PositiveDouble(n int) (int, error) {
\tif n < 0 {
\t\treturn 0, errors.New("negative")
\t}
}

func main() {
\tfmt.Println(PositiveDouble(5))
}`,
        hint: {
          fa: 'بعد از بلوک `if` بنویس `return n * 2, nil`.',
          en: 'Add `return n * 2, nil` after the `if` block.',
        },
        fixedCode: `package main

import (
\t"errors"
\t"fmt"
)

func PositiveDouble(n int) (int, error) {
\tif n < 0 {
\t\treturn 0, errors.New("negative")
\t}
\treturn n * 2, nil
}

func main() {
\tfmt.Println(PositiveDouble(5))
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `ValidateName(name string) error` رو بنویس: اگه خالی بود `errors.New("name required")`، اگه زیر ۲ حرف بود `fmt.Errorf("name %q too short", name)` و وگرنه `nil` بده.',
          en: 'Implement `ValidateName(name string) error`: return `errors.New("name required")` if empty, `fmt.Errorf("name %q too short", name)` if length `< 2`, else `nil`.',
        },
        starterCode: `package main

import (
\t"errors"
\t"fmt"
)

func ValidateName(name string) error {
\t_ = errors.New
\t_ = fmt.Errorf
\treturn nil
}

func main() {
\tfmt.Println(ValidateName(""), ValidateName("A"), ValidateName("Ali"))
}`,
        testCode: `package main

import "testing"

func TestValidateName(t *testing.T) {
\tif ValidateName("") == nil || ValidateName("A") == nil {
\t\tt.Errorf("expected errors for empty/short names")
\t}
\tif err := ValidateName("Ali"); err != nil {
\t\tt.Errorf("unexpected err: %v", err)
\t}
}`,
        solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

func ValidateName(name string) error {
\tif name == "" {
\t\treturn errors.New("name required")
\t}
\tif len(name) < 2 {
\t\treturn fmt.Errorf("name %q too short", name)
\t}
\treturn nil
}

func main() {
\tfmt.Println(ValidateName(""), ValidateName("A"), ValidateName("Ali"))
}`,
        hint: {
          fa: 'دو تا `if` بذار برای `name == ""` و `len(name) < 2` و تهش `return nil`.',
          en: 'Check `name == ""` and `len(name) < 2`, then return `nil`.',
        },
      },
    },
    {
      id: 'ch09-02',
      number: 46,
      chapterId: 'ch09',
      title: { fa: 'بررسی و برگرداندن استاندارد خطاها', en: 'Checking & Returning Errors Idiomatically' },
      summary: {
        fa: 'الگوی `if err != nil`، رد کردن خطا به تابع بالاتر و چرا نباید با `_` خطای ورودی رو قورت بدی.',
        en: 'Guard early with `if err != nil`, add caller context when propagating, and never ignore errors with `_`.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'توی Go قاعدهٔ طلایی اینه: بلافاصله بعد از هر کاری که ممکنه خطا بده، `if err != nil` رو چک کن و اگه خودت نمی‌تونی حلش کنی، سریع برش گردون بالا.',
          en: 'Idiomatic Go checks `err != nil` immediately after an operation and returns early instead of nesting deeply.',
        },
        {
          fa: 'فرض کن داری یه شماره پورت از فایل تنظیمات می‌خونی؛ اگه تبدیلش به عدد شکست خورد، به جای اینکه با `_` ردش کنی و عدد صفر دستت بیاد، خطا رو با توضیح (`"parse port"`) می‌فرستی بالا تا دقیقاً بفهمی کدوم بخش خراب شده.',
          en: 'For example, when parsing a config port, skipping `err` with `_` hides bad input behind `0`; propagating `fmt.Errorf("parse port %q: %v", raw, err)` pinpoints the exact step.',
        },
        {
          fa: 'وقتی یه تابع فقط `error` برمی‌گردونه، می‌تونی از فرم کوتاه `if err := validateAge(15); err != nil` استفاده کنی تا متغیر `err` فقط داخل همون بلوک بمونه.',
          en: 'When calling a function that returns only an `error`, `if err := fn(); err != nil` keeps `err` scoped right to the check.',
        },
      ],
      syntaxTemplate: {
        code: `val, err := step()
if err != nil {
\treturn 0, fmt.Errorf("context: %v", err)
}`,
        notes: [
          {
            token: 'if err != nil { return 0, ... }',
            explain: {
              fa: 'برگشت سریع (`guard clause`) تا بقیهٔ تابع برای مسیرِ سالم صاف و خوانا بمونه.',
              en: 'Early return keeps the success path flat and unnested.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch09-02-ex1',
          title: { fa: 'بررسی مرحله‌به‌مرحلهٔ شماره پورت', en: 'Step-by-Step Port Validation' },
          description: {
            fa: 'تبدیل رشته به عدد و بعد چک کردن بازهٔ مجاز پورت.',
            en: 'Parse the port string first, then check its numeric range.',
          },
          code: `package main

import (
\t"fmt"
\t"strconv"
)

func ParsePort(raw string) (int, error) {
\tp, err := strconv.Atoi(raw)
\tif err != nil {
\t\treturn 0, fmt.Errorf("parse port %q: %v", raw, err)
\t}
\tif p < 1 || p > 65535 {
\t\treturn 0, fmt.Errorf("port %d out of range", p)
\t}
\treturn p, nil
}

func main() {
\tfmt.Println(ParsePort("8080"))
\tfmt.Println(ParsePort("70000"))
}`,
          expectedOutput: '8080 <nil>\n0 port 70000 out of range',
          outputVerified: false,
        },
        {
          id: 'ch09-02-ex2',
          title: { fa: 'الگوی کوتاه `if err := ...; err != nil`', en: 'Short if-Init Error Check' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: تعریف و بررسی `err` توی یه خط برای محدود کردن عمرش.',
            en: 'One new idea: scope `err` inside the `if` block when calling an error-only helper.',
          },
          code: `package main

import (
\t"errors"
\t"fmt"
)

func validateAge(age int) error {
\tif age < 18 {
\t\treturn errors.New("must be 18+")
\t}
\treturn nil
}

func main() {
\tif err := validateAge(15); err != nil {
\t\tfmt.Println("Blocked:", err)
\t}
}`,
          expectedOutput: 'Blocked: must be 18+',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'قواعد استاندارد خطا', en: 'Idiomatic Error Rules' },
        headers: [
          { fa: 'حالت', en: 'Case' },
          { fa: 'خروجی استاندارد', en: 'Return Convention' },
        ],
        rows: [
          [{ fa: 'موفقیت', en: 'Success' }, { fa: 'مقدار واقعی + `nil`', en: 'Result value + `nil`' }],
          [{ fa: 'خطا', en: 'Failure' }, { fa: 'مقدار صفر (`0`, `""`, `nil`) + `err`', en: 'Zero value + non-nil `err`' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'قورت دادن خطا با `_`', en: 'Ignoring Errors with _' },
          detail: {
            fa: 'اگه بنویسی `n, _ := strconv.Atoi("bad")`، `n` بی‌پرسش می‌شه `0` و برنامه با دادهٔ غلط به کارش ادامه می‌ده! همیشه `err` رو چک کن.',
            en: 'Discarding `err` with `_` turns invalid input into silent zero values; always inspect `err`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 10,
          code: '\tif err != nil {',
          explain: {
            fa: 'اگه پارسِ متن خراب بشه، همان اول با خطا خارج می‌شیم و دیگه سراغ شرطِ بازه نمی‌ریم.',
            en: 'Exits immediately on parse failure before running range checks.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-09-02-1',
          prompt: { fa: 'وقتی تابع `(int, error)` خطا برمی‌گردونه، عددِ اولش معمولاً چنده؟', en: 'When `(int, error)` fails, what is the convention for the first value?' },
          options: [
            { fa: 'مقدار صفر (`0`)', en: 'Zero value (`0`)' },
            { fa: '`-1` همیشه', en: 'Always `-1`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'قرارداد Go برگرداندن مقدار صفر هم‌زمان با خطاست.',
            en: 'Go functions return the type’s zero value alongside a non-nil error.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اینجا خطای `strconv.Atoi` با `_` نادیده گرفته شده برای همین `"bad"` خروجی `0 <nil>` می‌ده! خطا رو بگیر و اگه `err != nil` بود برش گردون.',
          en: '`DoubleString` ignores `err` with `_`, turning `"bad"` into `0`. Capture and return `err`.',
        },
        brokenCode: `package main

import (
\t"fmt"
\t"strconv"
)

func DoubleString(s string) (int, error) {
\tn, _ := strconv.Atoi(s)
\treturn n * 2, nil
}

func main() {
\tfmt.Println(DoubleString("bad"))
}`,
        hint: {
          fa: 'بنویس `n, err := strconv.Atoi(s)` و `if err != nil { return 0, err }`.',
          en: 'Capture `n, err` and return `0, err` when `err != nil`.',
        },
        fixedCode: `package main

import (
\t"fmt"
\t"strconv"
)

func DoubleString(s string) (int, error) {
\tn, err := strconv.Atoi(s)
\tif err != nil {
\t\treturn 0, err
\t}
\treturn n * 2, nil
}

func main() {
\tfmt.Println(DoubleString("bad"))
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `ParsePositive(s string) (int, error)` رو بنویس: اول با `strconv.Atoi` تبدیل کنه، و اگه `n <= 0` بود `errors.New("must be positive")` برگردونه.',
          en: 'Implement `ParsePositive(s string) (int, error)`: parse with `strconv.Atoi` and return an error if `n <= 0`.',
        },
        starterCode: `package main

import (
\t"errors"
\t"fmt"
\t"strconv"
)

func ParsePositive(s string) (int, error) {
\t_ = errors.New
\t_ = strconv.Atoi
\treturn 0, nil
}

func main() {
\tfmt.Println(ParsePositive("12"))
\tfmt.Println(ParsePositive("-3"))
}`,
        testCode: `package main

import "testing"

func TestParsePositive(t *testing.T) {
\tif n, err := ParsePositive("12"); err != nil || n != 12 {
\t\tt.Errorf("got (%d, %v), want (12, nil)", n, err)
\t}
\tif _, err := ParsePositive("-3"); err == nil {
\t\tt.Errorf("expected error for -3")
\t}
\tif _, err := ParsePositive("abc"); err == nil {
\t\tt.Errorf("expected error for abc")
\t}
}`,
        solutionCode: `package main

import (
\t"errors"
\t"fmt"
\t"strconv"
)

func ParsePositive(s string) (int, error) {
\tn, err := strconv.Atoi(s)
\tif err != nil {
\t\treturn 0, err
\t}
\tif n <= 0 {
\t\treturn 0, errors.New("must be positive")
\t}
\treturn n, nil
}

func main() {
\tfmt.Println(ParsePositive("12"))
\tfmt.Println(ParsePositive("-3"))
}`,
        hint: {
          fa: 'اول `err` خروجی `Atoi` و بعد شرط `n <= 0` رو چک کن.',
          en: 'Return on `Atoi` error first, then check `n <= 0`.',
        },
      },
    },
    {
      id: 'ch09-03',
      number: 47,
      chapterId: 'ch09',
      title: { fa: 'دستورهای `defer`، `panic` و `recover`', en: 'defer, panic & recover' },
      summary: {
        fa: 'به تعویق انداختن پاک‌سازی با `defer` (به ترتیب معکوس)، توقف اضطراری با `panic` و مهارش با `recover`.',
        en: 'Schedule cleanup calls in LIFO order with `defer`, abort with `panic`, and recover cleanly inside a deferred function.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'دستور `defer` اجرای یه فراخوانی تابع رو تا لحظه‌ای که تابع فعلی تموم می‌شه (یا وسط راه برمی‌گرده) عقب می‌ندازه.',
          en: '`defer` postpones a function call until the surrounding function finishes.',
        },
        {
          fa: 'توی کارهای واقعی وقتی فایلی باز می‌کنی یا قفلی می‌گیری، همون خط بعدی `defer closeFile()` رو می‌نویسی تا یادت نره؛ اگه چند تا `defer` داشته باشی برعکسِ ترتیبِ نوشتن (`LIFO`) اجرا می‌شن.',
          en: 'Commonly used for closing files or unlocking locks right after opening them; multiple `defer` calls run in Last-In-First-Out order.',
        },
        {
          fa: '`panic` برای خطاهای غیرمنتظره و بحرانی برنامه رو متوقف می‌کنه (ابتدا همهٔ `defer`ها اجرا می‌شن) و `recover()` فقط داخل یک `defer` می‌تونه جلوی کرش کل برنامه رو بگیره؛ هیچ‌وقت برای خطای معمولی به جای `error` از `panic` استفاده نکن.',
          en: '`panic` unwinds the stack running deferred calls, and `recover()` inside `defer` can catch it—never use `panic` instead of returning an `error` for expected failures.',
        },
      ],
      syntaxTemplate: {
        code: `defer cleanup()
defer func() {
\tif r := recover(); r != nil { ... }
}()`,
        notes: [
          {
            token: 'defer cleanup()',
            explain: {
              fa: 'حتماً باید فراخوانی یه تابع باشه (با پرانتز `()`) و آخر تابع اجرا می‌شه.',
              en: 'Must be a function call; runs right before the enclosing function returns.',
            },
          },
          {
            token: 'recover()',
            explain: {
              fa: 'فقط توی تابعِ `defer` شده کار می‌کنه و مقدارِ داده‌شده به `panic` رو می‌گیره.',
              en: 'Only catches a panic when called directly inside a deferred function.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch09-03-ex1',
          title: { fa: 'ترتیب معکوس (LIFO) در `defer`', en: 'LIFO Order with defer' },
          description: {
            fa: 'اخرین `defer`ی که ثبت می‌شه زودتر از بقیه اجرا می‌شه.',
            en: 'Deferred calls execute in Last-In, First-Out order when `main` returns.',
          },
          code: `package main

import "fmt"

func main() {
\tdefer fmt.Println("first")
\tdefer fmt.Println("second")
\tfmt.Println("work")
}`,
          expectedOutput: 'work\nsecond\nfirst',
          outputVerified: false,
        },
        {
          id: 'ch09-03-ex2',
          title: { fa: 'مهار کردن `panic` داخل `defer`', en: 'Recovering a Panic Inside defer' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: گرفتنِ `panic` تا بقیهٔ برنامه بعد از تابع خراب ادامه بده.',
            en: 'One new idea: trap an unexpected panic inside `defer` so the caller continues safely.',
          },
          code: `package main

import "fmt"

func runProtected(fn func()) {
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\tfmt.Println("Recovered:", r)
\t\t}
\t}()
\tfn()
}

func main() {
\trunProtected(func() {
\t\tpanic("boom!")
\t})
\tfmt.Println("Still running safely")
}`,
          expectedOutput: 'Recovered: boom!\nStill running safely',
          outputVerified: false,
        },
        {
          id: 'ch09-03-ex3',
          title: { fa: 'تبدیل `panic` به `error` با خروجی نام‌دار', en: 'Converting Panic into Returned error' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: وقتی `err` توی امضای تابع اسم داره، می‌شه توی `defer` مقدارش داد.',
            en: 'One new idea: assign named return `err` inside deferred `recover()`.',
          },
          code: `package main

import "fmt"

func safeDivide(a, b int) (res int, err error) {
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\terr = fmt.Errorf("panic recovered: %v", r)
\t\t}
\t}()
\tif b == 0 {
\t\tpanic("division by zero")
\t}
\treturn a / b, nil
}

func main() {
\tfmt.Println(safeDivide(10, 2))
\tfmt.Println(safeDivide(10, 0))
}`,
          expectedOutput: '5 <nil>\n0 panic recovered: division by zero',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'تفاوت `defer`، `panic` و `recover`', en: 'defer, panic & recover' },
        headers: [
          { fa: 'دستور', en: 'Statement' },
          { fa: 'نقش', en: 'Role' },
        ],
        rows: [
          [{ fa: '`defer fn()`', en: '`defer fn()`' }, { fa: 'اجرا دقیقاً قبل از خروج از تابع (LIFO)', en: 'Runs at function return in reverse order' }],
          [{ fa: '`panic(v)`', en: '`panic(v)`' }, { fa: 'توقف فوری و باز کردن `defer`ها', en: 'Aborts normal flow and unwinds defers' }],
          [{ fa: '`recover()`', en: '`recover()`' }, { fa: 'گرفتن کنترل فقط درون یک `defer`', en: 'Catches an active panic inside `defer`' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'نوشتن عبارت بدون فراخوانی بعد از `defer`', en: 'Non-Call Expression in defer' },
          detail: {
            fa: 'توی `defer` همیشه باید یک تابع رو صدا بزنی (مثل `defer fmt.Println(...)`)؛ گذاشتن نام تابع بدون پرانتز یا متغیر خطای کامپایل می‌ده.',
            en: 'A `defer` statement requires an actual function call expression, not a bare function value or variable.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tdefer fmt.Println("first")',
          explain: {
            fa: 'صبر می‌کنه تا کارِ تابع تموم بشه و بعد از `second` چاپ می‌شه.',
            en: 'Queued first on the defer stack, so it prints last after `second`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-09-03-1',
          prompt: { fa: 'تابع `recover()` کجا می‌تونه جلوی `panic` رو بگیره؟', en: 'Where does `recover()` actually stop a panic?' },
          options: [
            { fa: 'فقط مستقیم داخل یه تابع `defer` شده', en: 'Only inside a deferred function' },
            { fa: 'خط بعد از `panic` بدون `defer`', en: 'On the line immediately after `panic`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'وقتی `panic` اتفاق می‌افته اجرا می‌پره سر `defer`ها؛ خط‌های بعدش دیگه اجرا نمی‌شن.',
            en: 'Execution jumps directly to deferred calls when a panic starts.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اینجا `recover()` بیرون از `defer` صدا زده شده، برای همین قبل از `panic` کار نمی‌کنه و برنامه کرش می‌کنه! بذارش داخل `defer func() { ... }()`.',
          en: '`recover()` is called outside `defer`, so the panic crashes the program. Move it into `defer func() { ... }()`.',
        },
        brokenCode: `package main

import "fmt"

func safeBoom() {
\tif r := recover(); r != nil {
\t\tfmt.Println("recovered:", r)
\t}
\tpanic("boom")
}

func main() {
\tsafeBoom()
}`,
        hint: {
          fa: 'بلوک `if r := recover()...` رو بپیچ توی `defer func() { ... }()`.',
          en: 'Wrap the `recover()` check inside `defer func() { ... }()`.',
        },
        fixedCode: `package main

import "fmt"

func safeBoom() {
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\tfmt.Println("recovered:", r)
\t\t}
\t}()
\tpanic("boom")
}

func main() {
\tsafeBoom()
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `SafeRun(fn func()) (recovered bool)` رو طوری بنویس که اگه `fn()` دچار `panic` شد بگیردش و `true` برگردونه، وگرنه `false`.',
          en: 'Implement `SafeRun(fn func()) (recovered bool)` returning `true` if `fn()` panicked (after recovering), otherwise `false`.',
        },
        starterCode: `package main

import "fmt"

func SafeRun(fn func()) (recovered bool) {
\tfn()
\treturn false
}

func main() {
\tfmt.Println(SafeRun(func() { panic("x") }))
\tfmt.Println(SafeRun(func() {}))
}`,
        testCode: `package main

import "testing"

func TestSafeRun(t *testing.T) {
\tif !SafeRun(func() { panic("oops") }) {
\t\tt.Errorf("expected true on panic")
\t}
\tif SafeRun(func() {}) {
\t\tt.Errorf("expected false when no panic")
\t}
}`,
        solutionCode: `package main

import "fmt"

func SafeRun(fn func()) (recovered bool) {
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\trecovered = true
\t\t}
\t}()
\tfn()
\treturn false
}

func main() {
\tfmt.Println(SafeRun(func() { panic("x") }))
\tfmt.Println(SafeRun(func() {}))
}`,
        hint: {
          fa: 'اول تابع یه `defer func()` بذار و اگه `recover() != nil` بود `recovered = true` کن.',
          en: 'Add a `defer func()` setting `recovered = true` whenever `recover() != nil`.',
        },
      },
    },
    {
      id: 'ch09-04',
      number: 48,
      chapterId: 'ch09',
      title: { fa: 'پکیج‌ها و شناسه‌های عمومی (`Exported`)', en: 'Packages & Exported Identifiers' },
      summary: {
        fa: 'چیدمان ماژول (`go.mod`)، فرق حروف بزرگ (عمومی) و حروف کوچک (خصوصی) و استفاده از چند پکیج کنار هم.',
        en: 'Module organization (`go.mod`), capitalization rules for exported symbols, and combining standard packages.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'توی Go هر پوشه یک `package` هست و دسترسی از بیرون پکیج نه با کلماتی مثل `public`/`private`، بلکه فقط با حرف اول اسم مشخص می‌شه.',
          en: 'Every directory in Go is a package, and visibility outside the package is controlled solely by capitalization of the first letter.',
        },
        {
          fa: 'وقتی پکیج رمزنگاری یا محاسبات خودت رو می‌نویسی، تابع‌ها و ثابت‌هایی که می‌خوای بقیهٔ کدها ببینن رو با حرف بزرگ شروع می‌کنی (`BuildGreeting`, `AppVersion`) و ابزارهای کمکیِ درونی رو با حرف کوچک (`formatTag`, `secret`) مخفی نگه می‌داری.',
          en: 'Capitalized names (`BuildGreeting`, `AppVersion`) are exported for callers; lowercase names (`formatTag`, `secret`) stay private inside the package.',
        },
        {
          fa: 'یک پروژهٔ استاندارد Go با فایل `go.mod` در ریشه، کدهای اجرایی در `main.go` یا `cmd/`، و پکیج‌های اختصاصی پروژه زیر `internal/` مرتب می‌شه.',
          en: 'Typical Go projects place `go.mod` at the root, commands under `main.go` or `cmd/`, and module-private packages under `internal/`.',
        },
      ],
      syntaxTemplate: {
        code: `const AppVersion = "1.0"  // عمومی (Exported)
func helper() string { ... } // خصوصی (Unexported)`,
        notes: [
          {
            token: 'AppVersion',
            explain: {
              fa: 'شروع با حرف بزرگ: از پکیج‌های دیگه با `pkg.AppVersion` در دسترسه.',
              en: 'Starts uppercase: exported and visible across packages.',
            },
          },
          {
            token: 'helper',
            explain: {
              fa: 'شروع با حرف کوچک: فقط توی فایل‌های همین پوشه و پکیج دیده می‌شه.',
              en: 'Starts lowercase: private to the defining package.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch09-04-ex1',
          title: { fa: 'شناسه‌های عمومی و خصوصی در کنار هم', en: 'Exported vs Unexported Symbols' },
          description: {
            fa: 'تابع عمومی `BuildGreeting` از تابع کمکیِ خصوصی `formatTag` کمک می‌گیره.',
            en: 'Exported `BuildGreeting` calls unexported package helper `formatTag`.',
          },
          code: `package main

import "fmt"

const AppVersion = "1.0"

func BuildGreeting(name string) string {
\treturn formatTag() + " " + name
}

func formatTag() string {
\treturn "[GO]"
}

func main() {
\tfmt.Println(AppVersion, BuildGreeting("World"))
}`,
          expectedOutput: '1.0 [GO] World',
          outputVerified: false,
        },
        {
          id: 'ch09-04-ex2',
          title: { fa: 'مخفی نگه داشتن فیلدِ خصوصی با `New...`', en: 'Encapsulating Private Fields with Constructors' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: فیلد `secret` با حرف کوچک مخفی می‌مونه و با تابع سازنده `NewToken` ساخته می‌شه.',
            en: 'One new idea: keep `secret` lowercase while exposing `NewToken` and `Masked()`.',
          },
          code: `package main

import (
\t"fmt"
\t"sort"
\t"strings"
)

type Token struct {
\tPublicID string
\tsecret   string
}

func NewToken(id, secret string) Token {
\treturn Token{PublicID: id, secret: secret}
}

func (t Token) Masked() string {
\treturn t.PublicID + ":****"
}

func main() {
\ttok := NewToken("usr_9", "s3cr3t")
\titems := strings.Split("zeta,alpha", ",")
\tsort.Strings(items)
\tfmt.Println(tok.Masked(), strings.Join(items, "<"))
}`,
          expectedOutput: 'usr_9:**** alpha<zeta',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'قوانین ساختار پکیج و ماژول', en: 'Package & Module Conventions' },
        headers: [
          { fa: 'نام / فایل', en: 'Item' },
          { fa: 'نقش', en: 'Role' },
        ],
        rows: [
          [{ fa: '`go.mod`', en: '`go.mod`' }, { fa: 'نام ماژول و نسخهٔ Go رو مشخص می‌کنه', en: 'Declares module path and Go version' }],
          [{ fa: '`UpperCase`', en: '`UpperCase`' }, { fa: 'عمومی و قابل استفاده از بیرون پکیج', en: 'Exported to other packages' }],
          [{ fa: '`lowerCase`', en: '`lowerCase`' }, { fa: 'محدود به همین پکیج', en: 'Private to current package' }],
          [{ fa: '`internal/`', en: '`internal/`' }, { fa: 'فقط داخل همین ماژول قابل `import` هست', en: 'Importable only within the same module' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'فیلدهای حروف کوچک در خروجی JSON', en: 'Lowercase Fields Ignored by encoding/json' },
          detail: {
            fa: 'پکیج‌هایی مثل `encoding/json` فقط فیلدهای عمومی (حرف اول بزرگ) رو می‌بینن؛ فیلدهای حروف کوچک هنگام تبدیل به JSON نادیده گرفته می‌شن.',
            en: '`encoding/json` only marshals and unmarshals capitalized exported struct fields.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: 'func BuildGreeting(name string) string {',
          explain: {
            fa: 'چون با `B` بزرگ شروع شده از پکیج‌های دیگه هم صدا زده می‌شه.',
            en: 'Uppercase `B` exports this function to external callers.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-09-04-1',
          prompt: { fa: 'اگه پکیج `auth` یه تابع به اسم `hashPin` (با `h` کوچک) داشته باشه، `main` می‌تونه صداش بزنه؟', en: 'If package `auth` defines `func hashPin()`, can package `main` call `auth.hashPin()`?' },
          options: [
            { fa: 'نه، چون با حرف کوچک شروع شده و خصوصی هست', en: 'No, lowercase identifiers are unexported' },
            { fa: 'بله، همهٔ توابع یه پکیج عمومین', en: 'Yes, all functions are exported' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'فقط اسم‌هایی که با حرف بزرگ شروع بشن بیرون از پکیج قابل دسترسن.',
            en: 'Only uppercase identifiers are exported outside a package.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اینجا اسم ثابت بالا `apiVersion` (کوچک) تعریف شده ولی پایین `APIVersion` (بزرگ) صدا زده شده! اسمش رو یکی کن تا عمومی و هم‌نام بشه.',
          en: '`apiVersion` does not match `APIVersion`. Rename the constant declaration to `APIVersion`.',
        },
        brokenCode: `package main

import "fmt"

const apiVersion = "v2"

func main() {
\tfmt.Println(APIVersion)
}`,
        hint: {
          fa: '`const apiVersion` رو تغییر بده به `const APIVersion`.',
          en: 'Change `const apiVersion` to `const APIVersion`.',
        },
        fixedCode: `package main

import "fmt"

const APIVersion = "v2"

func main() {
\tfmt.Println(APIVersion)
}`,
      },
      task: {
        prompt: {
          fa: 'تابع کمکی خصوصی `wrap(s string) string` رو طوری پیاده کن که `"[" + s + "]"` برگردونه تا تابع عمومی `FormatPublic` ازش استفاده کنه.',
          en: 'Update unexported `wrap(s string) string` to return `"[" + s + "]"` for exported `FormatPublic`.',
        },
        starterCode: `package main

import "fmt"

func wrap(s string) string {
\treturn s
}

func FormatPublic(s string) string {
\treturn wrap(s)
}

func main() {
\tfmt.Println(FormatPublic("go"))
}`,
        testCode: `package main

import "testing"

func TestFormatPublic(t *testing.T) {
\tif got := FormatPublic("go"); got != "[go]" {
\t\tt.Errorf("got %q, want [go]", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func wrap(s string) string {
\treturn "[" + s + "]"
}

func FormatPublic(s string) string {
\treturn wrap(s)
}

func main() {
\tfmt.Println(FormatPublic("go"))
}`,
        hint: {
          fa: 'داخل `wrap` برگردون `"[" + s + "]"` .',
          en: 'Return `"[" + s + "]"` inside `wrap`.',
        },
      },
    },
  ],
};
