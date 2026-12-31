import type { BiText } from '../types';

export interface ExamplePreset {
  id: string;
  category: BiText;
  title: BiText;
  description: BiText;
  code: string;
}

export const SPOTLIGHT_PRESETS: ExamplePreset[] = [
  {
    id: 'spot-hello',
    category: { fa: 'شروع سریع', en: 'Basics' },
    title: { fa: 'متغیرها و Printf', en: 'Variables & Printf' },
    description: {
      fa: 'تعریف کوتاه :=، مقادیر صفر و قالب‌بندی با Printf.',
      en: 'Short declarations `:=`, zero values, and `fmt.Printf` formatting verbs.',
    },
    code: `package main

import "fmt"

func main() {
\tname := "Go"
\tversion := 1.24
\tvar ready bool // zero value: false
\tready = true
\tfmt.Printf("%s %.2f (ready=%t)\\n", name, version, ready)
}`,
  },
  {
    id: 'spot-error',
    category: { fa: 'مدیریت خطا', en: 'Errors' },
    title: { fa: 'خروجی چندگانه و error', en: 'Multiple Returns & Error' },
    description: {
      fa: 'الگوی استاندارد (value, error) بدون try/catch.',
      en: 'Idiomatic `(value, err)` handling without hidden exceptions.',
    },
    code: `package main

import (
\t"errors"
\t"fmt"
)

func divide(a, b float64) (float64, error) {
\tif b == 0 {
\t\treturn 0, errors.New("cannot divide by zero")
\t}
\treturn a / b, nil
}

func main() {
\tif res, err := divide(22, 7); err != nil {
\t\tfmt.Println("error:", err)
\t} else {
\t\tfmt.Printf("pi approx = %.4f\\n", res)
\t}
}`,
  },
  {
    id: 'spot-concurrency',
    category: { fa: 'هم‌زمانی', en: 'Concurrency' },
    title: { fa: 'Goroutines + Channels + Select', en: 'Goroutines, Channels & Select' },
    description: {
      fa: 'همگام‌سازی گوروتین‌ها با کانال و WaitGroup و زمان‌بندی مجازی.',
      en: 'Concurrent workers sending results over a channel synchronized by `WaitGroup`.',
    },
    code: `package main

import (
\t"fmt"
\t"sync"
\t"time"
)

func main() {
\tvar wg sync.WaitGroup
\tjobs := make(chan string, 3)

\tfor i := 1; i <= 3; i++ {
\t\twg.Add(1)
\t\tid := i
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\ttime.Sleep(time.Duration(id*20) * time.Millisecond)
\t\t\tjobs <- fmt.Sprintf("worker-%d finished", id)
\t\t}()
\t}

\twg.Wait()
\tclose(jobs)
\tfor msg := range jobs {
\t\tfmt.Println(msg)
\t}
}`,
  },
];

export const CURATED_EXAMPLES: ExamplePreset[] = [
  ...SPOTLIGHT_PRESETS,
  {
    id: 'ex-slices-maps',
    category: { fa: 'ساختار داده', en: 'Collections' },
    title: { fa: 'اسلایس، مپ و مرتب‌سازی', en: 'Slices, Maps & Sorting' },
    description: {
      fa: 'شمارش آیتم‌ها در map و مرتب‌سازی کلیدها برای خروجی قطعی.',
      en: 'Counting items in a map and sorting keys for deterministic output.',
    },
    code: `package main

import (
\t"fmt"
\t"sort"
)

func main() {
\ttags := []string{"go", "api", "go", "cli", "api", "go"}
\tcounts := make(map[string]int)
\tfor _, t := range tags {
\t\tcounts[t]++
\t}

\tkeys := make([]string, 0, len(counts))
\tfor k := range counts {
\t\tkeys = append(keys, k)
\t}
\tsort.Strings(keys)

\tfor _, k := range keys {
\t\tfmt.Printf("%-4s -> %d\\n", k, counts[k])
\t}
}`,
  },
  {
    id: 'ex-interfaces',
    category: { fa: 'طراحی تایپ', en: 'Interfaces' },
    title: { fa: 'اینترفیس ضمنی و Stringer', en: 'Implicit Interface & Stringer' },
    description: {
      fa: 'پیاده‌سازی ضمنی interface بدون کلیدواژه implements.',
      en: 'Polymorphism via implicit interface satisfaction and `fmt.Stringer`.',
    },
    code: `package main

import "fmt"

type Shape interface {
\tArea() float64
}

type Rect struct{ W, H float64 }

func (r Rect) Area() float64 { return r.W * r.H }
func (r Rect) String() string {
\treturn fmt.Sprintf("Rect(%.0fx%.0f)", r.W, r.H)
}

func printArea(s Shape) {
\tfmt.Printf("%v area = %.1f\\n", s, s.Area())
}

func main() {
\tprintArea(Rect{W: 6, H: 4})
}`,
  },
  {
    id: 'ex-defer-recover',
    category: { fa: 'کنترل جریان', en: 'Defer & Recover' },
    title: { fa: 'مدیریت Panic با Defer و Recover', en: 'Defer LIFO & Panic Recovery' },
    description: {
      fa: 'اجرای معکوس defer و بازیابی کنترل هنگام panic.',
      en: 'LIFO deferred cleanup and recovering from an unexpected panic.',
    },
    code: `package main

import "fmt"

func safeCall() {
\tdefer func() {
\t\tif r := recover(); r != nil {
\t\t\tfmt.Println("recovered:", r)
\t\t}
\t}()
\tdefer fmt.Println("cleanup step 1")
\tdefer fmt.Println("cleanup step 2")
\tpanic("something broke")
}

func main() {
\tsafeCall()
\tfmt.Println("program continues cleanly")
}`,
  },
];
