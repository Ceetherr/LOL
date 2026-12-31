import type { MiniProject } from '../types';

export const MINI_PROJECTS: MiniProject[] = [
  {
    id: 'proj-01',
    number: 1,
    title: {
      fa: 'مبدل دما با خروجی چندگانه و error',
      en: 'Unit Converter with Multiple Returns',
    },
    brief: {
      fa: 'تابعی بنویسید که دمای سانتی‌گراد را هم‌زمان به فارنهایت و کلوین تبدیل کند و اگر دما زیر صفر مطلق (-273.15) بود، خطای معتبر برگرداند.',
      en: 'Build a converter returning Fahrenheit and Kelvin simultaneously, rejecting temperatures below absolute zero (`-273.15`).',
    },
    requirements: [
      { fa: 'امضای تابع: ConvertC(c float64) (float64, float64, error)', en: 'Signature: `ConvertC(c float64) (float64, float64, error)`' },
      { fa: 'اگر c < -273.15 بود، (0, 0, error) برگردانید', en: 'Return `(0, 0, err)` when `c < -273.15`' },
      { fa: 'فرمول‌ها: f = c*1.8 + 32 و k = c + 273.15', en: 'Formulas: `f = c*1.8 + 32` and `k = c + 273.15`' },
    ],
    starterCode: `package main

import (
\t"errors"
\t"fmt"
)

func ConvertC(c float64) (float64, float64, error) {
\t_ = errors.New
\treturn 0, 0, nil
}

func main() {
\tf, k, err := ConvertC(25)
\tfmt.Printf("F=%.1f K=%.2f err=%v\\n", f, k, err)
}`,
    testCode: `package main

import "testing"

func TestConvertC(t *testing.T) {
\tf, k, err := ConvertC(0)
\tif err != nil || f != 32 || k != 273.15 {
\t\tt.Errorf("ConvertC(0) = (%v, %v, %v), want (32, 273.15, nil)", f, k, err)
\t}
\tif _, _, err := ConvertC(-300); err == nil {
\t\tt.Errorf("expected error below absolute zero")
\t}
}`,
    solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

func ConvertC(c float64) (float64, float64, error) {
\tif c < -273.15 {
\t\treturn 0, 0, errors.New("below absolute zero")
\t}
\treturn c*1.8 + 32, c + 273.15, nil
}

func main() {
\tf, k, err := ConvertC(25)
\tfmt.Printf("F=%.1f K=%.2f err=%v\\n", f, k, err)
}`,
    hint: {
      fa: 'ابتدا شرط c < -273.15 را با return 0, 0, errors.New(...) کنترل کنید، سپس هر دو تبدیل را برگردانید.',
      en: 'Guard `c < -273.15` first, then return both converted values and `nil`.',
    },
  },
  {
    id: 'proj-02',
    number: 2,
    title: {
      fa: 'شمارشگر بسامد کلمات با map و strings',
      en: 'Word Frequency Counter with map',
    },
    brief: {
      fa: 'متنی را به کلمات حروف‌کوچک بشکنید، تعداد تکرار هر کلمه را در map بشمارید و پرتکرارترین کلمه را پیدا کنید.',
      en: 'Tokenize lowercase words using `strings.Fields`, count frequencies in a `map[string]int`, and find the top word.',
    },
    requirements: [
      { fa: 'WordFreq(text string) map[string]int با حروف کوچک', en: '`WordFreq(text string) map[string]int` (case-insensitive)' },
      { fa: 'TopWord(freq map[string]int) string (پرتکرارترین کلمه؛ در تساوی ترتیب الفبایی کوچک‌تر)', en: '`TopWord(freq map[string]int) string` (tie-break alphabetically)' },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"strings"
)

func WordFreq(text string) map[string]int {
\t_ = strings.Fields
\treturn make(map[string]int)
}

func TopWord(freq map[string]int) string {
\treturn ""
}

func main() {
\tf := WordFreq("Go fast go clean GO")
\tfmt.Println(f, "top:", TopWord(f))
}`,
    testCode: `package main

import "testing"

func TestWordFreq(t *testing.T) {
\tf := WordFreq("Go fast go clean GO")
\tif f["go"] != 3 || f["fast"] != 1 {
\t\tt.Errorf("unexpected freq: %v", f)
\t}
\tif top := TopWord(f); top != "go" {
\t\tt.Errorf("TopWord = %q, want %q", top, "go")
\t}
}`,
    solutionCode: `package main

import (
\t"fmt"
\t"strings"
)

func WordFreq(text string) map[string]int {
\tm := make(map[string]int)
\tfor _, w := range strings.Fields(strings.ToLower(text)) {
\t\tm[w]++
\t}
\treturn m
}

func TopWord(freq map[string]int) string {
\tbest := ""
\tbestCount := -1
\tfor w, c := range freq {
\t\tif c > bestCount || (c == bestCount && w < best) {
\t\t\tbest = w
\t\t\tbestCount = c
\t\t}
\t}
\treturn best
}

func main() {
\tf := WordFreq("Go fast go clean GO")
\tfmt.Println(f, "top:", TopWord(f))
}`,
    hint: {
      fa: 'از strings.ToLower و strings.Fields استفاده کنید؛ در TopWord در صورت تساوی w < best را بررسی کنید.',
      en: 'Use `strings.Fields(strings.ToLower(text))`, and break ties in `TopWord` with `w < best`.',
    },
  },
  {
    id: 'proj-03',
    number: 3,
    title: {
      fa: 'فیلتر و مرتب‌سازی موجودی انبار با Slice',
      en: 'Slice Inventory Filter & Sorter',
    },
    brief: {
      fa: 'آیتم‌های موجود (Stock > 0) را فیلتر کنید و بر اساس قیمت صعودی مرتب نمایید.',
      en: 'Filter in-stock items (`Stock > 0`) into a new slice and sort them ascending by `Price`.',
    },
    requirements: [
      { fa: 'نوع Product با فیلدهای Name string, Price int, Stock int', en: 'Struct `Product` with `Name`, `Price`, `Stock`' },
      { fa: 'تابع AvailableSorted(items []Product) []Product', en: 'Function `AvailableSorted(items []Product) []Product`' },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"sort"
)

type Product struct {
\tName  string
\tPrice int
\tStock int
}

func AvailableSorted(items []Product) []Product {
\t_ = sort.Slice
\treturn []Product{}
}

func main() {
\tinv := []Product{
\t\t{Name: "Keyboard", Price: 80, Stock: 4},
\t\t{Name: "Monitor", Price: 300, Stock: 0},
\t\t{Name: "Mouse", Price: 25, Stock: 10},
\t}
\tfmt.Println(AvailableSorted(inv))
}`,
    testCode: `package main

import "testing"

func TestAvailableSorted(t *testing.T) {
\tinv := []Product{
\t\t{Name: "Keyboard", Price: 80, Stock: 4},
\t\t{Name: "Monitor", Price: 300, Stock: 0},
\t\t{Name: "Mouse", Price: 25, Stock: 10},
\t}
\tgot := AvailableSorted(inv)
\tif len(got) != 2 || got[0].Name != "Mouse" || got[1].Name != "Keyboard" {
\t\tt.Errorf("got %+v, want [Mouse Keyboard]", got)
\t}
}`,
    solutionCode: `package main

import (
\t"fmt"
\t"sort"
)

type Product struct {
\tName  string
\tPrice int
\tStock int
}

func AvailableSorted(items []Product) []Product {
\tout := []Product{}
\tfor _, p := range items {
\t\tif p.Stock > 0 {
\t\t\tout = append(out, p)
\t\t}
\t}
\tsort.Slice(out, func(i, j int) bool {
\t\treturn out[i].Price < out[j].Price
\t})
\treturn out
}

func main() {
\tinv := []Product{
\t\t{Name: "Keyboard", Price: 80, Stock: 4},
\t\t{Name: "Monitor", Price: 300, Stock: 0},
\t\t{Name: "Mouse", Price: 25, Stock: 10},
\t}
\tfmt.Println(AvailableSorted(inv))
}`,
    hint: {
      fa: 'ابتدا آیتم‌های Stock > 0 را append کنید، سپس با sort.Slice بر اساس out[i].Price < out[j].Price مرتب کنید.',
      en: 'Append items with `Stock > 0`, then sort with `sort.Slice`.',
    },
  },
  {
    id: 'proj-04',
    number: 4,
    title: {
      fa: 'کیف پول بانکی با Pointer Receiver و Error',
      en: 'Bank Wallet with Pointer Receiver & Error',
    },
    brief: {
      fa: 'استراکت Wallet را با متدهای Deposit و Withdraw بسازید تا موجودی را ایمن تغییر دهد و در برداشت بیش از موجودی خطا برگرداند.',
      en: 'Build a `Wallet` struct with pointer-receiver `Deposit` and `Withdraw` methods that validate amounts and prevent overdraft.',
    },
    requirements: [
      { fa: '(w *Wallet) Deposit(amount int) error — مبلغ <= 0 خطا بدهد', en: '`(w *Wallet) Deposit(amount int) error` — reject `amount <= 0`' },
      { fa: '(w *Wallet) Withdraw(amount int) error — مبلغ <= 0 یا بیشتر از Balance خطا بدهد', en: '`(w *Wallet) Withdraw(amount int) error` — reject `<= 0` or overdraft' },
    ],
    starterCode: `package main

import (
\t"errors"
\t"fmt"
)

type Wallet struct {
\tOwner   string
\tBalance int
}

func (w *Wallet) Deposit(amount int) error {
\t_ = errors.New
\treturn nil
}

func (w *Wallet) Withdraw(amount int) error {
\treturn nil
}

func main() {
\tw := Wallet{Owner: "Reza", Balance: 100}
\t_ = w.Deposit(50)
\t_ = w.Withdraw(30)
\tfmt.Println(w.Balance)
}`,
    testCode: `package main

import "testing"

func TestWallet(t *testing.T) {
\tw := Wallet{Owner: "Reza", Balance: 100}
\tif err := w.Deposit(-10); err == nil {
\t\tt.Errorf("expected error for negative deposit")
\t}
\tif err := w.Deposit(50); err != nil || w.Balance != 150 {
\t\tt.Errorf("Balance = %d, err = %v", w.Balance, err)
\t}
\tif err := w.Withdraw(200); err == nil || w.Balance != 150 {
\t\tt.Errorf("overdraft should fail without mutating balance")
\t}
\tif err := w.Withdraw(40); err != nil || w.Balance != 110 {
\t\tt.Errorf("Balance = %d, err = %v", w.Balance, err)
\t}
}`,
    solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

type Wallet struct {
\tOwner   string
\tBalance int
}

func (w *Wallet) Deposit(amount int) error {
\tif amount <= 0 {
\t\treturn errors.New("amount must be positive")
\t}
\tw.Balance += amount
\treturn nil
}

func (w *Wallet) Withdraw(amount int) error {
\tif amount <= 0 {
\t\treturn errors.New("amount must be positive")
\t}
\tif amount > w.Balance {
\t\treturn errors.New("insufficient funds")
\t}
\tw.Balance -= amount
\treturn nil
}

func main() {
\tw := Wallet{Owner: "Reza", Balance: 100}
\t_ = w.Deposit(50)
\t_ = w.Withdraw(30)
\tfmt.Println(w.Balance)
}`,
    hint: {
      fa: 'از pointer receiver (*Wallet) استفاده کنید و قبل از تغییر w.Balance شرط‌های اعتبارسنجی را بررسی کنید.',
      en: 'Validate `amount <= 0` and `amount > w.Balance` before updating `w.Balance`.',
    },
  },
  {
    id: 'proj-05',
    number: 5,
    title: {
      fa: 'پایپ‌لاین هم‌روند با Goroutines، Channels و WaitGroup',
      en: 'Concurrent Task Pipeline (Goroutines + Channels + WaitGroup)',
    },
    brief: {
      fa: 'تابعی بنویسید که با چند گوروتین ورودی‌ها را به‌صورت هم‌روند توان ۲ کند، با WaitGroup منتظر بماند، کانال را ببندد و مجموع کل را برگرداند.',
      en: 'Spawn worker goroutines to square each number into a results channel, wait with `sync.WaitGroup`, close the channel, and sum the outputs.',
    },
    requirements: [
      { fa: 'تابع ConcurrentSquaresSum(nums []int) int', en: 'Function `ConcurrentSquaresSum(nums []int) int`' },
      { fa: 'استفاده از sync.WaitGroup، کانال با بافر مناسب، close(ch) و range', en: 'Use `sync.WaitGroup`, channel, `close(ch)`, and `range`' },
    ],
    starterCode: `package main

import (
\t"fmt"
\t"sync"
)

func ConcurrentSquaresSum(nums []int) int {
\tvar wg sync.WaitGroup
\tch := make(chan int, len(nums))
\t_ = wg
\tclose(ch)
\treturn 0
}

func main() {
\tfmt.Println(ConcurrentSquaresSum([]int{1, 2, 3, 4}))
}`,
    testCode: `package main

import "testing"

func TestConcurrentSquaresSum(t *testing.T) {
\tif got := ConcurrentSquaresSum([]int{1, 2, 3, 4}); got != 30 {
\t\tt.Errorf("got %d, want 30", got)
\t}
\tif got := ConcurrentSquaresSum([]int{5, 10}); got != 125 {
\t\tt.Errorf("got %d, want 125", got)
\t}
}`,
    solutionCode: `package main

import (
\t"fmt"
\t"sync"
)

func ConcurrentSquaresSum(nums []int) int {
\tvar wg sync.WaitGroup
\tch := make(chan int, len(nums))
\tfor _, n := range nums {
\t\twg.Add(1)
\t\tval := n
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tch <- val * val
\t\t}()
\t}
\twg.Wait()
\tclose(ch)
\ttotal := 0
\tfor v := range ch {
\t\ttotal += v
\t}
\treturn total
}

func main() {
\tfmt.Println(ConcurrentSquaresSum([]int{1, 2, 3, 4}))
}`,
    hint: {
      fa: 'قبل از go مقدار n را در متغیر محلی کپی کنید، wg.Add(1) بزنید، داخل گوروتین defer wg.Done() بگذارید و پس از wg.Wait() کانال را ببندید.',
      en: 'Capture loop value per iteration, `wg.Add(1)` before `go`, `defer wg.Done()` inside, then `wg.Wait()` and `close(ch)`.',
    },
  },
  {
    id: 'proj-06',
    number: 6,
    title: {
      fa: 'دفترچه هزینه‌های آفلاین (Expense Ledger)',
      en: 'Offline Expense Ledger',
    },
    brief: {
      fa: 'یک سیستم ثبت و دسته‌بندی هزینه بسازید که خطاهای ورودی را بررسی کند، مجموع کل و مجموع هر دسته‌بندی را محاسبه نماید.',
      en: 'Build an expense ledger tracking entries with validation, total spend, and per-category summaries.',
    },
    requirements: [
      { fa: '(l *Ledger) Add(category string, amount int) error — دسته خالی یا مبلغ <= 0 خطا بدهد', en: '`(l *Ledger) Add(category string, amount int) error` validates category and amount' },
      { fa: '(l Ledger) Total() int و (l Ledger) ByCategory() map[string]int', en: '`(l Ledger) Total() int` and `(l Ledger) ByCategory() map[string]int`' },
    ],
    starterCode: `package main

import (
\t"errors"
\t"fmt"
)

type Entry struct {
\tCategory string
\tAmount   int
}

type Ledger struct {
\tEntries []Entry
}

func (l *Ledger) Add(category string, amount int) error {
\t_ = errors.New
\treturn nil
}

func (l Ledger) Total() int {
\treturn 0
}

func (l Ledger) ByCategory() map[string]int {
\treturn make(map[string]int)
}

func main() {
\tvar l Ledger
\t_ = l.Add("food", 25)
\t_ = l.Add("books", 40)
\tfmt.Println(l.Total(), l.ByCategory())
}`,
    testCode: `package main

import "testing"

func TestLedger(t *testing.T) {
\tvar l Ledger
\tif err := l.Add("", 10); err == nil {
\t\tt.Errorf("expected error for empty category")
\t}
\tif err := l.Add("food", -5); err == nil {
\t\tt.Errorf("expected error for negative amount")
\t}
\t_ = l.Add("food", 20)
\t_ = l.Add("food", 15)
\t_ = l.Add("transit", 10)
\tif l.Total() != 45 {
\t\tt.Errorf("Total = %d, want 45", l.Total())
\t}
\tbyCat := l.ByCategory()
\tif byCat["food"] != 35 || byCat["transit"] != 10 {
\t\tt.Errorf("ByCategory = %v", byCat)
\t}
}`,
    solutionCode: `package main

import (
\t"errors"
\t"fmt"
)

type Entry struct {
\tCategory string
\tAmount   int
}

type Ledger struct {
\tEntries []Entry
}

func (l *Ledger) Add(category string, amount int) error {
\tif category == "" {
\t\treturn errors.New("category required")
\t}
\tif amount <= 0 {
\t\treturn errors.New("amount must be positive")
\t}
\tl.Entries = append(l.Entries, Entry{Category: category, Amount: amount})
\treturn nil
}

func (l Ledger) Total() int {
\tsum := 0
\tfor _, e := range l.Entries {
\t\tsum += e.Amount
\t}
\treturn sum
}

func (l Ledger) ByCategory() map[string]int {
\tm := make(map[string]int)
\tfor _, e := range l.Entries {
\t\tm[e.Category] += e.Amount
\t}
\treturn m
}

func main() {
\tvar l Ledger
\t_ = l.Add("food", 25)
\t_ = l.Add("books", 40)
\tfmt.Println(l.Total(), l.ByCategory())
}`,
    hint: {
      fa: 'در Add ورودی را بررسی و به l.Entries اضافه کنید؛ در Total و ByCategory روی l.Entries حلقه بزنید.',
      en: 'Validate inputs in `Add` and append to `l.Entries`, then aggregate in `Total` and `ByCategory`.',
    },
  },
];
