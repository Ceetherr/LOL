import type { GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'goroutine',
    term: 'goroutine',
    aliases: ['goroutines', 'گوروتین', 'گوروتین‌ها'],
    short: {
      fa: 'رشته اجرای سبکِ مدیریت‌شده توسط Go Runtime (هزاران گوروتین با چند کیلوبایت حافظه)',
      en: 'A lightweight execution thread managed by the Go runtime, starting at ~2 KB of stack.',
    },
    detail: {
      fa: 'برخلاف Thread سیستم‌عامل که مگابایت‌ها حافظه می‌گیرد، گوروتین با کلیدواژه go ساخته می‌شود و زمان‌بند Go آن‌ها را بین هسته‌های CPU پخش می‌کند.',
      en: 'Unlike OS threads, goroutines are multiplexed onto a small pool of OS threads by Go’s scheduler. Spawn one by prefixing any function call with `go`.',
    },
    example: `go fetchData("users")`,
  },
  {
    id: 'channel',
    term: 'channel',
    aliases: ['chan', 'channels', 'کانال', 'کانال‌ها'],
    short: {
      fa: 'لوله همگام‌سازی و انتقال داده بین گوروتین‌ها با عملگر <-',
      en: 'A typed conduit for safely sending and receiving values between goroutines with `<-`.',
    },
    detail: {
      fa: 'شعار Go این است: «به جای اشتراک حافظه برای ارتباط، ارتباط برقرار کنید تا حافظه به اشتراک گذاشته شود.» کانال unbuffered ارسال‌کننده و گیرنده را هم‌زمان قفل و همگام می‌کند.',
      en: 'Unbuffered channels block until both sender and receiver are ready, synchronizing two goroutines without manual locks. Buffered channels hold up to `cap` items before blocking.',
    },
    example: `ch := make(chan int, 2)\nch <- 42\nv := <-ch`,
  },
  {
    id: 'slice',
    term: 'slice',
    aliases: ['slices', 'اسلایس'],
    short: {
      fa: 'نمای پویا و قابل رشد روی یک آرایه پشتیبان (شامل اشاره‌گر، طول len و ظرفیت cap)',
      en: 'A dynamic, resizable view over an underlying array storing a pointer, `len`, and `cap`.',
    },
    detail: {
      fa: 'برخلاف آرایه با طول ثابت [3]int، اسلایس []int می‌تواند با append رشد کند. دو اسلایسِ بریده شده از یک آرایه، حافظه پشتیبان مشترک دارند.',
      en: 'Slices are small 3-word descriptors pointing to a backing array. Passing a slice to a function is cheap and shares the underlying elements unless `append` reallocates.',
    },
    example: `nums := []int{10, 20}\nnums = append(nums, 30)`,
  },
  {
    id: 'array',
    term: 'array',
    aliases: ['arrays', 'آرایه'],
    short: {
      fa: 'ساختار داده با طول ثابت در زمان کامپایل که هنگام انتساب کپی کامل می‌شود',
      en: 'A fixed-length sequence `[N]T` whose size is part of its type and copies by value.',
    },
    detail: {
      fa: 'در Go، [3]int و [4]int دو نوع کاملاً متفاوت هستند. به دلیل طول ثابت، در کدهای روزمره معمولاً به جای آرایه از slice استفاده می‌شود.',
      en: 'Assigning `[3]int` to another variable copies all elements. Most Go APIs prefer slices `[]T` unless exact fixed size matters.',
    },
    example: `var grid [3]int = [3]int{1, 2, 3}`,
  },
  {
    id: 'pointer',
    term: 'pointer',
    aliases: ['pointers', 'اشاره‌گر', 'پوینتر'],
    short: {
      fa: 'متغیری که نشانی حافظه یک متغیر دیگر را نگه می‌دارد (با & آدرس بگیر و با * مقدار را بخوان)',
      en: 'A variable holding the memory address of another value (`&x` takes address, `*p` dereferences).',
    },
    detail: {
      fa: 'پوینترهای Go کاملاً ایمن هستند و ریاضیات اشاره‌گر (مثل p++ در C) ندارند. مقدار صفر پوینتر nil است و در متدهای *T برای تغییر دادن struct واقعی استفاده می‌شود.',
      en: 'Go pointers support `&` and `*` without unsafe pointer arithmetic. Their zero value is `nil`, and pointer receivers `*T` let methods mutate the caller’s struct.',
    },
    example: `x := 10\np := &x\n*p = 20`,
  },
  {
    id: 'zero value',
    term: 'zero value',
    aliases: ['مقدار صفر', 'zero values'],
    short: {
      fa: 'مقدار پیش‌فرض قطعی برای هر متغیر مقداردهی‌نشده: 0، false، "" یا nil',
      en: 'The deterministic default assigned to any uninitialized variable: `0`, `false`, `""`, or `nil`.',
    },
    detail: {
      fa: 'در Go هیچ متغیری undefined یا زباله‌حافظه نیست. حتی یک struct تازه بدون مقداردهی، فیلدهایش را با مقدار صفر خودش آماده می‌کند.',
      en: 'Go eliminates uninitialized garbage memory and `undefined`. Designing structs so their zero value is immediately useful is a core Go idiom.',
    },
    example: `var count int    // 0\nvar ok bool      // false\nvar name string  // ""`,
  },
  {
    id: 'interface',
    term: 'interface',
    aliases: ['interfaces', 'اینترفیس', 'رابط'],
    short: {
      fa: 'قرارداد مجموعه‌ای از متدها که هر تایپی به‌صورت ضمنی (بدون implements) آن را برآورده می‌کند',
      en: 'A behavior contract of method signatures satisfied implicitly—no `implements` keyword needed.',
    },
    detail: {
      fa: 'اگر تایپی همه متدهای یک interface را داشته باشد، خودبه‌خود آن را پیاده‌سازی کرده است. نوع any مخفف interface{} است و هر مقداری را می‌پذیرد.',
      en: 'Go uses structural (duck) typing checked at compile time. Keeping interfaces small (1–2 methods like `io.Reader` or `fmt.Stringer`) keeps code decoupled.',
    },
    example: `type Speaker interface {\n\tSpeak() string\n}`,
  },
  {
    id: 'defer',
    term: 'defer',
    aliases: ['دیفر'],
    short: {
      fa: 'اجرای تابع را تا لحظه خروج از تابع فعلی به تعویق می‌اندازد (به ترتیب LIFO)',
      en: 'Schedules a function call to run when the surrounding function returns, in LIFO order.',
    },
    detail: {
      fa: 'آرگومان‌های defer همان لحظه تعریف ارزیابی می‌شوند، اما خود فراخوانی دقیقاً قبل از return یا هنگام panic اجرا می‌شود. عالی برای بستن فایل و Unlock کردن Mutex.',
      en: 'Deferred arguments are evaluated immediately, while execution waits until function exit. Multiple defers stack Last-In, First-Out.',
    },
    example: `defer fmt.Println("cleanup")`,
  },
  {
    id: 'struct',
    term: 'struct',
    aliases: ['structs', 'استراکت'],
    short: {
      fa: 'نوع داده ترکیبی برای کنار هم قرار دادن فیلدهای نام‌دار با تایپ‌های مختلف',
      en: 'A typed collection of named fields grouping related data together without classes.',
    },
    detail: {
      fa: 'Go کلاس و وراثت ندارد؛ به جای آن از struct همراه با متدها و struct embedding (ترکیب به جای وراثت) استفاده می‌کند.',
      en: 'Go replaces OOP classes with structs + receiver methods + struct embedding for clean composition over inheritance.',
    },
    example: `type User struct {\n\tName string\n\tAge  int\n}`,
  },
  {
    id: 'map',
    term: 'map',
    aliases: ['maps', 'مپ'],
    short: {
      fa: 'جدول هش کلید-مقدار داخلی Go؛ قبل از نوشتن باید با make یا لیترال ساخته شود',
      en: 'Go’s built-in hash table `map[K]V`; must be initialized with `make` or a literal before writing.',
    },
    detail: {
      fa: 'خواندن از یک map کلید ناموجود مقدار صفر برمی‌گرداند؛ با الگوی comma-ok مثل v, ok := m[k] وجود کلید را بررسی می‌کنیم. ترتیب پیمایش map تصادفی است.',
      en: 'Reading a missing key returns the value’s zero value; use `v, ok := m[k]` to distinguish missing keys. Map iteration order is intentionally randomized.',
    },
    example: `scores := make(map[string]int)\nscores["ali"] = 95`,
  },
  {
    id: 'rune',
    term: 'rune',
    aliases: ['runes', 'رون'],
    short: {
      fa: 'نام مستعار برای int32 که یک کدپوینت کامل Unicode (مثل حروف فارسی یا ایموجی) را نگه می‌دارد',
      en: 'An alias for `int32` representing a single Unicode code point (like Persian letters or emoji).',
    },
    detail: {
      fa: 'رشته‌های Go از بایت‌های UTF-8 ساخته شده‌اند. اندیس‌گذاری مستقیم s[i] بایت برمی‌گرداند، اما حلقه for _, r := range s هر کاراکتر Unicode را به‌صورت rune می‌دهد.',
      en: 'Strings store UTF-8 bytes, so `len(s)` counts bytes while `range` yields full `rune` code points.',
    },
    example: `var ch rune = 'گ'`,
  },
  {
    id: 'byte',
    term: 'byte',
    aliases: ['bytes', 'بایت'],
    short: {
      fa: 'نام مستعار برای uint8 (عدد صحیح بدون علامت ۸ بیتی از ۰ تا ۲۵۵)',
      en: 'An alias for `uint8`, representing raw 8-bit data (0–255).',
    },
    detail: {
      fa: 'بافرهای شبکه، فایل‌ها و اندیس‌گذاری مستقیم رشته‌ها با نوع []byte یا byte کار می‌کنند.',
      en: 'Binary protocols, file I/O, and raw UTF-8 string bytes use `byte` and `[]byte`.',
    },
    example: `raw := []byte("go")`,
  },
  {
    id: 'error',
    term: 'error',
    aliases: ['errors', 'خطا'],
    short: {
      fa: 'یک اینترفیس استاندارد با متد Error() string که خطا را مثل مقدار معمولی برمی‌گرداند',
      en: 'A built-in interface (`Error() string`) treating failures as ordinary return values.',
    },
    detail: {
      fa: 'در Go ساختار try/catch وجود ندارد. توابع (نتیجه، err) را برمی‌گردانند و فراخواننده بلافاصله if err != nil را بررسی می‌کند.',
      en: 'Instead of exceptions, functions return `(value, error)` so error paths remain explicit and visible at every call site.',
    },
    example: `if err != nil {\n\treturn err\n}`,
  },
  {
    id: 'panic',
    term: 'panic',
    aliases: ['پنیک'],
    short: {
      fa: 'توقف فوری اجرای عادی و باز کردن پشته فراخوانی (مخصوص خطاهای غیرقابل جبران)',
      en: 'Aborts normal execution and unwinds the stack, running deferred functions along the way.',
    },
    detail: {
      fa: 'برای خطاهای معمولی مثل ورودی اشتباه کاربر هرگز panic نکنید؛ از error استفاده کنید. panic فقط برای باگ‌های برنامه‌نویسی یا وضعیت‌های غیرممکن است.',
      en: 'Reserve `panic` for truly unrecoverable programmer bugs; use returned `error` values for expected runtime failures.',
    },
    example: `panic("unreachable state")`,
  },
  {
    id: 'recover',
    term: 'recover',
    aliases: ['ریکاوری'],
    short: {
      fa: 'تابع داخلی که فقط داخل defer می‌تواند panic در حال رخ‌دادن را بگیرد و برنامه را نجات دهد',
      en: 'A built-in callable only inside `defer` that regains control of a panicking goroutine.',
    },
    detail: {
      fa: 'خارج از defer، تابع recover() همیشه nil برمی‌گرداند و کاری انجام نمی‌دهد.',
      en: 'Calling `recover()` outside a deferred function has no effect and always returns `nil`.',
    },
    example: `defer func() {\n\tif r := recover(); r != nil {\n\t\tfmt.Println(r)\n\t}\n}()`,
  },
  {
    id: 'deadlock',
    term: 'deadlock',
    aliases: ['بن‌بست'],
    short: {
      fa: 'وضعیتی که همه گوروتین‌ها منتظر هم هستند و هیچ‌کدام نمی‌توانند ادامه دهند',
      en: 'A runtime halt where every goroutine is blocked waiting for channel or lock events.',
    },
    detail: {
      fa: 'مثلاً ارسال به کانال unbuffered در همان گوروتینی که گیرنده‌ای ندارد بلافاصله باعث خطای fatal error: all goroutines are asleep - deadlock! می‌شود.',
      en: 'Sending on an unbuffered channel with no concurrent receiver triggers `fatal error: all goroutines are asleep - deadlock!`.',
    },
    example: `ch := make(chan int)\nch <- 1 // deadlock without another goroutine`,
  },
  {
    id: 'waitgroup',
    term: 'WaitGroup',
    aliases: ['sync.WaitGroup'],
    short: {
      fa: 'شمارنده‌ای در پکیج sync برای صبر کردن تا تمام شدن مجموعه گوروتین‌ها',
      en: 'A `sync.WaitGroup` counter used to wait for a collection of goroutines to finish.',
    },
    detail: {
      fa: 'قبل از go متد Add(1)، داخل گوروتین defer wg.Done() و در گوروتین اصلی wg.Wait() را صدا می‌زنیم.',
      en: 'Call `wg.Add(1)` before spawning, `defer wg.Done()` inside the worker, and `wg.Wait()` to block until the counter hits zero.',
    },
    example: `var wg sync.WaitGroup\nwg.Add(1)\ngo func() { defer wg.Done() }()\nwg.Wait()`,
  },
  {
    id: 'select',
    term: 'select',
    aliases: ['سلکت'],
    short: {
      fa: 'دستور چندگزینه‌ای روی چندین عملیات کانال به‌صورت هم‌زمان',
      en: 'Waits on multiple channel send/receive operations and runs whichever becomes ready first.',
    },
    detail: {
      fa: 'اگر چند case هم‌زمان آماده باشند، Go یکی را تصادفی انتخاب می‌کند؛ اگر default وجود داشته باشد بدون انتظار اجرا می‌شود.',
      en: 'When multiple cases are ready, `select` chooses one pseudo-randomly. A `default` branch makes the select non-blocking.',
    },
    example: `select {\ncase msg := <-ch:\n\tfmt.Println(msg)\ndefault:\n\tfmt.Println("idle")\n}`,
  },
  {
    id: 'iota',
    term: 'iota',
    aliases: ['ایوتا'],
    short: {
      fa: 'شمارنده خودکار ثابت‌ها در بلوک const که از صفر شروع می‌شود',
      en: 'An auto-incrementing constant generator starting at 0 within each `const (...)` block.',
    },
    detail: {
      fa: 'برای ساخت enumهای تمیز و بیت‌فلگ‌ها (1 << iota) در Go استفاده می‌شود.',
      en: 'Ideal for clean enumerated constants and bitmasks (`1 << iota`).',
    },
    example: `const (\n\tRead = 1 << iota\n\tWrite\n)`,
  },
  {
    id: 'gofmt',
    term: 'gofmt',
    aliases: ['go fmt'],
    short: {
      fa: 'ابزار رسمی قالب‌بندی یکدست کد Go با تب‌ها و فاصله‌های استاندارد',
      en: 'Go’s official formatter enforcing one universal indentation and spacing style across all codebases.',
    },
    detail: {
      fa: 'در جامعه Go بحثی درباره تب در برابر فاصله یا جای آکولاد نیست؛ gofmt تصمیم را برای همه می‌گیرد.',
      en: 'By standardizing formatting automatically, `gofmt` ends style debates and keeps diffs clean.',
    },
  },
  {
    id: 'garbage collector',
    term: 'garbage collector',
    aliases: ['GC', 'زباله‌روب'],
    short: {
      fa: 'جمع‌آورنده خودکار حافظه‌های بلااستفاده در زمان اجرا با مکث‌های بسیار کوتاه (زیر میلی‌ثانیه)',
      en: 'Go’s concurrent, low-latency memory reclaimer freeing unreachable heap allocations automatically.',
    },
    detail: {
      fa: 'برخلاف C، نیازی به free() دستی ندارید و بر خلاف بسیاری از زبان‌ها، کامپایلر تا جای ممکن داده‌ها را روی stack می‌گذارد تا فشار روی GC کم بماند.',
      en: 'Escape analysis keeps short-lived values on the stack, while the concurrent tri-color GC collects heap objects with sub-millisecond pauses.',
    },
  },
  {
    id: 'compiled binary',
    term: 'compiled binary',
    aliases: ['باینری کامپایل‌شده', 'native binary'],
    short: {
      fa: 'فایل اجرایی مستقل کد ماشین که بدون نیاز به نصب مفسر یا VM روی سرور اجرا می‌شود',
      en: 'A standalone machine-code executable containing your program and runtime with zero external dependencies.',
    },
    detail: {
      fa: 'با یک دستور go build خروجی می‌گیرید و یک فایل باینری را روی سرور لینوکس یا کانتینر Docker کپی و اجرا می‌کنید.',
      en: 'Cross-compile with `GOOS=linux GOARCH=amd64 go build` to produce a single deployable binary in seconds.',
    },
  },
  {
    id: 'closure',
    term: 'closure',
    aliases: ['کلوژر', 'بستار'],
    short: {
      fa: 'تابع بی‌نامی که متغیرهای محیط بیرونی خود را حتی پس از پایان آن تابع به یاد می‌سپارد',
      en: 'An anonymous function value that captures and retains variables from its surrounding scope.',
    },
    detail: {
      fa: 'کلوژرها برای ساخت شمارنده‌ها، میان‌افزارهای وب (middleware) و توابع پیکربندی عالی هستند.',
      en: 'Closures let functions carry private state across calls without needing global variables or structs.',
    },
    example: `next := func() int { count++; return count }`,
  },
  {
    id: 'variadic',
    term: 'variadic',
    aliases: ['متغیرآرگومان', '...T'],
    short: {
      fa: 'تابعی که تعداد دلخواهی آرگومان از یک تایپ را با ...T می‌پذیرد',
      en: 'A function accepting zero or more arguments of type `T` via `...T`, received inside as `[]T`.',
    },
    detail: {
      fa: 'تابع fmt.Println مثال معروف variadic است. می‌توانید یک اسلایس آماده را هم با ... به آن پاس بدهید.',
      en: 'Pass individual arguments (`sum(1, 2, 3)`) or unpack a slice with `sum(nums...)`.',
    },
    example: `func sum(nums ...int) int`,
  },
  {
    id: 'short declaration',
    term: ':=',
    aliases: ['short declaration', 'تعریف کوتاه'],
    short: {
      fa: 'عملگر تعریف کوتاه متغیر داخل توابع همراه با استنتاج خودکار نوع',
      en: 'Short variable declaration inside functions that declares and initializes with inferred type.',
    },
    detail: {
      fa: 'فقط داخل بدنه توابع مجاز است و حداقل یک متغیر سمت چپ باید جدید باشد، وگرنه کامپایلر خطای no new variables می‌دهد.',
      en: 'Only valid inside functions; at least one variable on the left-hand side must be newly declared in the current block.',
    },
    example: `city := "Tehran"`,
  },
  {
    id: 'race condition',
    term: 'race condition',
    aliases: ['مسابقه داده', 'data race'],
    short: {
      fa: 'دسترسی هم‌زمان دو گوروتین به یک حافظه مشترک وقتی حداقل یکی در حال نوشتن بدون قفل یا کانال است',
      en: 'Concurrent unsynchronized access to shared memory by two goroutines where at least one writes.',
    },
    detail: {
      fa: 'Go ابزار داخلی go test -race دارد که دقیقاً خط و گوروتین‌های درگیر در race condition را پیدا می‌کند.',
      en: 'Run `go test -race` or `go run -race` to detect unsynchronized concurrent memory access during testing.',
    },
  },
];
