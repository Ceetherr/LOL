import type { BiText } from '../types';

export interface DocEntry {
  id: string;
  pkg: 'fmt' | 'strings' | 'strconv' | 'slices' | 'maps' | 'errors' | 'sync' | 'cli';
  signature: string;
  title: BiText;
  summary: BiText;
  snippet: string;
}

export const DOC_ENTRIES: DocEntry[] = [
  {
    id: 'doc-fmt-println',
    pkg: 'fmt',
    signature: 'func Println(a ...any) (n int, err error)',
    title: { fa: 'چاپ با فاصله و خط جدید', en: 'Print Line with Spaces' },
    summary: {
      fa: 'آرگومان‌ها را با یک فاصله بینشان چاپ می‌کند و در انتها خط جدید می‌افزاید.',
      en: 'Formats arguments using default formats, inserts spaces between operands, and appends a newline.',
    },
    snippet: `package main

import "fmt"

func main() {
\tfmt.Println("Go", 1.24, true)
}`,
  },
  {
    id: 'doc-fmt-printf',
    pkg: 'fmt',
    signature: 'func Printf(format string, a ...any) (n int, err error)',
    title: { fa: 'چاپ قالب‌بندی‌شده با verbها', en: 'Formatted Output with Verbs' },
    summary: {
      fa: 'با verbهایی مثل %v، %+v، %T، %d، %.2f، %s و %q خروجی دقیق می‌سازد.',
      en: 'Formats according to verbs (`%v`, `%+v`, `%T`, `%d`, `%.2f`, `%s`, `%q`) and writes to stdout.',
    },
    snippet: `package main

import "fmt"

func main() {
\tprice := 19.5
\tfmt.Printf("type=%T val=%.2f hex=%x\\n", price, price, 255)
}`,
  },
  {
    id: 'doc-fmt-sprintf',
    pkg: 'fmt',
    signature: 'func Sprintf(format string, a ...any) string',
    title: { fa: 'ساخت رشته قالب‌بندی‌شده', en: 'Build Formatted String' },
    summary: {
      fa: 'مانند Printf کار می‌کند اما به جای چاپ، رشته نهایی را برمی‌گرداند.',
      en: 'Formats according to a format specifier and returns the resulting string instead of printing.',
    },
    snippet: `package main

import "fmt"

func main() {
\tmsg := fmt.Sprintf("user-%04d", 7)
\tfmt.Println(msg)
}`,
  },
  {
    id: 'doc-strings-ops',
    pkg: 'strings',
    signature: 'Contains / Split / Join / TrimSpace / ReplaceAll',
    title: { fa: 'ابزارهای پرکاربرد رشته', en: 'Core String Utilities' },
    summary: {
      fa: 'از آنجا که رشته‌ها در Go تغییرناپذیرند، همه توابع strings یک رشته یا اسلایس جدید برمی‌گردانند.',
      en: 'Because strings are immutable, `strings` functions return new strings or slices without modifying inputs.',
    },
    snippet: `package main

import (
\t"fmt"
\t"strings"
)

func main() {
\traw := "  go,rust,zig  "
\tparts := strings.Split(strings.TrimSpace(raw), ",")
\tfmt.Println(strings.Join(parts, " | "))
\tfmt.Println(strings.Contains(raw, "go"), strings.ToUpper(parts[0]))
}`,
  },
  {
    id: 'doc-strconv-parse',
    pkg: 'strconv',
    signature: 'Atoi(s string) (int, error) / Itoa(i int) string',
    title: { fa: 'تبدیل رشته به عدد و برعکس', en: 'String-Number Conversions' },
    summary: {
      fa: 'در Go تبدیل int(str) مجاز نیست؛ برای پارس رشته به عدد از strconv.Atoi یا ParseFloat استفاده کنید.',
      en: 'Go forbids `int("42")`. Use `strconv.Atoi`, `strconv.Itoa`, and `strconv.ParseFloat` with explicit error checks.',
    },
    snippet: `package main

import (
\t"fmt"
\t"strconv"
)

func main() {
\tn, err := strconv.Atoi("2026")
\tfmt.Println(n+1, err)
\tfmt.Println("text:" + strconv.Itoa(99))
}`,
  },
  {
    id: 'doc-slices-pkg',
    pkg: 'slices',
    signature: 'slices.Contains / Sort / Reverse / Clone',
    title: { fa: 'عملیات استاندارد روی Slice', en: 'Standard Slice Helpers' },
    summary: {
      fa: 'پکیج slices در نسخه‌های مدرن Go توابع آماده جستجو، مرتب‌سازی، معکوس و کپی ایمن را ارائه می‌دهد.',
      en: 'The modern `slices` package provides clean generics-based helpers for searching, sorting, reversing, and cloning.',
    },
    snippet: `package main

import (
\t"fmt"
\t"slices"
)

func main() {
\tnums := []int{30, 10, 20}
\tslices.Sort(nums)
\tslices.Reverse(nums)
\tfmt.Println(nums, slices.Contains(nums, 20))
}`,
  },
  {
    id: 'doc-maps-pkg',
    pkg: 'maps',
    signature: 'make(map[K]V) / v, ok := m[k] / delete(m, k)',
    title: { fa: 'عملیات اصلی Map', en: 'Map Operations & Cloning' },
    summary: {
      fa: 'با make بسازید، با الگوی comma-ok وجود کلید را بررسی کنید و با delete کلید را حذف کنید.',
      en: 'Allocate with `make`, check key presence via `v, ok := m[k]`, delete keys with `delete`, or clone via `maps.Clone`.',
    },
    snippet: `package main

import (
\t"fmt"
\t"maps"
)

func main() {
\ta := map[string]int{"go": 1, "c": 2}
\tb := maps.Clone(a)
\tdelete(b, "c")
\tv, ok := b["c"]
\tfmt.Println(a, b, v, ok)
}`,
  },
  {
    id: 'doc-errors-pkg',
    pkg: 'errors',
    signature: 'errors.New(text string) error / fmt.Errorf(...)',
    title: { fa: 'ساخت و بازگرداندن خطا', en: 'Creating & Wrapping Errors' },
    summary: {
      fa: 'خطاها در Go مقادیر معمولی هستند؛ برای پیام ثابت از errors.New و برای متن قالب‌بندی‌شده از fmt.Errorf استفاده کنید.',
      en: 'Errors are ordinary values implementing `error`. Use `errors.New` for static messages and `fmt.Errorf` for context.',
    },
    snippet: `package main

import (
\t"errors"
\t"fmt"
)

func divide(a, b int) (int, error) {
\tif b == 0 {
\t\treturn 0, errors.New("division by zero")
\t}
\treturn a / b, nil
}

func main() {
\tif _, err := divide(10, 0); err != nil {
\t\tfmt.Println("failed:", err)
\t}
}`,
  },
  {
    id: 'doc-sync-wg',
    pkg: 'sync',
    signature: 'var wg sync.WaitGroup -> Add / Done / Wait',
    title: { fa: 'همگام‌سازی گوروتین‌ها با WaitGroup', en: 'WaitGroup Synchronization' },
    summary: {
      fa: 'قبل از go مقدار Add(1)، داخل گوروتین defer wg.Done() و در پایان wg.Wait() برای انتظار کامل.',
      en: 'Call `wg.Add(1)` before spawning, `defer wg.Done()` inside each goroutine, and `wg.Wait()` to join them.',
    },
    snippet: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\tvar wg sync.WaitGroup
\tfor i := 1; i <= 3; i++ {
\t\twg.Add(1)
\t\tid := i
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tfmt.Printf("worker %d done\\n", id)
\t\t}()
\t}
\twg.Wait()
}`,
  },
  {
    id: 'doc-cli-cmds',
    pkg: 'cli',
    signature: 'go run / go build / go test / gofmt / go mod init',
    title: { fa: 'دستورهای خط فرمان Go CLI', en: 'Essential Go CLI Commands' },
    summary: {
      fa: 'Go ابزارهای کامپایل، تست، قالب‌بندی و مدیریت ماژول را یکجا در دستور go دارد: `go mod init`، `go run .`، `go build`، `go test ./...`، `gofmt -w .`.',
      en: 'The `go` toolchain ships everything in one binary: `go mod init`, `go run .`, `go build`, `go test -v ./...`, `go test -race`, and `gofmt -w .`.',
    },
    snippet: `package main

import "fmt"

func main() {
\tcmds := []string{
\t\t"go mod init example.com/app",
\t\t"go run .",
\t\t"go test -v ./...",
\t\t"go build -o app .",
\t\t"gofmt -w .",
\t}
\tfor _, c := range cmds {
\t\tfmt.Println(c)
\t}
}`,
  },
];
