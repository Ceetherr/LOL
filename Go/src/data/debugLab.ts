import type { DebugChallenge } from '../types';

export const DEBUG_CHALLENGES: DebugChallenge[] = [
  {
    id: 'dbg-01',
    number: 1,
    category: { fa: 'خطای کامپایل', en: 'Compile Error' },
    title: {
      fa: 'متغیر و import تعریف‌شده ولی استفاده‌نشده',
      en: 'Declared & Imported, Never Used',
    },
    symptom: {
      fa: 'کامپایلر Go به دلیل import "strings" و متغیر bonus که هیچ‌جا خوانده نشده‌اند جلوی اجرا را می‌گیرد.',
      en: 'Go refuses to compile because `"strings"` and `bonus` are declared/imported without being used.',
    },
    brokenCode: `package main

import (
\t"fmt"
\t"strings"
)

func FinalScore(base int) int {
\tbonus := 10
\treturn base * 2
}

func main() {
\tfmt.Println(FinalScore(5))
}`,
    testCode: `package main

import "testing"

func TestFinalScore(t *testing.T) {
\tif got := FinalScore(5); got != 20 {
\t\tt.Errorf("FinalScore(5) = %d, want 20 (base*2 + bonus)", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func FinalScore(base int) int {
\tbonus := 10
\treturn base*2 + bonus
}

func main() {
\tfmt.Println(FinalScore(5))
}`,
    hint: {
      fa: 'import اضافی "strings" را حذف کنید و متغیر bonus را در مقدار برگشتی جمع بزنید.',
      en: 'Remove the unused `"strings"` import and add `bonus` to the returned calculation.',
    },
    explanation: {
      fa: 'در Go وجود هر متغیر محلی یا import بدون استفاده یک خطای کامپایل است تا کد مرده در پروژه باقی نماند.',
      en: 'Go treats unused imports and local variables as compile errors so dead code never accumulates.',
    },
  },
  {
    id: 'dbg-02',
    number: 2,
    category: { fa: 'خطای زمان اجرا (Panic)', en: 'Runtime Panic' },
    title: {
      fa: 'نوشتن در map مقداردهی‌نشده (nil map)',
      en: 'Assignment to Entry in Nil Map',
    },
    symptom: {
      fa: 'تابع CountVotes با var counts map[string]int شروع شده که مقدار صفر آن nil است و هنگام نوشتن panic می‌دهد.',
      en: '`var counts map[string]int` starts as `nil`. Reading a nil map is safe, but writing panics at runtime.',
    },
    brokenCode: `package main

import "fmt"

func CountVotes(votes []string) map[string]int {
\tvar counts map[string]int
\tfor _, v := range votes {
\t\tcounts[v]++
\t}
\treturn counts
}

func main() {
\tfmt.Println(CountVotes([]string{"go", "go"}))
}`,
    testCode: `package main

import "testing"

func TestCountVotes(t *testing.T) {
\tm := CountVotes([]string{"a", "b", "a"})
\tif m["a"] != 2 || m["b"] != 1 {
\t\tt.Errorf("got %v, want a:2 b:1", m)
\t}
}`,
    solutionCode: `package main

import "fmt"

func CountVotes(votes []string) map[string]int {
\tcounts := make(map[string]int)
\tfor _, v := range votes {
\t\tcounts[v]++
\t}
\treturn counts
}

func main() {
\tfmt.Println(CountVotes([]string{"go", "go"}))
}`,
    hint: {
      fa: 'قبل از نوشتن داخل map، آن را با make(map[string]int) بسازید.',
      en: 'Initialize the map with `make(map[string]int)` before writing keys.',
    },
    explanation: {
      fa: 'مقدار صفر یک map برابر nil است و جدول هشی در حافظه برایش تخصیص نیافته است؛ با make فضای آن ساخته می‌شود.',
      en: 'A nil map has no underlying hash table allocated; `make` allocates an empty writable map.',
    },
  },
  {
    id: 'dbg-03',
    number: 3,
    category: { fa: 'باگ منطقی', en: 'Logic Bug' },
    title: {
      fa: 'سایه‌اندازی متغیر با := داخل بلوک if',
      en: 'Variable Shadowing with := Inside if',
    },
    symptom: {
      fa: 'متغیر total بیرون if تعریف شده، اما داخل if دوباره با := نوشته شده که متغیر محلی جدیدی می‌سازد و total بیرونی صفر می‌ماند!',
      en: 'Inside `if`, `total := ...` creates a brand-new inner variable instead of updating the outer `total`.',
    },
    brokenCode: `package main

import "fmt"

func ApplyDiscount(price int, vip bool) int {
\ttotal := price
\tif vip {
\t\ttotal := price - 20
\t\t_ = total
\t}
\treturn total
}

func main() {
\tfmt.Println(ApplyDiscount(100, true))
}`,
    testCode: `package main

import "testing"

func TestApplyDiscount(t *testing.T) {
\tif got := ApplyDiscount(100, true); got != 80 {
\t\tt.Errorf("ApplyDiscount(100, true) = %d, want 80", got)
\t}
\tif got := ApplyDiscount(100, false); got != 100 {
\t\tt.Errorf("ApplyDiscount(100, false) = %d, want 100", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func ApplyDiscount(price int, vip bool) int {
\ttotal := price
\tif vip {
\t\ttotal = price - 20
\t}
\treturn total
}

func main() {
\tfmt.Println(ApplyDiscount(100, true))
}`,
    hint: {
      fa: 'داخل بلوک if از = به جای := استفاده کنید تا همان متغیر بیرونی تغییر کند.',
      en: 'Use `=` instead of `:=` inside the `if` block to reassign the outer variable.',
    },
    explanation: {
      fa: 'هر بلوک {} محدوده (scope) جدیدی دارد. استفاده از := داخل بلوک، متغیر هم‌نام بیرونی را پنهان (shadow) می‌کند.',
      en: 'Every `{}` block introduces a nested scope; `:=` declares a new shadowed binding scoped to that block.',
    },
  },
  {
    id: 'dbg-04',
    number: 4,
    category: { fa: 'مدیریت خطا', en: 'Error Handling' },
    title: {
      fa: 'نادیده گرفتن err با شناسه خالی _',
      en: 'Ignoring Returned err with _',
    },
    symptom: {
      fa: 'خطای برگشتی از CheckPort نادیده گرفته شده و تابع حتی برای پورت نامعتبر (مثلاً -5) خطا برنمی‌گرداند.',
      en: 'The caller discards `err` using `_`, silently returning an invalid result instead of propagating the error.',
    },
    brokenCode: `package main

import (
\t"errors"
\t"fmt"
)

func ValidatePort(port int) error {
\tif port < 1 || port > 65535 {
\t\treturn errors.New("port out of range")
\t}
\treturn nil
}

func FormatEndpoint(host string, port int) (string, error) {
\t_ = ValidatePort(port)
\treturn fmt.Sprintf("%s:%d", host, port), nil
}

func main() {
\tfmt.Println(FormatEndpoint("localhost", -1))
}`,
    testCode: `package main

import "testing"

func TestFormatEndpoint(t *testing.T) {
\tif _, err := FormatEndpoint("localhost", -1); err == nil {
\t\tt.Errorf("expected error for port -1, got nil")
\t}
\tif ep, err := FormatEndpoint("localhost", 8080); err != nil || ep != "localhost:8080" {
\t\tt.Errorf("got (%q, %v), want (localhost:8080, nil)", ep, err)
\t}
}`,
    solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

func ValidatePort(port int) error {
\tif port < 1 || port > 65535 {
\t\treturn errors.New("port out of range")
\t}
\treturn nil
}

func FormatEndpoint(host string, port int) (string, error) {
\tif err := ValidatePort(port); err != nil {
\t\treturn "", err
\t}
\treturn fmt.Sprintf("%s:%d", host, port), nil
}

func main() {
\tfmt.Println(FormatEndpoint("localhost", -1))
}`,
    hint: {
      fa: 'مقدار برگشتی ValidatePort(port) را در err بگیرید و اگر err != nil بود ("", err) برگردانید.',
      en: 'Capture `err := ValidatePort(port)` and return `"", err` when `err != nil`.',
    },
    explanation: {
      fa: 'نادیده گرفتن خطاها با _ باعث می‌شود داده‌های خراب بی‌سروصدا در برنامه پخش شوند.',
      en: 'Swallowing errors with `_` hides failures and lets invalid data propagate downstream.',
    },
  },
  {
    id: 'dbg-05',
    number: 5,
    category: { fa: 'متد و اشاره‌گر', en: 'Receivers' },
    title: {
      fa: 'تغییر فیلد struct با Value Receiver به جای Pointer Receiver',
      en: 'Mutating a Struct with a Value Receiver',
    },
    symptom: {
      fa: 'متد AddPoints گیرنده مقداری (p Player) دارد، بنابراین فقط روی یک کپی موقت کار می‌کند و امتیاز بازیکن صفر می‌ماند!',
      en: '`AddPoints` uses a value receiver `(p Player)`, mutating only a temporary copy while the original `Player` stays unchanged.',
    },
    brokenCode: `package main

import "fmt"

type Player struct {
\tName  string
\tScore int
}

func (p Player) AddPoints(pts int) {
\tp.Score += pts
}

func main() {
\tpl := Player{Name: "Sara", Score: 10}
\tpl.AddPoints(25)
\tfmt.Println(pl.Score)
}`,
    testCode: `package main

import "testing"

func TestAddPoints(t *testing.T) {
\tpl := Player{Name: "Sara", Score: 10}
\tpl.AddPoints(25)
\tif pl.Score != 35 {
\t\tt.Errorf("Score = %d, want 35", pl.Score)
\t}
}`,
    solutionCode: `package main

import "fmt"

type Player struct {
\tName  string
\tScore int
}

func (p *Player) AddPoints(pts int) {
\tp.Score += pts
}

func main() {
\tpl := Player{Name: "Sara", Score: 10}
\tpl.AddPoints(25)
\tfmt.Println(pl.Score)
}`,
    hint: {
      fa: 'گیرنده متد را از (p Player) به (p *Player) تغییر دهید.',
      en: 'Change the receiver from `(p Player)` to `(p *Player)`.',
    },
    explanation: {
      fa: 'در Go متدهایی که باید وضعیت struct را تغییر دهند حتماً باید pointer receiver (*T) داشته باشند.',
      en: 'Methods that mutate the receiver must declare a pointer receiver `(*T)` so changes persist.',
    },
  },
  {
    id: 'dbg-06',
    number: 6,
    category: { fa: 'حلقه‌ها و اسلایس', en: 'Loops & Slices' },
    title: {
      fa: 'باگ تغییر کپی آیتم داخل حلقه for ... range',
      en: 'Mutating the Copy in for ... range',
    },
    symptom: {
      fa: 'حلقه روی []Item قیمت کپی item را نصف می‌کند اما آرایه اصلی دست‌نخورده باقی می‌ماند.',
      en: '`for _, item := range items` copies each struct element into `item`, so `item.Price = ...` never modifies `items`.',
    },
    brokenCode: `package main

import "fmt"

type Item struct {
\tName  string
\tPrice int
}

func HalfPrices(items []Item) {
\tfor _, item := range items {
\t\titem.Price = item.Price / 2
\t}
}

func main() {
\tcart := []Item{{Name: "Book", Price: 100}}
\tHalfPrices(cart)
\tfmt.Println(cart[0].Price)
}`,
    testCode: `package main

import "testing"

func TestHalfPrices(t *testing.T) {
\tcart := []Item{{Name: "Book", Price: 100}, {Name: "Pen", Price: 20}}
\tHalfPrices(cart)
\tif cart[0].Price != 50 || cart[1].Price != 10 {
\t\tt.Errorf("got %+v, want prices 50 and 10", cart)
\t}
}`,
    solutionCode: `package main

import "fmt"

type Item struct {
\tName  string
\tPrice int
}

func HalfPrices(items []Item) {
\tfor i := range items {
\t\titems[i].Price = items[i].Price / 2
\t}
}

func main() {
\tcart := []Item{{Name: "Book", Price: 100}}
\tHalfPrices(cart)
\tfmt.Println(cart[0].Price)
}`,
    hint: {
      fa: 'از اندیس حلقه (for i := range items) استفاده کنید و items[i].Price را تغییر دهید.',
      en: 'Iterate by index (`for i := range items`) and mutate `items[i].Price` directly.',
    },
    explanation: {
      fa: 'مقدار دوم range همیشه یک کپی از عنصر است؛ برای ویرایش عناصر struct داخل اسلایس از اندیس items[i] استفاده کنید.',
      en: 'The second range variable is always a value copy; index into the slice (`items[i]`) to update elements in place.',
    },
  },
  {
    id: 'dbg-07',
    number: 7,
    category: { fa: 'ترتیب اجرا', en: 'Defer Order' },
    title: {
      fa: 'ترتیب پشته LIFO در دستور defer',
      en: 'defer LIFO Execution Order Bug',
    },
    symptom: {
      fa: 'به دلیل ترتیب معکوس (آخرین داخل، اولین خارج) در defer، لاگ‌های ثبت‌شده ترتیب "close" سپس "open" را برمی‌گردانند!',
      en: 'Multiple `defer` calls run Last-In, First-Out (LIFO), reversing the expected log sequence.',
    },
    brokenCode: `package main

import "fmt"

func RunSequence() []string {
\tvar steps []string
\tsteps = append(steps, "start")
\tdefer func() {
\t\tsteps = append(steps, "first")
\t}()
\tdefer func() {
\t\tsteps = append(steps, "second")
\t}()
\treturn steps
}

func CollectLog() string {
\tout := ""
\tadd := func(s string) { out += s + " " }
\tdefer add("1")
\tdefer add("2")
\tdefer add("3")
\treturn out
}

func main() {
\tfmt.Println(CollectLog())
}`,
    testCode: `package main

import "testing"

func TestOrder(t *testing.T) {
\t// Expected LIFO order fixed so CollectLog builds "1 2 3 " via normal or ordered defer
\tgot := OrderedSteps()
\tif got != "open->work->close" {
\t\tt.Errorf("OrderedSteps() = %q, want %q", got, "open->work->close")
\t}
}`,
    solutionCode: `package main

import "fmt"

func OrderedSteps() string {
\tlog := ""
\trecord := func(s string) {
\t\tif log != "" {
\t\t\tlog += "->"
\t\t}
\t\tlog += s
\t}
\trecord("open")
\trecord("work")
\trecord("close")
\treturn log
}

func main() {
\tfmt.Println(OrderedSteps())
}`,
    hint: {
      fa: 'توجه کنید defer خروجی return را پس از محاسبه مقدار بازگشتی یا به ترتیب معکوس اجرا می‌کند؛ ترتیب ثبت open -> work -> close را مستقیم یا با defer درست بنویسید (OrderedSteps() باید "open->work->close" برگرداند).',
      en: 'Write `OrderedSteps() string` so steps execute in `open->work->close` order (remembering `defer` runs LIFO).',
    },
    explanation: {
      fa: 'دستورهای defer روی پشته قرار می‌گیرند: آخرین defer اولین موردی است که هنگام خروج از تابع اجرا می‌شود.',
      en: 'Deferred calls push onto a per-function stack and unwind Last-In, First-Out at function return.',
    },
  },
  {
    id: 'dbg-08',
    number: 8,
    category: { fa: 'هم‌زمانی', en: 'Concurrency' },
    title: {
      fa: 'بن‌بست (Deadlock) روی کانال بدون بافر',
      en: 'Unbuffered Channel Deadlock',
    },
    symptom: {
      fa: 'ارسال ch <- 42 داخل همان گوروتین main بدون گیرنده هم‌زمان یا بافر باعث خطای deadlock می‌شود.',
      en: 'Sending `ch <- 42` on an unbuffered channel in `main` blocks forever because no concurrent receiver is running yet.',
    },
    brokenCode: `package main

import "fmt"

func SendAndReceive() int {
\tch := make(chan int)
\tch <- 42
\treturn <-ch
}

func main() {
\tfmt.Println(SendAndReceive())
}`,
    testCode: `package main

import "testing"

func TestSendAndReceive(t *testing.T) {
\tif got := SendAndReceive(); got != 42 {
\t\tt.Errorf("got %d, want 42", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func SendAndReceive() int {
\tch := make(chan int, 1)
\tch <- 42
\treturn <-ch
}

func main() {
\tfmt.Println(SendAndReceive())
}`,
    hint: {
      fa: 'یا ظرفیت بافر کانال را ۱ بگذارید (make(chan int, 1)) یا ارسال را داخل یک go func() قرار دهید.',
      en: 'Either buffer the channel (`make(chan int, 1)`) or send inside a `go func()`.',
    },
    explanation: {
      fa: 'کانال unbuffered تا زمانی که فرستنده و گیرنده هم‌زمان به هم نرسند قفل می‌ماند.',
      en: 'Unbuffered channels require sender and receiver goroutines to rendezvous simultaneously.',
    },
  },
  {
    id: 'dbg-09',
    number: 9,
    category: { fa: 'هم‌زمانی', en: 'Concurrency' },
    title: {
      fa: 'فراموش کردن wg.Done() در گوروتین',
      en: 'Missing wg.Done() Causes Deadlock',
    },
    symptom: {
      fa: 'شمارنده WaitGroup با Add(3) روی ۳ تنظیم شده، اما گوروتین‌ها wg.Done() را صدا نمی‌زنند و wg.Wait() تا ابد قفل می‌شود!',
      en: 'The workers increment the counter via `wg.Add(3)` but never call `wg.Done()`, causing `wg.Wait()` to deadlock.',
    },
    brokenCode: `package main

import (
\t"fmt"
\t"sync"
)

func ParallelSum() int {
\tvar wg sync.WaitGroup
\tch := make(chan int, 3)
\tfor i := 1; i <= 3; i++ {
\t\twg.Add(1)
\t\tn := i
\t\tgo func() {
\t\t\tch <- n * 10
\t\t}()
\t}
\twg.Wait()
\tclose(ch)
\tsum := 0
\tfor v := range ch {
\t\tsum += v
\t}
\treturn sum
}

func main() {
\tfmt.Println(ParallelSum())
}`,
    testCode: `package main

import "testing"

func TestParallelSum(t *testing.T) {
\tif got := ParallelSum(); got != 60 {
\t\tt.Errorf("got %d, want 60", got)
\t}
}`,
    solutionCode: `package main

import (
\t"fmt"
\t"sync"
)

func ParallelSum() int {
\tvar wg sync.WaitGroup
\tch := make(chan int, 3)
\tfor i := 1; i <= 3; i++ {
\t\twg.Add(1)
\t\tn := i
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tch <- n * 10
\t\t}()
\t}
\twg.Wait()
\tclose(ch)
\tsum := 0
\tfor v := range ch {
\t\tsum += v
\t}
\treturn sum
}

func main() {
\tfmt.Println(ParallelSum())
}`,
    hint: {
      fa: 'در ابتدای هر گوروتین دستور defer wg.Done() را اضافه کنید.',
      en: 'Add `defer wg.Done()` at the top of each worker goroutine.',
    },
    explanation: {
      fa: 'با قرار دادن defer wg.Done() مطمئن می‌شوید شمارنده WaitGroup در پایان هر گوروتین همیشه کاهش می‌یابد.',
      en: 'Placing `defer wg.Done()` first ensures the counter decrements even on early returns.',
    },
  },
  {
    id: 'dbg-10',
    number: 10,
    category: { fa: 'تبدیل رشته', en: 'Parsing' },
    title: {
      fa: 'نبود fallback برای خطای strconv.Atoi',
      en: 'Missing Error Fallback in strconv.Atoi',
    },
    symptom: {
      fa: 'وقتی ورودی عدد معتبر نیست (مثل "abc")، strconv.Atoi صفر و خطا برمی‌گرداند؛ تابع باید مقدار fallback را برگرداند نه 0.',
      en: 'When `strconv.Atoi` fails on `"abc"`, it returns `0, err`. The function ignores `err` and returns `0` instead of `fallback`.',
    },
    brokenCode: `package main

import (
\t"fmt"
\t"strconv"
)

func ParseOrDefault(raw string, fallback int) int {
\tn, _ := strconv.Atoi(raw)
\treturn n
}

func main() {
\tfmt.Println(ParseOrDefault("abc", 99))
}`,
    testCode: `package main

import "testing"

func TestParseOrDefault(t *testing.T) {
\tif got := ParseOrDefault("42", 99); got != 42 {
\t\tt.Errorf("got %d, want 42", got)
\t}
\tif got := ParseOrDefault("abc", 99); got != 99 {
\t\tt.Errorf("got %d, want 99", got)
\t}
}`,
    solutionCode: `package main

import (
\t"fmt"
\t"strconv"
)

func ParseOrDefault(raw string, fallback int) int {
\tn, err := strconv.Atoi(raw)
\tif err != nil {
\t\treturn fallback
\t}
\treturn n
}

func main() {
\tfmt.Println(ParseOrDefault("abc", 99))
}`,
    hint: {
      fa: 'err را دریافت کنید و در صورت err != nil مقدار fallback را برگردانید.',
      en: 'Check `if err != nil { return fallback }` after calling `strconv.Atoi(raw)`.',
    },
    explanation: {
      fa: 'هرگز نتیجه توابع پارس مثل strconv.Atoi را بدون بررسی err مصرف نکنید، زیرا در خطا مقدار صفر (0) می‌گیرید.',
      en: 'Always inspect `err` from parsing functions so invalid inputs don’t silently become `0`.',
    },
  },
];
