import type { BiText } from '../types';

export interface QuickStartStep {
  id: string;
  stage: 1 | 2 | 3;
  stageTitle: BiText;
  title: BiText;
  goal: BiText;
  starterCode: string;
  testCode: string;
  solutionCode: string;
}

export const QUICK_START_STEPS: QuickStartStep[] = [
  {
    id: 'qs-1',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱ — اولین خروجی و متغیر', en: 'Stage 1 — First Output & Variables' },
    title: { fa: '۱. سلام به Go با Println', en: '1. Say Hello with fmt.Println' },
    goal: {
      fa: 'تابع Greet را طوری کامل کنید که رشته "Hello, Go!" را برگرداند و آن را در main چاپ کنید.',
      en: 'Make `Greet()` return `"Hello, Go!"` and print it inside `main()`.',
    },
    starterCode: `package main

import "fmt"

func Greet() string {
\treturn ""
}

func main() {
\tfmt.Println(Greet())
}`,
    testCode: `package main

import "testing"

func TestGreet(t *testing.T) {
\tif got := Greet(); got != "Hello, Go!" {
\t\tt.Errorf("Greet() = %q; want %q", got, "Hello, Go!")
\t}
}`,
    solutionCode: `package main

import "fmt"

func Greet() string {
\treturn "Hello, Go!"
}

func main() {
\tfmt.Println(Greet())
}`,
  },
  {
    id: 'qs-2',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱ — اولین خروجی و متغیر', en: 'Stage 1 — First Output & Variables' },
    title: { fa: '۲. تعریف کوتاه و قالب‌بندی Printf', en: '2. Short Variables & fmt.Printf' },
    goal: {
      fa: 'تابع FormatUser(name string, age int) string را با fmt.Sprintf بنویسید تا خروجی مثل "Ali (24)" برگرداند.',
      en: 'Implement `FormatUser(name string, age int) string` using `fmt.Sprintf` to return `"Ali (24)"`.',
    },
    starterCode: `package main

import "fmt"

func FormatUser(name string, age int) string {
\treturn ""
}

func main() {
\tfmt.Println(FormatUser("Ali", 24))
}`,
    testCode: `package main

import "testing"

func TestFormatUser(t *testing.T) {
\tif got := FormatUser("Ali", 24); got != "Ali (24)" {
\t\tt.Errorf("got %q, want %q", got, "Ali (24)")
\t}
}`,
    solutionCode: `package main

import "fmt"

func FormatUser(name string, age int) string {
\treturn fmt.Sprintf("%s (%d)", name, age)
}`,
  },
  {
    id: 'qs-3',
    stage: 1,
    stageTitle: { fa: 'مرحله ۱ — اولین خروجی و متغیر', en: 'Stage 1 — First Output & Variables' },
    title: { fa: '۳. شرط if و خروجی چندگانه', en: '3. Conditions & Guard Clauses' },
    goal: {
      fa: 'تابع SafeDiv(a, b int) (int, bool) را بنویسید؛ اگر b == 0 بود (0, false) و در غیر این صورت (a/b, true) برگرداند.',
      en: 'Write `SafeDiv(a, b int) (int, bool)` returning `(0, false)` when `b == 0`, otherwise `(a/b, true)`.',
    },
    starterCode: `package main

import "fmt"

func SafeDiv(a, b int) (int, bool) {
\treturn 0, false
}

func main() {
\tv, ok := SafeDiv(10, 2)
\tfmt.Println(v, ok)
}`,
    testCode: `package main

import "testing"

func TestSafeDiv(t *testing.T) {
\tif v, ok := SafeDiv(10, 0); ok || v != 0 {
\t\tt.Errorf("SafeDiv(10, 0) = (%d, %v), want (0, false)", v, ok)
\t}
\tif v, ok := SafeDiv(12, 3); !ok || v != 4 {
\t\tt.Errorf("SafeDiv(12, 3) = (%d, %v), want (4, true)", v, ok)
\t}
}`,
    solutionCode: `package main

import "fmt"

func SafeDiv(a, b int) (int, bool) {
\tif b == 0 {
\t\treturn 0, false
\t}
\treturn a / b, true
}

func main() {
\tv, ok := SafeDiv(10, 2)
\tfmt.Println(v, ok)
}`,
  },
  {
    id: 'qs-4',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲ — حلقه‌ها، اسلایس و مپ', en: 'Stage 2 — Loops, Slices & Maps' },
    title: { fa: '۴. جمع اعداد اسلایس با range', en: '4. Summing a Slice with range' },
    goal: {
      fa: 'تابع SumAll(nums []int) int را با حلقه for ... range پیاده‌سازی کنید.',
      en: 'Implement `SumAll(nums []int) int` using a `for ... range` loop.',
    },
    starterCode: `package main

import "fmt"

func SumAll(nums []int) int {
\ttotal := 0
\t// loop here
\treturn total
}

func main() {
\tfmt.Println(SumAll([]int{2, 4, 6}))
}`,
    testCode: `package main

import "testing"

func TestSumAll(t *testing.T) {
\tif got := SumAll([]int{2, 4, 6}); got != 12 {
\t\tt.Errorf("got %d, want 12", got)
\t}
\tif got := SumAll(nil); got != 0 {
\t\tt.Errorf("got %d, want 0", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func SumAll(nums []int) int {
\ttotal := 0
\tfor _, n := range nums {
\t\ttotal += n
\t}
\treturn total
}

func main() {
\tfmt.Println(SumAll([]int{2, 4, 6}))
}`,
  },
  {
    id: 'qs-5',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲ — حلقه‌ها، اسلایس و مپ', en: 'Stage 2 — Loops, Slices & Maps' },
    title: { fa: '۵. فیلتر کردن و append روی اسلایس', en: '5. Filtering & Appending Slices' },
    goal: {
      fa: 'تابع EvenOnly(nums []int) []int را بنویسید که فقط اعداد زوج را در اسلایس جدید برگرداند.',
      en: 'Implement `EvenOnly(nums []int) []int` returning only even numbers in a new slice.',
    },
    starterCode: `package main

import "fmt"

func EvenOnly(nums []int) []int {
\tout := []int{}
\treturn out
}

func main() {
\tfmt.Println(EvenOnly([]int{1, 2, 3, 4}))
}`,
    testCode: `package main

import "testing"

func TestEvenOnly(t *testing.T) {
\tgot := EvenOnly([]int{1, 2, 3, 4, 6})
\tif len(got) != 3 || got[0] != 2 || got[2] != 6 {
\t\tt.Errorf("got %v, want [2 4 6]", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func EvenOnly(nums []int) []int {
\tout := []int{}
\tfor _, n := range nums {
\t\tif n%2 == 0 {
\t\t\tout = append(out, n)
\t\t}
\t}
\treturn out
}

func main() {
\tfmt.Println(EvenOnly([]int{1, 2, 3, 4}))
}`,
  },
  {
    id: 'qs-6',
    stage: 2,
    stageTitle: { fa: 'مرحله ۲ — حلقه‌ها، اسلایس و مپ', en: 'Stage 2 — Loops, Slices & Maps' },
    title: { fa: '۶. شمارش تکرار با map', en: '6. Counting Items with map' },
    goal: {
      fa: 'تابع CountWords(words []string) map[string]int را با make بسازید تا تعداد هر کلمه را بشمارد.',
      en: 'Implement `CountWords(words []string) map[string]int` initialized via `make`.',
    },
    starterCode: `package main

import "fmt"

func CountWords(words []string) map[string]int {
\tcounts := make(map[string]int)
\treturn counts
}

func main() {
\tfmt.Println(CountWords([]string{"go", "rust", "go"}))
}`,
    testCode: `package main

import "testing"

func TestCountWords(t *testing.T) {
\tm := CountWords([]string{"go", "rust", "go"})
\tif m["go"] != 2 || m["rust"] != 1 {
\t\tt.Errorf("got %v, want go:2 rust:1", m)
\t}
}`,
    solutionCode: `package main

import "fmt"

func CountWords(words []string) map[string]int {
\tcounts := make(map[string]int)
\tfor _, w := range words {
\t\tcounts[w]++
\t}
\treturn counts
}

func main() {
\tfmt.Println(CountWords([]string{"go", "rust", "go"}))
}`,
  },
  {
    id: 'qs-7',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳ — استراکت، خطا و هم‌زمانی', en: 'Stage 3 — Structs, Errors & Concurrency' },
    title: { fa: '۷. Struct و متد با Pointer Receiver', en: '7. Struct & Pointer Receiver' },
    goal: {
      fa: 'متد (c *Counter) Inc() را طوری بنویسید که مقدار c.Value را یکی اضافه کند.',
      en: 'Implement `(c *Counter) Inc()` so calling `c.Inc()` increments `c.Value` in place.',
    },
    starterCode: `package main

import "fmt"

type Counter struct {
\tValue int
}

func (c *Counter) Inc() {
\t// increment c.Value
}

func main() {
\tc := Counter{Value: 1}
\tc.Inc()
\tfmt.Println(c.Value)
}`,
    testCode: `package main

import "testing"

func TestCounter(t *testing.T) {
\tc := Counter{}
\tc.Inc()
\tc.Inc()
\tif c.Value != 2 {
\t\tt.Errorf("got %d, want 2", c.Value)
\t}
}`,
    solutionCode: `package main

import "fmt"

type Counter struct {
\tValue int
}

func (c *Counter) Inc() {
\tc.Value++
}

func main() {
\tc := Counter{Value: 1}
\tc.Inc()
\tfmt.Println(c.Value)
}`,
  },
  {
    id: 'qs-8',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳ — استراکت، خطا و هم‌زمانی', en: 'Stage 3 — Structs, Errors & Concurrency' },
    title: { fa: '۸. برگرداندن error استاندارد', en: '8. Returning Idiomatic Errors' },
    goal: {
      fa: 'تابع CheckAge(age int) error را بنویسید: اگر age < 0 بود errors.New("negative age") وگرنه nil برگرداند.',
      en: 'Implement `CheckAge(age int) error`: return `errors.New("negative age")` if `age < 0`, else `nil`.',
    },
    starterCode: `package main

import (
\t"errors"
\t"fmt"
)

func CheckAge(age int) error {
\t_ = errors.New
\treturn nil
}

func main() {
\tfmt.Println(CheckAge(-1))
}`,
    testCode: `package main

import "testing"

func TestCheckAge(t *testing.T) {
\tif err := CheckAge(20); err != nil {
\t\tt.Errorf("unexpected err for 20: %v", err)
\t}
\tif err := CheckAge(-1); err == nil {
\t\tt.Errorf("expected error for -1, got nil")
\t}
}`,
    solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

func CheckAge(age int) error {
\tif age < 0 {
\t\treturn errors.New("negative age")
\t}
\treturn nil
}

func main() {
\tfmt.Println(CheckAge(-1))
}`,
  },
  {
    id: 'qs-9',
    stage: 3,
    stageTitle: { fa: 'مرحله ۳ — استراکت، خطا و هم‌زمانی', en: 'Stage 3 — Structs, Errors & Concurrency' },
    title: { fa: '۹. اولین گوروتین و کانال', en: '9. First Goroutine & Channel' },
    goal: {
      fa: 'تابع AsyncSquare(n int) int را بنویسید تا محاسبه n*n را در یک گوروتین انجام دهد و از کانال بخواند.',
      en: 'Implement `AsyncSquare(n int) int` using a goroutine and a channel.',
    },
    starterCode: `package main

import "fmt"

func AsyncSquare(n int) int {
\tch := make(chan int)
\t// spawn goroutine sending n*n into ch
\treturn <-ch
}

func main() {
\tfmt.Println(AsyncSquare(7))
}`,
    testCode: `package main

import "testing"

func TestAsyncSquare(t *testing.T) {
\tif got := AsyncSquare(9); got != 81 {
\t\tt.Errorf("got %d, want 81", got)
\t}
}`,
    solutionCode: `package main

import "fmt"

func AsyncSquare(n int) int {
\tch := make(chan int)
\tgo func() {
\t\tch <- n * n
\t}()
\treturn <-ch
}

func main() {
\tfmt.Println(AsyncSquare(7))
}`,
  },
];
