import type { BiText } from '../types';

export interface MentalModelCard {
  id: string;
  number: string;
  title: BiText;
  summary: BiText;
  code: string;
  takeaway: BiText;
}

export const MENTAL_MODEL_INTRO: BiText = {
  fa: 'این محیط یک مفسر آموزشی سریع Go درون مرورگر است (نه کامپایلر بومی gc)، بنابراین با تاخیر صفر و کاملاً آفلاین کدها را اجرا، تحلیل و گام‌به‌گام ردیابی می‌کند.',
  en: 'This playground runs a self-contained educational Go runtime in your browser (not the native `gc` compiler), giving you 0 ms offline execution, diagnostics, concurrency simulation, and step-through tracing.',
};

export const MENTAL_MODELS: MentalModelCard[] = [
  {
    id: 'mm-compiled',
    number: '01',
    title: {
      fa: 'باینری کامپایل‌شده در برابر مفسر',
      en: 'Compiled Binary vs Interpreter',
    },
    summary: {
      fa: 'Go کد شما را مستقیماً به فایل اجرایی ماشین کامپایل می‌کند؛ بدون VM، بدون node_modules و با زمان راه‌اندازی آنی.',
      en: 'Go compiles source directly to a single native binary—no runtime VM to install, fast startup, and strict compile-time checks.',
    },
    code: `package main

import "fmt"

func main() {
\tfmt.Println("one binary, zero deps")
}`,
    takeaway: {
      fa: 'اگر متغیر یا import اضافی بنویسید، Go حتی اجازه کامپایل نمی‌دهد تا کد همیشه تمیز بماند.',
      en: 'Unused variables and imports are compile errors, keeping production code clean by default.',
    },
  },
  {
    id: 'mm-zero',
    number: '02',
    title: {
      fa: 'مقادیر صفر (Zero Values) — بدون undefined',
      en: 'Zero Values — No undefined',
    },
    summary: {
      fa: 'هر متغیری که بدون مقدار اولیه تعریف شود، مقدار صفر قطعی می‌گیرد: 0 برای عدد، false برای بولین، "" برای رشته و nil برای اسلایس/مپ/پوینتر.',
      en: 'Uninitialized variables never hold garbage or `undefined`. Numbers start at `0`, booleans `false`, strings `""`, pointers/slices/maps `nil`.',
    },
    code: `var count int
var active bool
var title string
fmt.Println(count, active, title == "") // 0 false true`,
    takeaway: {
      fa: 'نیازی به حدس زدن نیست؛ وضعیت اولیه همه داده‌ها از پیش مشخص است.',
      en: 'You always know the exact initial state of every variable and struct field.',
    },
  },
  {
    id: 'mm-errors',
    number: '03',
    title: {
      fa: 'خروجی چندگانه و error به جای Exception',
      en: 'Multiple Returns & error vs Exceptions',
    },
    summary: {
      fa: 'در Go ساختار try/catch نداریم. توابع نتیجه و خطا را با هم برمی‌گردانند تا مسیر خطا کاملاً آشکار و قابل پیش‌بینی باشد.',
      en: 'Go avoids hidden control flow from exceptions. Functions return `(value, err)` so failure handling happens right at the call site.',
    },
    code: `n, err := strconv.Atoi("42")
if err != nil {
\tfmt.Println("invalid:", err)
\treturn
}
fmt.Println("parsed:", n)`,
    takeaway: {
      fa: 'بررسی if err != nil ستون فقرات کدنویسی ایمن و خوانای Go است.',
      en: 'Checking `if err != nil` keeps normal flow flat and error handling explicit.',
    },
  },
  {
    id: 'mm-decl',
    number: '04',
    title: {
      fa: ':= در برابر var',
      en: ':= Short Declaration vs var',
    },
    summary: {
      fa: 'داخل توابع از := برای تعریف و مقداردهی سریع با استنتاج تایپ استفاده می‌کنیم؛ بیرون از تابع یا برای مقدار صفر صریح از var.',
      en: 'Use `:=` inside functions for concise declaration + initialization; use `var` at package scope or when you want an explicit zero value.',
    },
    code: `var globalLimit = 100 // package or local

func demo() {
\tname := "Go"       // inferred string
\tvar retries int    // explicit zero (0)
\tfmt.Println(name, retries)
}`,
    takeaway: {
      fa: ':= حداقل یک متغیر جدید در سمت چپ می‌خواهد؛ برای تغییر مقدار قبلی از = استفاده کنید.',
      en: '`:=` requires at least one new variable on the left; use `=` to reassign.',
    },
  },
  {
    id: 'mm-slices',
    number: '05',
    title: {
      fa: 'Slice در برابر Array',
      en: 'Slices vs Fixed Arrays',
    },
    summary: {
      fa: 'آرایه [3]int اندازه ثابت دارد و هنگام پاس دادن کپی می‌شود؛ اسلایس []int پنجره‌ای پویا روی آرایه است و با append رشد می‌کند.',
      en: 'Arrays `[3]int` have fixed compile-time length and copy by value. Slices `[]int` are lightweight views (`len`, `cap`) that grow via `append`.',
    },
    code: `arr := [3]int{1, 2, 3}
sl := []int{1, 2}
sl = append(sl, 3, 4)
fmt.Println(len(arr), len(sl), cap(sl))`,
    takeaway: {
      fa: 'در ۹۵٪ مواقع در Go به جای آرایه از slice استفاده می‌کنید.',
      en: 'Reach for slices `[]T` by default; use arrays `[N]T` only for fixed-size layouts.',
    },
  },
  {
    id: 'mm-pointers',
    number: '06',
    title: {
      fa: 'پوینتر بدون ریاضیات خطرناک',
      en: 'Pointers Without Pointer Math',
    },
    summary: {
      fa: 'Go اشاره‌گر (& برای آدرس، * برای مقدار) دارد تا داده‌های بزرگ کپی نشوند و متدها بتوانند مقدار اصلی را تغییر دهند—اما بدون محاسبات حافظه C.',
      en: 'Take an address with `&x` and dereference with `*p` to share or mutate values in place—with zero pointer arithmetic.',
    },
    code: `score := 10
p := &score
*p += 5
fmt.Println(score) // 15`,
    takeaway: {
      fa: 'پوینترها یعنی اشتراک‌گذاری عمدی یک داده، نه بازی خطرناک با آدرس‌های حافظه.',
      en: 'Pointers give you explicit mutability without C-style buffer overruns.',
    },
  },
  {
    id: 'mm-structs',
    number: '07',
    title: {
      fa: 'Struct و Interface ضمنی (بدون کلاس)',
      en: 'Structs & Implicit Interfaces',
    },
    summary: {
      fa: 'Go کلاس و وراثت ندارد. داده‌ها در struct، رفتارها در متدها، و قراردادها در interface تعریف می‌شوند—بدون کلیدواژه implements.',
      en: 'No classes or inheritance hierarchies: attach methods to structs, embed structs for composition, and satisfy interfaces automatically.',
    },
    code: `type Greeter interface { Greet() string }
type Bot struct{ Name string }
func (b Bot) Greet() string { return "Hi " + b.Name }`,
    takeaway: {
      fa: 'اگر تایپ متدهای قرارداد را داشته باشد، خودکار آن interface را پیاده کرده است.',
      en: 'If a type implements the required methods, it satisfies the interface automatically.',
    },
  },
  {
    id: 'mm-concurrency',
    number: '08',
    title: {
      fa: 'Goroutines و Channels در قلب زبان',
      en: 'Goroutines & Channels Built In',
    },
    summary: {
      fa: 'با یک کلمه go تابع به‌صورت هم‌روند اجرا می‌شود و با channel داده‌ها امن بین گوروتین‌ها جابه‌جا می‌شوند.',
      en: 'Launch concurrent work with `go fn()` and pass values safely across goroutines using typed channels `make(chan T)`.',
    },
    code: `ch := make(chan string)
go func() { ch <- "done" }()
fmt.Println(<-ch)`,
    takeaway: {
      fa: 'هم‌زمانی در Go ویژگی کتابخانه‌ای نیست؛ بخشی از گرامر و زمان‌بند زبان است.',
      en: 'Concurrency is first-class syntax, backed by lightweight runtime scheduling.',
    },
  },
  {
    id: 'mm-print-return',
    number: '09',
    title: {
      fa: 'تفاوت fmt.Println و return',
      en: 'fmt.Println vs return',
    },
    summary: {
      fa: 'fmt.Println فقط متن را روی خروجی چاپ می‌کند، اما return مقدار واقعی را به فراخواننده و تست‌های خودکار برمی‌گرداند.',
      en: '`fmt.Println` writes text to stdout for humans; `return` hands an actual typed value back to callers and unit tests.',
    },
    code: `func double(n int) int {
\treturn n * 2 // testable value!
}`,
    takeaway: {
      fa: 'برای تست‌پذیری در تمرین‌ها، منطق را با return بنویسید و چاپ را در main انجام دهید.',
      en: 'Keep business functions pure with `return`, and print results from `main()`.',
    },
  },
];
