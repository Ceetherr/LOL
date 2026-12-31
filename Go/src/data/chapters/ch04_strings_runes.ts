import type { Chapter } from '../../types';

export const CH04_STRINGS_RUNES: Chapter = {
  id: 'ch04',
  number: 4,
  title: { fa: 'آرایه‌ها و اسلایس‌ها', en: 'Arrays & Slices' },
  subtitle: {
    fa: 'آرایه‌های با طول ثابت، ساخت اسلایس و تغییر، رشد و کپی اسلایس‌ها',
    en: 'Fixed-size arrays, creating slices, and modifying or growing slices with `append` and `copy`',
  },
  lessons: [
    {
      id: 'ch04-01',
      number: 16,
      chapterId: 'ch04',
      title: { fa: 'آرایه‌ها (Arrays)', en: 'Arrays' },
      summary: {
        fa: 'ساخت لیست‌هایی با اندازهٔ ثابت، دسترسی با اندیس (شروع از `0`)، تغییر عنصر و اندازهٔ خودکار با `[...]`.',
        en: 'Store multiple values of the same type in a fixed-length array, read/update by index, and use `[...]`.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'آرایه (`array`) یه لیسته که چند تا مقدار از یه نوعِ یکسان رو کنار هم و با طول ثابت نگه می‌داره.',
          en: 'An array stores a fixed number of values of the same type in a single variable.',
        },
        {
          fa: 'مثلاً اگه بخوای امتیاز ۳ مرحلهٔ یه بازی یا اسم روزهای هفته رو نگه داری، به جای ساختن متغیرهای `score1` و `score2` و `score3` همه‌شون رو توی یه آرایه می‌ذاری.',
          en: 'Instead of creating `score1`, `score2`, and `score3`, you can group them inside one array.',
        },
        {
          fa: 'شمارهٔ خونه‌های آرایه (اندیس یا `index`) از `0` شروع می‌شه؛ یعنی خونهٔ اول `a[0]` هست. موقع تعریف هم می‌تونی طول رو خودت بنویسی (`[3]int`) یا با `[...]int` بذاری Go خودش بشماره.',
          en: 'Array positions (indices) start at `0`, so the first item is `a[0]`. You can write the length (`[3]int`) or let Go count the items using `[...]int`.',
        },
      ],
      syntaxTemplate: {
        code: `var nums = [3]int{10, 20, 30}
days := [...]string{"Sat", "Sun"}
var marks = [5]int{1: 99, 4: 55}`,
        notes: [
          {
            token: '[3]int{10, 20, 30}',
            explain: {
              fa: 'آرایه با طول دقیق `3` که سه عدد صحیح نگه می‌داره.',
              en: 'Fixed array of length `3` holding three integers.',
            },
          },
          {
            token: '[...]string{...}',
            explain: {
              fa: 'علامت `...` باعث می‌شه Go خودش طول آرایه رو از تعداد مقدارها بشماره.',
              en: '`...` tells Go to count the length automatically from the values.',
            },
          },
          {
            token: '[5]int{1: 99, 4: 55}',
            explain: {
              fa: 'فقط خونهٔ `1` و خونهٔ `4` مقدار می‌گیرن و بقیه `0` می‌مونن.',
              en: 'Sets only index `1` and index `4`; the remaining slots start at `0`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch04-01-ex1',
          title: { fa: 'ساخت آرایه و چاپش', en: 'Simplest Array Example' },
          description: {
            fa: 'تعریف آرایه با طول مشخص، `[...]` و مقداردهی بعضی خونه‌ها.',
            en: 'Declare arrays with explicit length, inferred `[...]`, and specific indices.',
          },
          code: `package main

import "fmt"

func main() {
\tvar a [3]int
\tb := [3]int{10, 20, 30}
\tc := [...]string{"go", "rust"}
\td := [5]int{1: 99, 4: 55}
\tfmt.Println(a, b, c, d)
}`,
          expectedOutput: '[0 0 0] [10 20 30] [go rust] [0 99 0 0 55]',
          outputVerified: false,
        },
        {
          id: 'ch04-01-ex2',
          title: { fa: 'خواندن، تغییر و گرفتن طول آرایه', en: 'Read, Update & Array Length' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: خونهٔ اول `prices[0]` رو بخون، خونهٔ دوم رو عوض کن و با `len` طول رو ببین.',
            en: 'One new idea: access `prices[0]`, change `prices[1]`, and read `len(prices)`.',
          },
          code: `package main

import "fmt"

func main() {
\tprices := [3]int{10, 20, 30}
\tfmt.Println("first:", prices[0])
\tprices[1] = 25
\tfmt.Println("updated:", prices, "len:", len(prices))
}`,
          expectedOutput: 'first: 10\nupdated: [10 25 30] len: 3',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'خلاصهٔ کار با آرایه', en: 'Array Quick Reference' },
        headers: [
          { fa: 'دستور', en: 'Syntax' },
          { fa: 'کارش چیه؟', en: 'Meaning' },
        ],
        rows: [
          [
            { fa: '`[3]int{1, 2, 3}`', en: '`[3]int{1, 2, 3}`' },
            { fa: 'آرایهٔ ۳تایی پر از مقدار', en: '3-element array with values' },
          ],
          [
            { fa: '`[...]int{1, 2}`', en: '`[...]int{1, 2}`' },
            { fa: 'شمارش خودکار طول آرایه', en: 'Compiler counts the length (`2`)' },
          ],
          [
            { fa: '`arr[0] = 5`', en: '`arr[0] = 5`' },
            { fa: 'تغییر خونهٔ اول آرایه', en: 'Update first element' },
          ],
          [
            { fa: '`len(arr)`', en: '`len(arr)`' },
            { fa: 'تعداد خونه‌های آرایه', en: 'Number of elements' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'اندیس از `0` شروع می‌شه، نه `1`', en: 'Indices Start at 0, Not 1' },
          detail: {
            fa: 'توی آرایهٔ ۳تایی، اندیس‌ها فقط `0`، `1` و `2` هستن. اگه سراغ `arr[3]` بری برنامه از بازه بیرون می‌زنه و ارور می‌ده.',
            en: 'A 3-item array only has indices `0`, `1`, and `2`. Accessing `arr[3]` goes out of bounds.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tprices[1] = 25',
          explain: {
            fa: 'خونهٔ دوم (اندیس `1`) از `20` به `25` تغییر می‌کنه.',
            en: 'Updates the second element (index `1`) from `20` to `25`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-04-01-1',
          prompt: {
            fa: 'اندیس اولین عنصر یه آرایه توی Go چنده؟',
            en: 'What is the index of the first element in a Go array?',
          },
          options: [
            { fa: '`0`', en: '`0`' },
            { fa: '`1`', en: '`1`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'توی Go شمارش خونه‌های آرایه از `0` شروع می‌شه.',
            en: 'Array indexing starts at `0`.',
          },
        },
        {
          id: 'q-04-01-2',
          prompt: {
            fa: 'طول آرایهٔ `a := [...]int{4, 5, 6, 7}` چنده؟',
            en: 'What is the length of `a := [...]int{4, 5, 6, 7}`?',
          },
          options: [
            { fa: '`4`', en: '`4`' },
            { fa: '`3`', en: '`3`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'علامت `...` تعداد مقدارها یعنی `4` رو به عنوان طول در نظر می‌گیره.',
            en: '`...` sets the length to the number of elements (`4`).',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا برای چاپ آخرین عنصرِ آرایه اشتباهی سراغ `nums[3]` رفته که بیرون از آرایه‌ست! اندیس رو درست کن.',
          en: '`nums[3]` is out of bounds for a 3-element array. Fix the index to print the last item.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tnums := [3]int{10, 20, 30}
\tfmt.Println(nums[3])
}`,
        hint: {
          fa: 'آخرین عنصرِ آرایهٔ ۳تایی روی اندیس `2` هست.',
          en: 'The last item of a 3-element array lives at index `2`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tnums := [3]int{10, 20, 30}
\tfmt.Println(nums[2])
}`,
      },
      task: {
        prompt: {
          fa: 'یه آرایهٔ ۳تایی به اسم `colors` با مقدارهای `"red"`, `"green"`, `"blue"` بساز، خونهٔ اولش رو بکن `"cyan"` و کل آرایه رو چاپ کن.',
          en: 'Create `colors := [3]string{"red", "green", "blue"}`, change index `0` to `"cyan"`, and print `colors`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\tcolors := [3]string{"red", "green", "blue"}
\t// خونهٔ اول رو تغییر بده و چاپ کن
}`,
        testCode: '',
        expectedStdout: '[cyan green blue]',
        solutionCode: `package main

import "fmt"

func main() {
\tcolors := [3]string{"red", "green", "blue"}
\tcolors[0] = "cyan"
\tfmt.Println(colors)
}`,
        hint: {
          fa: 'بنویس `colors[0] = "cyan"` و بعد `fmt.Println(colors)`.',
          en: 'Write `colors[0] = "cyan"` followed by `fmt.Println(colors)`.',
        },
      },
    },
    {
      id: 'ch04-02',
      number: 17,
      chapterId: 'ch04',
      title: { fa: 'ساخت اسلایس‌ها (Create Slices)', en: 'Create Slices' },
      summary: {
        fa: 'آشنایی با اسلایس (`[]T`)، سه روش ساختش (لیترال، برش از آرایه، `make`) و تفاوت `len` و `cap`.',
        en: 'Create flexible slices using literals, array slicing (`a[low:high]`), and `make`, plus `len` and `cap`.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'اسلایس (`slice`) مثل یه آرایهٔ انعطاف‌پذیره که طولش ثابته نیست و می‌تونه بعداً بزرگ‌تر یا کوچیک‌تر بشه.',
          en: 'A slice is a flexible sequence like an array, except its length can grow and shrink.',
        },
        {
          fa: 'توی بیشتر برنامه‌های واقعی (مثل لیست پیام‌ها یا سبد خرید) از اول نمی‌دونی چند تا آیتم قراره بیاد؛ برای همین توی Go معمولاً به جای آرایه از اسلایس استفاده می‌کنی.',
          en: 'In real apps, you rarely know the exact item count ahead of time, so Go programmers use slices far more often than arrays.',
        },
        {
          fa: 'اسلایس سه راه ساختن داره: مستقیم با `[]int{1, 2, 3}` (بدون عدد داخل کروشه)، برش زدن از یه آرایه با `arr[1:3]`، یا پیش‌ساخت با `make([]int, len, cap)`. هر اسلایس دو عدد مهم داره: `len` (تعداد عناصر فعلی) و `cap` (ظرفیت کل پشت‌صحنه).',
          en: 'You can create a slice three ways: a literal `[]int{1, 2, 3}` (empty brackets), slicing an array `arr[low:high]`, or `make([]int, len, cap)`. Every slice has `len` (current count) and `cap` (capacity).',
        },
      ],
      syntaxTemplate: {
        code: `s1 := []int{10, 20, 30}
s2 := arr[1:3]
s3 := make([]int, 2, 5)`,
        notes: [
          {
            token: '[]int{10, 20, 30}',
            explain: {
              fa: 'وقتی داخل `[]` خالیه، اسلایس ساخته می‌شه (نه آرایه).',
              en: 'Empty brackets `[]` create a slice instead of a fixed array.',
            },
          },
          {
            token: 'arr[1:3]',
            explain: {
              fa: 'از اندیس `1` تا قبل از `3` (یعنی فقط اندیس `1` و `2`) رو برش می‌زنه.',
              en: 'Slices elements starting at `1` up to (not including) index `3`.',
            },
          },
          {
            token: 'make([]int, 2, 5)',
            explain: {
              fa: 'یه اسلایس با `2` تا صفر اولیه و ظرفیت (`cap`) برابر `5` می‌سازه.',
              en: 'Creates a slice with length `2` (`[0 0]`) and capacity `5`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch04-02-ex1',
          title: { fa: 'ساخت اسلایس و دیدن `len` و `cap`', en: 'Slice Literal, len & cap' },
          description: {
            fa: 'ساده‌ترین راه ساخت یه اسلایس و بررسی طول و ظرفیتش.',
            en: 'Create a slice literal and inspect its `len` and `cap`.',
          },
          code: `package main

import "fmt"

func main() {
\ts := []string{"Go", "is", "fast"}
\tfmt.Println(s, "len:", len(s), "cap:", cap(s))
}`,
          expectedOutput: '[Go is fast] len: 3 cap: 3',
          outputVerified: false,
        },
        {
          id: 'ch04-02-ex2',
          title: { fa: 'ساخت اسلایس با برش آرایه و `make`', en: 'Slicing an Array & Using make' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: برش بخشی از آرایه با `arr[1:4]` و ساخت با `make`.',
            en: 'One new idea: slice a portion of an array and allocate with `make`.',
          },
          code: `package main

import "fmt"

func main() {
\tarr := [5]int{10, 20, 30, 40, 50}
\tpart := arr[1:4]
\tpre := make([]int, 2, 5)
\tfmt.Println(part, len(part), cap(part))
\tfmt.Println(pre, len(pre), cap(pre))
}`,
          expectedOutput: '[20 30 40] 3 4\n[0 0] 2 5',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'سه روش ساخت اسلایس', en: 'Ways to Create a Slice' },
        headers: [
          { fa: 'روش', en: 'Method' },
          { fa: 'مثال', en: 'Example' },
        ],
        rows: [
          [
            { fa: 'لیترال اسلایس', en: 'Slice literal' },
            { fa: '`nums := []int{1, 2, 3}`', en: '`nums := []int{1, 2, 3}`' },
          ],
          [
            { fa: 'برش از آرایه یا اسلایس', en: 'Slicing' },
            { fa: '`sub := arr[1:3]`', en: '`sub := arr[1:3]`' },
          ],
          [
            { fa: 'ساخت با `make`', en: 'Using `make`' },
            { fa: '`s := make([]int, 3, 6)`', en: '`s := make([]int, 3, 6)`' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'اندیسِ پایانی توی `arr[low:high]` حساب نمی‌شه', en: 'The high Index Is Excluded' },
          detail: {
            fa: 'عبارت `arr[1:4]` یعنی از خونهٔ `1` بردار تا **قبل از** خونهٔ `4` (پس فقط اندیس‌های `1`، `2` و `3` رو می‌گیره).',
            en: '`arr[1:4]` includes indices `1, 2, 3` and stops right before index `4`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tpart := arr[1:4]',
          explain: {
            fa: 'اندیس‌های `1` تا `3` یعنی `[20 30 40]` رو می‌گیره؛ چون از اندیس `1` آرایهٔ ۵تایی شروع شده، ظرفیتش `4` می‌شه.',
            en: 'Takes indices `1..3` (`[20 30 40]`); capacity from index `1` to the end of the array is `4`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-04-02-1',
          prompt: {
            fa: 'اگه `a := [4]int{10, 20, 30, 40}` باشه، مقدار `a[1:3]` چیه؟',
            en: 'Given `a := [4]int{10, 20, 30, 40}`, what is `a[1:3]`?',
          },
          options: [
            { fa: '`[20 30]`', en: '`[20 30]`' },
            { fa: '`[20 30 40]`', en: '`[20 30 40]`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'برش `a[1:3]` از اندیس `1` شروع می‌شه و قبل از `3` تموم می‌شه.',
            en: '`a[1:3]` includes indices `1` and `2` only.',
          },
        },
        {
          id: 'q-04-02-2',
          prompt: {
            fa: 'طول و ظرفیت `make([]int, 3, 8)` به ترتیب چه عددهایی هستن؟',
            en: 'What are `len` and `cap` of `make([]int, 3, 8)`?',
          },
          options: [
            { fa: 'طول `3`، ظرفیت `8`', en: '`len = 3`, `cap = 8`' },
            { fa: 'طول `8`، ظرفیت `3`', en: '`len = 8`, `cap = 3`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'عدد اول توی `make` همیشه `len` و عدد دوم `cap` هست.',
            en: 'The first number is `len` and the second is `cap`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا اسلایس از ظرفیت `len` کوچیک‌تر بریده شده و موقع اجرا خطای بیرون بودن از بازه می‌ده. اندیسِ برش `arr[1:8]` رو اصلاح کن تا سه عنصر وسط `[20 30 40]` رو برداره.',
          en: '`arr[1:8]` goes past the end of `arr`. Fix the high index so it slices `[20 30 40]`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tarr := [5]int{10, 20, 30, 40, 50}
\tfmt.Println(arr[1:8])
}`,
        hint: {
          fa: 'به جای `8` بنویس `4` تا از اندیس `1` تا `3` رو برداره.',
          en: 'Change `8` to `4` so it covers indices `1..3`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tarr := [5]int{10, 20, 30, 40, 50}
\tfmt.Println(arr[1:4])
}`,
      },
      task: {
        prompt: {
          fa: 'با `make` یه اسلایس `[]int` با طول `3` و ظرفیت `6` به اسم `buf` بساز و روی یه خط `len(buf)` و `cap(buf)` رو چاپ کن.',
          en: 'Create `buf := make([]int, 3, 6)` and print `len(buf)` and `cap(buf)` on one line.',
        },
        starterCode: `package main

import "fmt"

func main() {
\t// buf رو بساز و طول و ظرفیتش رو چاپ کن
}`,
        testCode: '',
        expectedStdout: '3 6',
        solutionCode: `package main

import "fmt"

func main() {
\tbuf := make([]int, 3, 6)
\tfmt.Println(len(buf), cap(buf))
}`,
        hint: {
          fa: 'بنویس `buf := make([]int, 3, 6)` و بعد `fmt.Println(len(buf), cap(buf))`.',
          en: 'Use `make([]int, 3, 6)` and `fmt.Println(len(buf), cap(buf))`.',
        },
      },
    },
    {
      id: 'ch04-03',
      number: 18,
      chapterId: 'ch04',
      title: { fa: 'تغییر اسلایس‌ها (Modify Slices)', en: 'Modify Slices' },
      summary: {
        fa: 'تغییر مقدار خونه‌ها، اضافه کردن با `append`، چسباندن دو اسلایس با `...` و کپی ایمن با `copy`.',
        en: 'Update slice items, grow slices with `append`, merge with `...`, and clone safely using `copy`.',
      },
      minutes: 5,
      paragraphs: [
        {
          fa: 'توی اسلایس هم می‌تونی مثل آرایه خونهٔ دلخواه رو عوض کنی و هم با `append` آیتم جدید به تهش اضافه کنی.',
          en: 'You can change any element in a slice by index, or grow the slice by adding items to the end with `append`.',
        },
        {
          fa: 'مثلاً وقتی توی سبد خرید یه کالا اضافه می‌شه، کافیه `cart = append(cart, "Book")` بنویسی؛ یا اگه بخوای فقط یه تیکه از وسط یه لیست بزرگ رو نگه داری و بقیه‌ش رو بریزی دور، کپی بگیری تا حافظه آزاد بشه.',
          en: 'When a user adds an item to a cart, `cart = append(cart, item)` grows the slice automatically.',
        },
        {
          fa: 'برای اضافه کردن یه اسلایس دیگه به ته اسلایس اول، آخر اسلایس دوم `...` می‌ذاری (`append(a, b...)`). و هر وقت خواستی یه اسلایس مستقل بسازی که تغییرش روی بقیه اثر نذاره، از `copy(dst, src)` استفاده می‌کنی.',
          en: 'To append one slice onto another, add `...` after the second slice (`append(a, b...)`). To make an independent copy that won’t affect the original, use `copy(dst, src)`.',
        },
      ],
      syntaxTemplate: {
        code: `nums = append(nums, 40)
nums = append(nums, more...)
copy(dst, src)`,
        notes: [
          {
            token: 'nums = append(nums, 40)',
            explain: {
              fa: '`40` رو به ته `nums` اضافه می‌کنه و اسلایس جدید رو دوباره توی `nums` می‌ریزه.',
              en: 'Appends `40` to the end and stores the updated slice back into `nums`.',
            },
          },
          {
            token: 'append(nums, more...)',
            explain: {
              fa: 'علامت `...` آیتم‌های اسلایس `more` رو یکی‌یکی باز می‌کنه تا به `nums` بچسبن.',
              en: '`...` unpacks every element from `more` so they all get appended.',
            },
          },
          {
            token: 'copy(dst, src)',
            explain: {
              fa: 'عنصرهای `src` رو توی `dst` کپی می‌کنه (تغییر `dst` دیگه `src` رو خراب نمی‌کنه).',
              en: 'Copies elements from `src` into `dst` as independent data.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch04-03-ex1',
          title: { fa: 'ویرایش عنصر و اضافه کردن با `append`', en: 'Edit Element & Append Items' },
          description: {
            fa: 'تغییر یه خونه با اندیس و اضافه کردن دو عدد جدید به ته اسلایس.',
            en: 'Modify an item by index and append new items.',
          },
          code: `package main

import "fmt"

func main() {
\tprices := []int{10, 20, 30}
\tprices[1] = 25
\tprices = append(prices, 40, 50)
\tfmt.Println(prices)
}`,
          expectedOutput: '[10 25 30 40 50]',
          outputVerified: false,
        },
        {
          id: 'ch04-03-ex2',
          title: { fa: 'چسباندن دو اسلایس با `...`', en: 'Appending Another Slice' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: اضافه کردن همهٔ آیتم‌های `extra` به `base` با `...`.',
            en: 'One new idea: combine two slices using `extra...`.',
          },
          code: `package main

import "fmt"

func main() {
\tbase := []int{1, 2}
\textra := []int{3, 4}
\tbase = append(base, extra...)
\tfmt.Println(base)
}`,
          expectedOutput: '[1 2 3 4]',
          outputVerified: false,
        },
        {
          id: 'ch04-03-ex3',
          title: { fa: 'کپی مستقل با `copy`', en: 'Independent Copy with copy' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: با `copy` می‌تونی کپی رو عوض کنی بدون اینکه اسلایس اصلی دست بخوره.',
            en: 'One new idea: `copy` lets you edit the copy without changing the original.',
          },
          code: `package main

import "fmt"

func main() {
\tsrc := []int{5, 6, 7}
\tdst := make([]int, len(src))
\tcopy(dst, src)
\tdst[0] = 99
\tfmt.Println("src:", src, "dst:", dst)
}`,
          expectedOutput: 'src: [5 6 7] dst: [99 6 7]',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'دستورهای تغییر اسلایس', en: 'Modifying Slices' },
        headers: [
          { fa: 'دستور', en: 'Operation' },
          { fa: 'نتیجه', en: 'Effect' },
        ],
        rows: [
          [
            { fa: '`s[i] = val`', en: '`s[i] = val`' },
            { fa: 'تغییر مقدار خونهٔ `i`', en: 'Updates element at index `i`' },
          ],
          [
            { fa: '`s = append(s, x)`', en: '`s = append(s, x)`' },
            { fa: 'اضافه کردن `x` به ته اسلایس', en: 'Adds `x` to the end' },
          ],
          [
            { fa: '`s = append(s, s2...)`', en: '`s = append(s, s2...)`' },
            { fa: 'چسباندن همهٔ آیتم‌های `s2`', en: 'Appends all items from `s2`' },
          ],
          [
            { fa: '`copy(dst, src)`', en: '`copy(dst, src)`' },
            { fa: 'کپی عناصر بدون اشتراک حافظه', en: 'Copies elements independently' },
          ],
        ],
      },
      gotchas: [
        {
          title: { fa: 'فراموش کردن `...` موقع چسباندن دو اسلایس', en: 'Forgetting ... When Appending a Slice' },
          detail: {
            fa: 'اگه بنویسی `append(nums, more)` بدون `...`، Go ارور می‌ده چون منتظر یه عددِ تکی (`int`) بود نه یه اسلایس (`[]int`)!',
            en: '`append(nums, more)` fails unless you unpack `more` with `more...`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 8,
          code: '\tbase = append(base, extra...)',
          explain: {
            fa: 'سه نقطه `...` کل محتوای `extra` رو به `base` اضافه می‌کنه.',
            en: 'Unpacks `extra` and appends every item to `base`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-04-03-1',
          prompt: {
            fa: 'وقتی `extra := []int{3, 4}` رو می‌خوای به `base := []int{1, 2}` بچسبونی، کدوم درسته؟',
            en: 'How do you append `extra := []int{3, 4}` onto `base := []int{1, 2}`?',
          },
          options: [
            { fa: '`base = append(base, extra...)`', en: '`base = append(base, extra...)`' },
            { fa: '`base = append(base, extra)`', en: '`base = append(base, extra)`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'برای باز کردن اسلایس داخل `append` حتماً `...` لازمه.',
            en: 'The trailing `...` unpacks `extra` into arguments for `append`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'این‌جا موقع اضافه کردن اسلایس `more`، علامت `...` فراموش شده و خطای نوع می‌ده. اضافه‌ش کن.',
          en: 'The `...` is missing when appending `more` to `nums`. Add it so the code compiles.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tnums := []int{1, 2}
\tmore := []int{3, 4}
\tnums = append(nums, more)
\tfmt.Println(nums)
}`,
        hint: {
          fa: 'توی `append(nums, more)` بعد از `more` سه نقطه `...` بذار.',
          en: 'Write `append(nums, more...)`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tnums := []int{1, 2}
\tmore := []int{3, 4}
\tnums = append(nums, more...)
\tfmt.Println(nums)
}`,
      },
      task: {
        prompt: {
          fa: 'توی اسلایس `a := []int{1, 2}` عدد `3` رو اضافه کن، بعد اسلایس `b := []int{4, 5}` رو با `...` بهش بچسبون و چاپش کن.',
          en: 'Append `3` to `a := []int{1, 2}`, then append `b := []int{4, 5}` using `...`, and print `a`.',
        },
        starterCode: `package main

import "fmt"

func main() {
\ta := []int{1, 2}
\tb := []int{4, 5}
\t// این‌جا به a اضافه کن و چاپش کن
}`,
        testCode: '',
        expectedStdout: '[1 2 3 4 5]',
        solutionCode: `package main

import "fmt"

func main() {
\ta := []int{1, 2}
\tb := []int{4, 5}
\ta = append(a, 3)
\ta = append(a, b...)
\tfmt.Println(a)
}`,
        hint: {
          fa: 'بنویس `a = append(a, 3)` و بعد `a = append(a, b...)` و در آخر `fmt.Println(a)`.',
          en: 'Call `a = append(a, 3)` and `a = append(a, b...)`, then print `a`.',
        },
      },
    },
  ],
};
