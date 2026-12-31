import type { Chapter } from '../../types';

export const CH10_CONCURRENCY: Chapter = {
  id: 'ch10',
  number: 10,
  isAdvanced: true,
  title: { fa: 'هم‌زمانی و پروژهٔ پایانی', en: 'Concurrency & Capstone' },
  subtitle: {
    fa: 'بخش پیشرفته: گوروتین‌ها (`go`)، کانال‌ها (`chan`)، بستن کانال و `Deadlock`، `select` و `WaitGroup` و پروژهٔ پایانی',
    en: 'Advanced track: goroutines, unbuffered & buffered channels, `close`/`range`/deadlocks, `select` & `WaitGroup`, and capstone',
  },
  lessons: [
    {
      id: 'ch10-01',
      number: 49,
      chapterId: 'ch10',
      title: { fa: 'گوروتین‌ها (کلمهٔ کلیدی `go`)', en: 'Goroutines (The go Keyword)' },
      summary: {
        fa: 'اجرای هم‌روند یه تابع با یه کلمهٔ `go`، سبک بودن گوروتین‌ها و چرا نباید اجازه بدی `main` زودتر تموم شه.',
        en: 'Launch lightweight concurrent tasks with `go` and wait for them properly before `main` exits.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'گوروتین (`goroutine`) یه اجرای هم‌روندِ خیلی سبکه که توی Go فقط با گذاشتن کلمهٔ `go` جلوی فراخوانیِ یه تابع شروع می‌شه.',
          en: 'A goroutine is a lightweight concurrent execution started simply by placing `go` before any function call.',
        },
        {
          fa: 'مثلاً وقتی کاربر ثبت‌نام می‌کنه و هم‌زمان می‌خوای هم جواب صفحه رو بدی و هم یه ایمیل خوش‌آمد بفرستی، به جای معطل کردن کاربر جلوی ارسال ایمیل یه `go` می‌ذاری تا توی پس‌زمینه هم‌زمان انجام بشه.',
          en: 'For example, when handling a signup request, putting `go` before sending a welcome email runs it concurrently in the background without blocking the user.',
        },
        {
          fa: 'یه نکتهٔ حیاتی: هر وقت `main()` تموم بشه، کل برنامه همون لحظه قطع می‌شه حتی اگه گوروتین‌های دیگه هنوز نصفه باشن! به جای `time.Sleep` حدسی، با کانال یا `sync.WaitGroup` صبر کن.',
          en: 'Crucial rule: when `main()` exits, the whole program stops immediately. Synchronize completion with a channel or `sync.WaitGroup` rather than guessing delays.',
        },
      ],
      syntaxTemplate: {
        code: `go sendAlert("welcome")
go func(id int) { ... }(i)`,
        notes: [
          {
            token: 'go sendAlert(...)',
            explain: {
              fa: 'گوروتین جدید می‌سازه و برنامه بدون مکث میره سراغ خط بعدی.',
              en: 'Spawns a goroutine and returns control immediately to the caller.',
            },
          },
          {
            token: 'go func(id int) { ... }(i)',
            explain: {
              fa: 'ساخت گوروتین با تابع بی‌نام؛ متغیر حلقه رو به‌صورت آرگومان پاس بده.',
              en: 'Anonymous goroutine passing loop variable `i` safely as an argument.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch10-01-ex1',
          title: { fa: 'اجرای هم‌زمان با گوروتین و کانال اتمام', en: 'Goroutine Signaling Completion' },
          description: {
            fa: 'صبر کردن برای اتمام گوروتین با یه کانالِ سیگنال بدون حدس زدن زمان.',
            en: 'Spawn a background task and wait cleanly for its completion signal.',
          },
          code: `package main

import "fmt"

func main() {
\tdone := make(chan string)
\tgo func() {
\t\tdone <- "background job complete"
\t}()
\tfmt.Println(<-done)
}`,
          expectedOutput: 'background job complete',
          outputVerified: false,
        },
        {
          id: 'ch10-01-ex2',
          title: { fa: 'اجرای هم‌زمان دو کار با `time.Sleep` مجازی', en: 'Interleaved Goroutines' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: دیدن اجرای هم‌زمانِ کارگر و `main` با زمان‌بندی کوتاه.',
            en: 'One new idea: observe concurrent `worker` and `main` prints interleaved in order.',
          },
          code: `package main

import (
\t"fmt"
\t"time"
)

func say(tag string) {
\tfor i := 1; i <= 2; i++ {
\t\tfmt.Println(tag, i)
\t\ttime.Sleep(10 * time.Millisecond)
\t}
}

func main() {
\tgo say("worker")
\tsay("main")
\ttime.Sleep(30 * time.Millisecond)
}`,
          expectedOutput: 'worker 1\nmain 1\nworker 2\nmain 2',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مبانی گوروتین‌ها', en: 'Goroutine Basics' },
        headers: [
          { fa: 'الگو', en: 'Pattern' },
          { fa: 'توضیح', en: 'Behavior' },
        ],
        rows: [
          [{ fa: '`go fn()`', en: '`go fn()`' }, { fa: 'اجرای `fn` در یک گوروتین جدا', en: 'Runs `fn` in a new concurrent goroutine' }],
          [{ fa: '`go func() { ... }()`', en: '`go func() { ... }()`' }, { fa: 'اجرای هم‌زمانِ تابع بی‌نام', en: 'Launches an inline anonymous goroutine' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'تمام شدن `main` قبل از فرصت یافتن گوروتین', en: 'main() Returning Before Goroutines Finish' },
          detail: {
            fa: 'اگه توی `main` فقط بنویسی `go fmt.Println("hi")` و منتظر نمونی، برنامه قبل از چاپ شدن `"hi"` تموم می‌شه!',
            en: 'Without waiting via a channel or `WaitGroup`, `main()` often exits before spawned goroutines execute.',
          },
        },
      ],
      walkthrough: [
        {
          line: 7,
          code: '\tgo func() {',
          explain: {
            fa: 'گوروتین توی پس‌زمینه پیام رو می‌فرسته داخل `done` و `main` خط ۹ منتظرش می‌مونه.',
            en: 'Sends into `done` concurrently while `main` waits at `<-done`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-10-01-1',
          prompt: { fa: 'اگه `main()` تموم بشه در حالی که یه گوروتینِ دیگه هنوز کارش تموم نشده چی می‌شه؟', en: 'What happens when `main()` finishes while another goroutine is still running?' },
          options: [
            { fa: 'کل برنامه همون لحظه قطع می‌شه', en: 'The whole program exits immediately' },
            { fa: 'Go خودکار صبر می‌کنه تا همه تموم شن', en: 'Go automatically waits for every goroutine' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'باید خودت با کانال یا `sync.WaitGroup` منتظر بمونی.',
            en: 'You must synchronize explicitly with channels or `WaitGroup`.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی این کد `main` بلافاصله تموم می‌شه و گوروتین اصلاً چاپ نمی‌کنه! یه کانال `done := make(chan bool)` بذار تا `main` منتظر بمونه.',
          en: '`main` exits before the goroutine runs, producing no output. Synchronize with `done := make(chan bool)`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tgo func() {
\t\tfmt.Println("hello from goroutine")
\t}()
}`,
        hint: {
          fa: '`done := make(chan bool)` بساز، آخر گوروتین `done <- true` بفرست و ته `main` بنویس `<-done`.',
          en: 'Send `done <- true` at the end of the goroutine and wait with `<-done` in `main`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tdone := make(chan bool)
\tgo func() {
\t\tfmt.Println("hello from goroutine")
\t\tdone <- true
\t}()
\t<-done
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `RunAsync(msg string) string` رو طوری بنویس که `msg` رو توی یک گوروتین به کانال `ch` بفرسته و از `ch` دریافت کنه و برگردونه.',
          en: 'Implement `RunAsync(msg string) string` spawning a goroutine to send `msg` over `ch` and returning the received string.',
        },
        starterCode: `package main

import "fmt"

func RunAsync(msg string) string {
\tch := make(chan string)
\t_ = ch
\treturn ""
}

func main() {
\tfmt.Println(RunAsync("ping"))
}`,
        testCode: `package main

import "testing"

func TestRunAsync(t *testing.T) {
\tif got := RunAsync("ok"); got != "ok" {
\t\tt.Errorf("got %q, want ok", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func RunAsync(msg string) string {
\tch := make(chan string)
\tgo func() {
\t\tch <- msg
\t}()
\treturn <-ch
}

func main() {
\tfmt.Println(RunAsync("ping"))
}`,
        hint: {
          fa: 'بنویس `go func() { ch <- msg }()` و خط بعدش `return <-ch`.',
          en: 'Launch `go func() { ch <- msg }()` and return `<-ch`.',
        },
      },
    },
    {
      id: 'ch10-02',
      number: 50,
      chapterId: 'ch10',
      title: { fa: 'کانال‌ها (`chan`، بی‌بافر و بافردار)', en: 'Channels (Unbuffered & Buffered)' },
      summary: {
        fa: 'ارسال و دریافت امنِ داده بین گوروتین‌ها با `<-`، فرق کانال هم‌گام با کانال بافردار `make(chan T, n)`.',
        en: 'Pass typed values between goroutines with `<-`, contrasting unbuffered rendezvous with buffered `make(chan T, n)`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'کانال (`chan T`) یه لولهٔ نوع‌داره که گوروتین‌ها از طریقش با عملگر `<-` به‌صورت ایمن برای همدیگه پیام می‌فرستن.',
          en: 'A channel (`chan T`) is a typed conduit used to send and receive values safely across goroutines using `<-`.',
        },
        {
          fa: 'کانالِ بی‌بافر (`make(chan int)`) مثل دست به دست کردن یه بسته‌ست: فرستنده صبر می‌کنه تا گیرنده همون لحظه آماده گرفتن باشه؛ اما کانالِ بافردار (`make(chan int, 2)`) مثل صندوق پسته ظرفیت داره و تا پر نشده فرستنده رو معطل نمی‌کنه.',
          en: 'An unbuffered channel blocks until sender and receiver meet simultaneously, whereas a buffered channel (`make(chan T, cap)`) queues up to `cap` items before blocking.',
        },
        {
          fa: 'جهت فلش `<-` همیشه مسیر حرکت داده رو نشون می‌ده: `ch <- v` می‌فرسته توی کانال و `v := <-ch` از کانال می‌خونه.',
          en: 'Arrow direction always indicates data flow: `ch <- v` sends into `ch`, and `v := <-ch` receives from `ch`.',
        },
      ],
      syntaxTemplate: {
        code: `ch := make(chan int, 2)
ch <- 10
v := <-ch`,
        notes: [
          {
            token: 'make(chan int, 2)',
            explain: {
              fa: 'یه کانال با ظرفیت ۲؛ تا ۲ تا پیام اول بدون معطلی توش جا می‌گیره.',
              en: 'Buffered channel holding up to 2 integers without a waiting receiver.',
            },
          },
          {
            token: 'ch <- 10 / <-ch',
            explain: {
              fa: '`ch <- 10` مقدار رو می‌ریزه توی کانال و `<-ch` برش می‌داره.',
              en: 'Send `10` into `ch`, then receive the next value from `ch`.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch10-02-ex1',
          title: { fa: 'ارسال و دریافت توی کانال بافردار', en: 'Buffered Channel Queue' },
          description: {
            fa: 'گذاشتن ۲ تا پیام توی صف و خوندنشون به ترتیبِ ورود (FIFO).',
            en: 'Queue two values in a capacity-2 channel and read them in order.',
          },
          code: `package main

import "fmt"

func main() {
\tbuf := make(chan string, 2)
\tbuf <- "first"
\tbuf <- "second"
\tfmt.Println(<-buf, "|", <-buf)
}`,
          expectedOutput: 'first | second',
          outputVerified: false,
        },
        {
          id: 'ch10-02-ex2',
          title: { fa: 'هم‌زمانی روی کانالِ بدون بافر', en: 'Unbuffered Channel Rendezvous' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: فرستنده و گیرنده روی `make(chan int)` با هم دست به دست می‌دن.',
            en: 'One new idea: synchronize a worker goroutine and `main` on an unbuffered channel.',
          },
          code: `package main

import "fmt"

func main() {
\tch := make(chan int)
\tgo func() {
\t\tfmt.Println("worker sending 42...")
\t\tch <- 42
\t}()
\tv := <-ch
\tfmt.Println("main received:", v)
}`,
          expectedOutput: 'worker sending 42...\nmain received: 42',
          outputVerified: false,
        },
        {
          id: 'ch10-02-ex3',
          title: { fa: 'ظرفیت و طول صف با `len` و `cap`', en: 'Inspecting Channel len & cap' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: چک کردن تعداد پیام‌های توی صف و کل ظرفیت کانال.',
            en: 'One new idea: check queued items with `len(ch)` vs capacity with `cap(ch)`.',
          },
          code: `package main

import "fmt"

func main() {
\tch := make(chan int, 4)
\tch <- 10
\tch <- 20
\tfmt.Println("queued:", len(ch), "cap:", cap(ch))
\t<-ch
\tfmt.Println("after recv len:", len(ch))
}`,
          expectedOutput: 'queued: 2 cap: 4\nafter recv len: 1',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'کانال بی‌بافر در برابر بافردار', en: 'Unbuffered vs Buffered Channels' },
        headers: [
          { fa: 'ساخت', en: 'Creation' },
          { fa: 'کی ارسال قفل می‌شه', en: 'Send Blocks When' },
        ],
        rows: [
          [{ fa: '`make(chan T)`', en: '`make(chan T)`' }, { fa: 'وقتی گیرنده‌ای هم‌زمان آماده نباشه', en: 'No concurrent receiver is ready' }],
          [{ fa: '`make(chan T, n)`', en: '`make(chan T, n)`' }, { fa: 'وقتی بافر پر از `n` تا پیام شده باشه', en: 'Buffer already holds `n` items' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'استفاده از کانالِ `nil` (ساخته‌نشده با `make`)', en: 'Sending on a nil Channel' },
          detail: {
            fa: 'اگه بنویسی `var ch chan int` و یادت بره با `make` بسازیش، هر ارسال یا دریافت روش تا ابد قفل می‌شه!',
            en: 'Zero-value `nil` channels block forever on both send and receive; always initialize with `make`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 6,
          code: '\tbuf := make(chan string, 2)',
          explain: {
            fa: 'ظرفیت ۲ باعث می‌شه بتونی دو بار پشت‌سرهم بدون گوروتین دوم بفرستی توی کانال.',
            en: 'Capacity 2 lets two sends complete before anyone receives.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-10-02-1',
          prompt: { fa: 'ارسال روی `make(chan int, 2)` چه زمانی صبر (block) می‌کنه؟', en: 'When does sending on `make(chan int, 2)` block?' },
          options: [
            { fa: 'وقتی هر ۲ تا جای بافر پر شده باشه (در ارسال سوم)', en: 'When both buffer slots are full' },
            { fa: 'همون اولین ارسال', en: 'Immediately on the first send' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'دو تا پیام اول تو بافر می‌شینن و ارسال سوم منتظر خالی شدن جا می‌مونه.',
            en: 'The first two items buffer; the third waits for space.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'اینجا قبل از خوندن ۳ تا عدد می‌فرستیم توی کانال ولی ظرفیتش ۲ گذاشته شده و قفل می‌شه (`deadlock`)! ظرفیتش رو بکن ۳.',
          en: 'Sending 3 items into a capacity-2 channel deadlocks before reading. Increase buffer size to 3.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tch := make(chan int, 2)
\tch <- 1
\tch <- 2
\tch <- 3
\tfmt.Println(<-ch, <-ch, <-ch)
}`,
        hint: {
          fa: '`make(chan int, 2)` رو تغییر بده به `make(chan int, 3)`.',
          en: 'Change buffer capacity from `2` to `3`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tch := make(chan int, 3)
\tch <- 1
\tch <- 2
\tch <- 3
\tfmt.Println(<-ch, <-ch, <-ch)
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `BufferedBatch() []int` رو بنویس که `10`، `20` و `30` رو بریزه توی کانال بافردار ۳تایی و بعد توی اسلایس بخونه و برگردونه.',
          en: 'Implement `BufferedBatch() []int` sending `10, 20, 30` through `ch` and returning them in a slice.',
        },
        starterCode: `package main

import "fmt"

func BufferedBatch() []int {
\tch := make(chan int, 3)
\t_ = ch
\treturn nil
}

func main() {
\tfmt.Println(BufferedBatch())
}`,
        testCode: `package main

import "testing"

func TestBufferedBatch(t *testing.T) {
\tgot := BufferedBatch()
\tif len(got) != 3 || got[0] != 10 || got[2] != 30 {
\t\tt.Errorf("got %v, want [10 20 30]", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func BufferedBatch() []int {
\tch := make(chan int, 3)
\tch <- 10
\tch <- 20
\tch <- 30
\treturn []int{<-ch, <-ch, <-ch}
}

func main() {
\tfmt.Println(BufferedBatch())
}`,
        hint: {
          fa: 'هر سه عدد رو بفرست توی `ch` و `return []int{<-ch, <-ch, <-ch}` رو برگردون.',
          en: 'Send `10`, `20`, `30` into `ch`, then return `[]int{<-ch, <-ch, <-ch}`.',
        },
      },
    },
    {
      id: 'ch10-03',
      number: 51,
      chapterId: 'ch10',
      title: { fa: 'بستن کانال (`close`)، `range` و پیشگیری از `Deadlock`', en: 'close, range & Deadlock Prevention' },
      summary: {
        fa: 'اعلام پایانِ ارسال با `close(ch)`، پیمایش خودکار با `for v := range ch` و تشخیص بسته شدن کانال.',
        en: 'Close channels from the sender side, drain cleanly with `for v := range ch`, and prevent deadlocks.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: 'فرستنده با `close(ch)` به گیرنده‌ها خبر می‌ده که دیگه قرار نیست پیام جدیدی بیاد.',
          en: '`close(ch)` lets receivers know that no more values will be sent on the channel.',
        },
        {
          fa: 'وقتی صفِ پیام‌ها نامحدوده و با `for val := range ch` می‌خونیش، حلقه تا وقتی کانال بازه منتظر پیام بعدی می‌مونه؛ پس اگه فرستنده فراموش کنه آخر کار `close(ch)` رو بزنه برنامه قفل (`deadlock`) می‌شه.',
          en: 'A `for val := range ch` loop reads values until `ch` is closed; forgetting `close(ch)` on the sender causes a deadlock.',
        },
        {
          fa: 'دو قاعدهٔ ساده یادت باشه: فقط فرستنده حق بستن کانال رو داره (نه گیرنده)، و فرستادن روی کانال بسته‌شده `panic` می‌ده ولی خوندن ازش `(zero, false)` برمی‌گردونه.',
          en: 'Remember: only senders close channels; sending to a closed channel panics, whereas receiving yields `(zero, false)`.',
        },
      ],
      syntaxTemplate: {
        code: `close(ch)
for val := range ch { ... }
v, ok := <-ch`,
        notes: [
          {
            token: 'close(ch)',
            explain: {
              fa: 'توسط فرستنده صدا زده می‌شه تا حلقهٔ `range` متوقف بشه.',
              en: 'Called by the sender so downstream `range` loops finish.',
            },
          },
          {
            token: 'v, ok := <-ch',
            explain: {
              fa: 'اگه کانال بسته و خالی باشه `ok` می‌شه `false`.',
              en: '`ok` becomes `false` once `ch` is closed and drained.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch10-03-ex1',
          title: { fa: 'ارسال چند عدد و بستن کانال برای `range`', en: 'Producer Closing Channel for range' },
          description: {
            fa: 'تولید عددهای ۱۰ تا ۴۰ توی گوروتین و بستن کانال بعد از اتمام حلقه.',
            en: 'Send numbers from a goroutine, close `ch`, and confirm `ok == false` afterwards.',
          },
          code: `package main

import "fmt"

func main() {
\tch := make(chan int)
\tgo func() {
\t\tfor i := 1; i <= 4; i++ {
\t\t\tch <- i * 10
\t\t}
\t\tclose(ch)
\t}()

\tfor val := range ch {
\t\tfmt.Println("received:", val)
\t}
\tv, ok := <-ch
\tfmt.Println("after close:", v, ok)
}`,
          expectedOutput: 'received: 10\nreceived: 20\nreceived: 30\nreceived: 40\nafter close: 0 false',
          outputVerified: false,
        },
        {
          id: 'ch10-03-ex2',
          title: { fa: 'خط لولهٔ دو مرحله‌ای با بستن زنجیره‌ای', en: 'Two-Stage Channel Pipeline' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: هر مرحله بعد از اتمام کارش کانال خروجی خودش رو می‌بنده.',
            en: 'One new idea: stage 1 generates numbers and stage 2 squares them, each closing its own channel.',
          },
          code: `package main

import "fmt"

func gen(nums ...int) chan int {
\tout := make(chan int)
\tgo func() {
\t\tfor _, n := range nums { out <- n }
\t\tclose(out)
\t}()
\treturn out
}

func sq(in chan int) chan int {
\tout := make(chan int)
\tgo func() {
\t\tfor n := range in { out <- n * n }
\t\tclose(out)
\t}()
\treturn out
}

func main() {
\tfor v := range sq(gen(2, 3, 4)) {
\t\tfmt.Println(v)
\t}
}`,
          expectedOutput: '4\n9\n16',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'رفتار کانال پس از `close`', en: 'Closed Channel Semantics' },
        headers: [
          { fa: 'عملیات', en: 'Operation' },
          { fa: 'نتیجه', en: 'Result' },
        ],
        rows: [
          [{ fa: '`v, ok := <-ch`', en: '`v, ok := <-ch`' }, { fa: 'بعد از تخلیه: `(zero, false)` برمی‌گردونه', en: 'After draining: returns `(zero, false)`' }],
          [{ fa: '`ch <- x`', en: '`ch <- x`' }, { fa: 'بلافاصله `panic` می‌ده', en: 'Panics immediately' }],
          [{ fa: '`close(ch)` دوباره', en: 'Second `close(ch)`' }, { fa: 'این هم `panic` می‌ده', en: 'Also panics' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'فراموش کردن `close(ch)` قبل از `range`', en: 'Forgetting close(ch) Before range' },
          detail: {
            fa: 'حلقهٔ `for v := range ch` تا کانال بسته نشه تموم نمی‌شه؛ نبودِ `close` باعث `deadlock` می‌شه.',
            en: '`for v := range ch` blocks forever unless the sender calls `close(ch)`.',
          },
        },
      ],
      walkthrough: [
        {
          line: 11,
          code: '\t\tclose(ch)',
          explain: {
            fa: 'بلافاصله پس از آخرین ارسال کانال رو می‌بنده تا حلقهٔ `range` بدون قفل شدن خارج بشه.',
            en: 'Closes `ch` right after the loop so `range` terminates naturally.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-10-03-1',
          prompt: { fa: 'وقتی کانال بسته و خالی باشه `v, ok := <-ch` چی برمی‌گردونه؟', en: 'What does `v, ok := <-ch` return on a closed, empty channel?' },
          options: [
            { fa: 'مقدار صفر نوع و `ok == false`', en: 'Zero value and `ok == false`' },
            { fa: 'برنامه `panic` می‌ده', en: 'It panics immediately' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'خوندن از کانال بسته امنه و `(zero, false)` می‌ده؛ فرستادن روش `panic` می‌ده.',
            en: 'Receiving returns `(zero, false)`; sending to a closed channel panics.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'فرستنده فراموش کرده `close(ch)` بزنه و حلقهٔ `range` تا ابد گیر می‌کنه (`deadlock`)! ته گوروتین `close(ch)` اضافه کن.',
          en: 'The sender never closes `ch`, deadlocking the `range` loop. Add `close(ch)` after sending `"two"`.',
        },
        brokenCode: `package main

import "fmt"

func main() {
\tch := make(chan string)
\tgo func() {
\t\tch <- "one"
\t\tch <- "two"
\t}()
\tfor s := range ch {
\t\tfmt.Println(s)
\t}
}`,
        hint: {
          fa: 'زیرِ `ch <- "two"` بنویس `close(ch)`.',
          en: 'Call `close(ch)` after `ch <- "two"`.',
        },
        fixedCode: `package main

import "fmt"

func main() {
\tch := make(chan string)
\tgo func() {
\t\tch <- "one"
\t\tch <- "two"
\t\tclose(ch)
\t}()
\tfor s := range ch {
\t\tfmt.Println(s)
\t}
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `CollectEvens(n int) []int` رو بنویس: داخل یک گوروتین عددهای زوج از `2` تا `n` رو بفرسته توی `ch` و آخرش `close(ch)` بزنه.',
          en: 'Implement `CollectEvens(n int) []int` sending even numbers `2..n` into `ch` in a goroutine and closing `ch`.',
        },
        starterCode: `package main

import "fmt"

func CollectEvens(n int) []int {
\tch := make(chan int)
\t_ = n
\tclose(ch)
\tout := []int{}
\tfor v := range ch {
\t\tout = append(out, v)
\t}
\treturn out
}

func main() {
\tfmt.Println(CollectEvens(6))
}`,
        testCode: `package main

import "testing"

func TestCollectEvens(t *testing.T) {
\tgot := CollectEvens(6)
\tif len(got) != 3 || got[0] != 2 || got[2] != 6 {
\t\tt.Errorf("got %v, want [2 4 6]", got)
\t}
}`,
        solutionCode: `package main

import "fmt"

func CollectEvens(n int) []int {
\tch := make(chan int)
\tgo func() {
\t\tfor i := 2; i <= n; i += 2 {
\t\t\tch <- i
\t\t}
\t\tclose(ch)
\t}()
\tout := []int{}
\tfor v := range ch {
\t\tout = append(out, v)
\t}
\treturn out
}

func main() {
\tfmt.Println(CollectEvens(6))
}`,
        hint: {
          fa: 'توی `go func()` حلقهٔ `for i := 2; i <= n; i += 2` رو بنویس و بعد از حلقه `close(ch)`.',
          en: 'Send `2..n` step `2` inside `go func()`, then call `close(ch)`.',
        },
      },
    },
    {
      id: 'ch10-04',
      number: 52,
      chapterId: 'ch10',
      title: { fa: 'دستور `select` و `sync.WaitGroup`', en: 'select & sync.WaitGroup' },
      summary: {
        fa: 'انتظار هم‌زمان روی چند کانال با `select`، تایم‌اوت با `time.After` و صبر برای دستهٔ گوروتین‌ها با `WaitGroup`.',
        en: 'Multiplex channels with `select`, non-blocking `default` / timeouts, and wait for goroutine batches with `sync.WaitGroup`.',
      },
      minutes: 6,
      paragraphs: [
        {
          fa: '`select` مثل `switch` می‌مونه ولی شاخه‌هاش به‌جای شرطِ معمولی، ارسال و دریافت روی کانال‌ها هستن.',
          en: '`select` lets a goroutine wait on multiple channel operations at once and runs whichever becomes ready first.',
        },
        {
          fa: 'وقتی از دوتا سرویس مختلف درخواست می‌گیری یا می‌خوای اگه جوابی تا ۱۵ میلی‌ثانیه نیومد تایم‌اوت بدی، با `select` و `time.After` راحت مدیریتش می‌کنی؛ شاخهٔ `default:` هم باعث می‌شه اصلاً معطل نمونه.',
          en: 'Pairing `select` with `time.After` handles timeouts cleanly, while adding `default:` makes `select` non-blocking.',
        },
        {
          fa: 'برای وقتی که چند گوروتین کار مستقل انجام می‌دن و فقط می‌خوای منتظر اتمام همه‌شون بمونی، `sync.WaitGroup` با سه دستور `wg.Add(1)` (قبل از `go`)، `defer wg.Done()` و `wg.Wait()` کار رو تموم می‌کنه.',
          en: 'Use `sync.WaitGroup` to await N goroutines: call `wg.Add(1)` before `go`, `defer wg.Done()` inside each worker, and `wg.Wait()` to join.',
        },
      ],
      syntaxTemplate: {
        code: `select {
case msg := <-ch:
\tfmt.Println(msg)
case <-time.After(15 * time.Millisecond):
\tfmt.Println("timed out!")
}`,
        notes: [
          {
            token: 'select { case ... }',
            explain: {
              fa: 'اولین `case` که آمادهٔ دریافت/ارسال بشه اجرا می‌شه.',
              en: 'Waits until one channel case is ready and runs that branch.',
            },
          },
          {
            token: 'default:',
            explain: {
              fa: 'اگه هیچ کانالی آماده نبود، بدون مکث همون لحظه اجرا می‌شه.',
              en: 'Runs immediately if no channel is ready (non-blocking).',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch10-04-ex1',
          title: { fa: 'انتظار روی دو کانال با `select`', en: 'Multiplexing Two Channels' },
          description: {
            fa: 'دریافت پیام اول از گوروتین سریع‌تر و بعدی از دومی.',
            en: 'Receive from whichever channel delivers first across two iterations.',
          },
          code: `package main

import (
\t"fmt"
\t"time"
)

func main() {
\tc1 := make(chan string)
\tc2 := make(chan string)

\tgo func() { time.Sleep(20 * time.Millisecond); c1 <- "fast" }()
\tgo func() { time.Sleep(50 * time.Millisecond); c2 <- "slow" }()

\tfor i := 0; i < 2; i++ {
\t\tselect {
\t\tcase m1 := <-c1:
\t\t\tfmt.Println("c1:", m1)
\t\tcase m2 := <-c2:
\t\t\tfmt.Println("c2:", m2)
\t\t}
\t}
}`,
          expectedOutput: 'c1: fast\nc2: slow',
          outputVerified: false,
        },
        {
          id: 'ch10-04-ex2',
          title: { fa: 'صبر دسته‌جمعی با `sync.WaitGroup`', en: 'Coordinating Workers with WaitGroup' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: الگوی سه‌مرحله‌ایِ `Add`، `defer Done` و `Wait`.',
            en: 'One new idea: coordinate 3 worker goroutines using `sync.WaitGroup`.',
          },
          code: `package main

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
\t\t\tfmt.Println("task", id, "ok")
\t\t}()
\t}
\twg.Wait()
\tfmt.Println("all tasks finished")
}`,
          expectedOutput: 'task 1 ok\ntask 2 ok\ntask 3 ok\nall tasks finished',
          outputVerified: false,
        },
        {
          id: 'ch10-04-ex3',
          title: { fa: '`select` غیرمسدود (`default`) و تایم‌اوت', en: 'Non-Blocking select & Timeout' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: وقتی کانال آماده نیست فوراً برو توی `default` یا بعد از مهلت زمانی بپر بیرون.',
            en: 'One new idea: combine `default` polling with a `time.After` timeout case.',
          },
          code: `package main

import (
\t"fmt"
\t"time"
)

func main() {
\tch := make(chan string)
\tselect {
\tcase msg := <-ch:
\t\tfmt.Println("immediate:", msg)
\tdefault:
\t\tfmt.Println("nothing ready yet")
\t}

\tgo func() { time.Sleep(40 * time.Millisecond); ch <- "late" }()
\tselect {
\tcase msg := <-ch:
\t\tfmt.Println("got:", msg)
\tcase <-time.After(15 * time.Millisecond):
\t\tfmt.Println("timed out!")
\t}
}`,
          expectedOutput: 'nothing ready yet\ntimed out!',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مقایسهٔ `select` و `WaitGroup`', en: 'select vs sync.WaitGroup' },
        headers: [
          { fa: 'ابزار', en: 'Tool' },
          { fa: 'کی استفاده می‌شه', en: 'When to Use' },
        ],
        rows: [
          [{ fa: '`select`', en: '`select`' }, { fa: 'انتظار روی چند کانال یا گذاشتن تایم‌اوت', en: 'Wait across multiple channels or timeouts' }],
          [{ fa: '`sync.WaitGroup`', en: '`sync.WaitGroup`' }, { fa: 'صبر کردن تا چند کارگرِ هم‌زمان کارشون تموم شه', en: 'Wait until a batch of goroutines finishes' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'صدا زدن `wg.Add(1)` داخل گوروتین', en: 'Calling wg.Add(1) Inside the Goroutine' },
          detail: {
            fa: 'همیشه `wg.Add(1)` رو قبل از `go` بذار؛ اگه بذاری توی گوروتین ممکنه `main` قبل از اجرای اون به `wg.Wait()` برسه و اصلاً صبر نکنه.',
            en: 'Always call `wg.Add(1)` in the parent goroutine before `go func()`, never inside the child.',
          },
        },
      ],
      walkthrough: [
        {
          line: 15,
          code: '\tselect {',
          explain: {
            fa: 'بین دو کانال منتظر اولین پیامی می‌مونه که آماده بشه.',
            en: 'Listens concurrently to both `c1` and `c2`.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-10-04-1',
          prompt: { fa: '`wg.Add(1)` باید کجا صدا زده بشه؟', en: 'Where should `wg.Add(1)` be called?' },
          options: [
            { fa: 'قبل از `go` (توی گوروتین اصلی)', en: 'Before `go` in the parent goroutine' },
            { fa: 'بعد از `wg.Wait()`', en: 'After `wg.Wait()`' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'تا مطمئن باشیم قبل از `wg.Wait()` شمارندهٔ کارگرها ثبت شده.',
            en: 'Register the count before spawning so `Wait()` sees all tasks.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'توی گوروتین `defer wg.Done()` جا افتاده برای همین `wg.Wait()` تا ابد گیر می‌کنه (`deadlock`)! اضافه‌ش کن.',
          en: '`defer wg.Done()` is missing inside the goroutine, causing `wg.Wait()` to deadlock. Add it.',
        },
        brokenCode: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\tvar wg sync.WaitGroup
\twg.Add(1)
\tgo func() {
\t\tfmt.Println("working")
\t}()
\twg.Wait()
}`,
        hint: {
          fa: 'اولین خط گوروتین بنویس `defer wg.Done()`.',
          en: 'Put `defer wg.Done()` as the first line in `go func()`.',
        },
        fixedCode: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\tvar wg sync.WaitGroup
\twg.Add(1)
\tgo func() {
\t\tdefer wg.Done()
\t\tfmt.Println("working")
\t}()
\twg.Wait()
}`,
      },
      task: {
        prompt: {
          fa: 'تابع غیرمسدودِ `TryRecv(ch chan int) (int, bool)` رو با `select` و `default` بنویس تا اگه کانال خالی بود همون لحظه `0, false` برگردونه.',
          en: 'Implement non-blocking `TryRecv(ch chan int) (int, bool)` using `select` + `default`.',
        },
        starterCode: `package main

import "fmt"

func TryRecv(ch chan int) (int, bool) {
\treturn 0, false
}

func main() {
\tch := make(chan int, 1)
\tfmt.Println(TryRecv(ch))
\tch <- 77
\tfmt.Println(TryRecv(ch))
}`,
        testCode: `package main

import "testing"

func TestTryRecv(t *testing.T) {
\tch := make(chan int, 1)
\tif _, ok := TryRecv(ch); ok {
\t\tt.Errorf("expected false on empty channel")
\t}
\tch <- 77
\tif v, ok := TryRecv(ch); !ok || v != 77 {
\t\tt.Errorf("got (%d, %v), want (77, true)", v, ok)
\t}
}`,
        solutionCode: `package main

import "fmt"

func TryRecv(ch chan int) (int, bool) {
\tselect {
\tcase v := <-ch:
\t\treturn v, true
\tdefault:
\t\treturn 0, false
\t}
}

func main() {
\tch := make(chan int, 1)
\tfmt.Println(TryRecv(ch))
\tch <- 77
\tfmt.Println(TryRecv(ch))
}`,
        hint: {
          fa: '`select { case v := <-ch: return v, true; default: return 0, false }` بنویس.',
          en: 'Write `select` with `case v := <-ch: return v, true` and `default: return 0, false`.',
        },
      },
    },
    {
      id: 'ch10-05',
      number: 53,
      chapterId: 'ch10',
      title: { fa: 'جمع‌بندی: استخر کارگر و بررسی هزینه', en: 'Capstone: Concurrent Worker Pool' },
      summary: {
        fa: 'ترکیب استراکت، خطا، اسلایس، کانال و `WaitGroup` برای ساخت یک استخر کارگر هم‌روند.',
        en: 'Combine structs, errors, slices, channels, and `WaitGroup` in a practical worker pool pattern.',
      },
      minutes: 8,
      paragraphs: [
        {
          fa: 'اینجا همه‌چیزهایی رو که توی دوره یاد گرفتی کنار هم می‌ذاریم: استراکت، `error`، حلقهٔ `range`، کانال‌ها و `WaitGroup` توی یه الگوی واقعی به اسم استخر کارگر (`Worker Pool`).',
          en: 'This capstone brings together structs, explicit errors, slices, channels, and `WaitGroup` inside a bounded **Worker Pool**.',
        },
        {
          fa: 'توی پروژه‌های واقعی به جای اینکه برای ۱۰۰۰ تا سفارش ۱۰۰۰ گوروتینِ هم‌زمان باز کنی، یه کانالِ کار (`jobs`) می‌ذاری و چند تا کارگر ثابت هم‌زمان کارها رو از روش برمی‌دارن و نتیجه یا خطا رو می‌ریزن توی کانال `results`.',
          en: 'Instead of spawning thousands of unbounded goroutines, a worker pool feeds tasks over `jobs` to a fixed number of workers and collects results from `results`.',
        },
        {
          fa: 'بعد از فرستادن همهٔ کارها `close(jobs)` رو صدا می‌زنی، با `wg.Wait()` صبر می‌کنی کارگرها تموم شن، بعد `close(results)` می‌زنی و خروجی‌ها رو بدون هیچ Race Condition می‌خونی.',
          en: 'Close `jobs` after queuing tasks, `wg.Wait()` for workers, then `close(results)` and consume the results safely.',
        },
      ],
      syntaxTemplate: {
        code: `close(jobs)
wg.Wait()
close(results)`,
        notes: [
          {
            token: 'close(jobs)',
            explain: {
              fa: 'به همهٔ کارگرها خبر می‌ده کار جدیدی نمونده تا حلقه‌شون تموم بشه.',
              en: 'Signals workers that no more jobs remain so their `range` loops exit.',
            },
          },
          {
            token: 'wg.Wait(); close(results)',
            explain: {
              fa: 'وقتی همهٔ کارگرها کارشون تموم شد، کانال خروجی هم بسته می‌شه.',
              en: 'After all workers finish, close `results` before draining it.',
            },
          },
        ],
      },
      examples: [
        {
          id: 'ch10-05-ex1',
          title: { fa: 'استخر کارگر کامل با گزارش خطا', en: 'Worker Pool with Error Reporting' },
          description: {
            fa: 'پردازش ۳ هزینه با ۲ کارگر هم‌زمان و ثبت خطا برای مبلغ نامعتبر.',
            en: 'Process 3 expenses across 2 workers and report errors for non-positive amounts.',
          },
          code: `package main

import (
\t"errors"
\t"fmt"
\t"sync"
)

type Expense struct {
\tID     int
\tAmount int
}

type Result struct {
\tID  int
\tErr error
}

func main() {
\texpenses := []Expense{{ID: 1, Amount: 50}, {ID: 2, Amount: -10}, {ID: 3, Amount: 25}}
\tjobs := make(chan Expense, len(expenses))
\tresults := make(chan Result, len(expenses))

\tvar wg sync.WaitGroup
\tfor w := 0; w < 2; w++ {
\t\twg.Add(1)
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tfor job := range jobs {
\t\t\t\tvar err error
\t\t\t\tif job.Amount <= 0 {
\t\t\t\t\terr = errors.New("invalid amount")
\t\t\t\t}
\t\t\t\tresults <- Result{ID: job.ID, Err: err}
\t\t\t}
\t\t}()
\t}

\tfor _, e := range expenses {
\t\tjobs <- e
\t}
\tclose(jobs)

\twg.Wait()
\tclose(results)

\tfor r := range results {
\t\tfmt.Printf("Expense #%d err=%v\\n", r.ID, r.Err)
\t}
}`,
          expectedOutput: 'Expense #1 err=<nil>\nExpense #2 err=invalid amount\nExpense #3 err=<nil>',
          outputVerified: false,
        },
        {
          id: 'ch10-05-ex2',
          title: { fa: 'جمع‌آوری ایمن نتایج از چند گوروتین', en: 'Channel-Based Aggregation' },
          description: {
            fa: 'فقط یه ایدهٔ جدید: هر گوروتین مربع عددش رو می‌فرسته توی کانال و یه حلقهٔ مرکزی جمعشون می‌زنه.',
            en: 'One new idea: funnel worker results through a channel to sum them without data races.',
          },
          code: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\titems := []int{10, 20, 30}
\tpartials := make(chan int, len(items))
\tvar wg sync.WaitGroup
\tfor _, v := range items {
\t\twg.Add(1)
\t\tx := v
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tpartials <- x * x
\t\t}()
\t}
\twg.Wait()
\tclose(partials)
\tsum := 0
\tfor p := range partials { sum += p }
\tfmt.Println("sum of squares:", sum)
}`,
          expectedOutput: 'sum of squares: 1400',
          outputVerified: false,
        },
      ],
      refTable: {
        caption: { fa: 'مراحل چرخهٔ حیات Worker Pool', en: 'Worker Pool Lifecycle' },
        headers: [
          { fa: 'مرحله', en: 'Step' },
          { fa: 'کار', en: 'Action' },
        ],
        rows: [
          [{ fa: '۱. راه‌اندازی کارگرها', en: '1. Spawn workers' }, { fa: 'تعداد ثابت گوروتین با `wg.Add(1)`', en: 'Fixed workers with `wg.Add(1)`' }],
          [{ fa: '۲. تغذیه و بستن صف', en: '2. Feed & close' }, { fa: 'ارسال کارها و `close(jobs)`', en: 'Enqueue items and `close(jobs)`' }],
          [{ fa: '۳. جمع‌بندی', en: '3. Join & drain' }, { fa: '`wg.Wait()` سپس `close(results)` و جمع خروجی', en: '`wg.Wait()`, `close(results)`, read' }],
        ],
      },
      gotchas: [
        {
          title: { fa: 'یادت بره `close(jobs)` بذاری', en: 'Forgetting close(jobs)' },
          detail: {
            fa: 'اگه بعد از فرستادن کارها `close(jobs)` نزنی، کارگرها توی حلقهٔ `range` منتظر کار بعدی می‌مونن و `wg.Wait()` تا ابد قفل می‌شه.',
            en: 'Workers block inside `for range jobs` forever unless `jobs` is closed after queuing.',
          },
        },
      ],
      walkthrough: [
        {
          line: 27,
          code: '\t\t\tfor job := range jobs {',
          explain: {
            fa: 'کارگرها تا وقتی کانال `jobs` بسته بشه کارها رو یکی‌یکی برمی‌دارن.',
            en: 'Workers consume jobs concurrently until `jobs` is closed.',
          },
        },
      ],
      quiz: [
        {
          id: 'q-10-05-1',
          prompt: { fa: 'چرا بعد از فرستادن همه‌ٔ کارها باید `close(jobs)` رو صدا بزنیم؟', en: 'Why must `close(jobs)` be called after sending all tasks?' },
          options: [
            { fa: 'تا حلقهٔ `range` کارگرها تموم شه و `wg.Done()` اجرا شه', en: 'So workers exit `for range jobs` and call `wg.Done()`' },
            { fa: 'برای پاک کردن ترمینال', en: 'To clear standard output' },
          ],
          correctIndex: 0,
          explanation: {
            fa: 'بدون `close(jobs)` کارگرها هیچ‌وقت از حلقه بیرون نمیان و برنامه قفل می‌شه.',
            en: 'Workers remain blocked on `range jobs` until `jobs` is closed.',
          },
        },
      ],
      breakIt: {
        prompt: {
          fa: 'بعد از `jobs <- 2` یادمون رفته `close(jobs)` بذاریم و کارگر گیر کرده! اضافه‌ش کن.',
          en: '`jobs` is never closed, leaving the worker blocked in `range`. Add `close(jobs)` after `jobs <- 2`.',
        },
        brokenCode: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\tjobs := make(chan int, 2)
\tvar wg sync.WaitGroup
\twg.Add(1)
\tgo func() {
\t\tdefer wg.Done()
\t\tfor j := range jobs {
\t\t\tfmt.Println("job:", j)
\t\t}
\t}()
\tjobs <- 1
\tjobs <- 2
\twg.Wait()
}`,
        hint: {
          fa: 'بعد از `jobs <- 2` بنویس `close(jobs)`.',
          en: 'Add `close(jobs)` right after `jobs <- 2`.',
        },
        fixedCode: `package main

import (
\t"fmt"
\t"sync"
)

func main() {
\tjobs := make(chan int, 2)
\tvar wg sync.WaitGroup
\twg.Add(1)
\tgo func() {
\t\tdefer wg.Done()
\t\tfor j := range jobs {
\t\t\tfmt.Println("job:", j)
\t\t}
\t}()
\tjobs <- 1
\tjobs <- 2
\tclose(jobs)
\twg.Wait()
}`,
      },
      task: {
        prompt: {
          fa: 'تابع `SumValidExpenses(amounts []int) int` رو با گوروتین، کانال و `WaitGroup` بنویس تا فقط مبلغ‌های مثبت (`> 0`) رو بفرسته توی کانال و جمعشون رو برگردونه.',
          en: 'Implement `SumValidExpenses(amounts []int) int` using goroutines, a channel, and `WaitGroup` to sum only `amount > 0`.',
        },
        starterCode: `package main

import (
\t"fmt"
\t"sync"
)

func SumValidExpenses(amounts []int) int {
\tvar wg sync.WaitGroup
\tch := make(chan int, len(amounts))
\t_ = wg
\tclose(ch)
\treturn 0
}

func main() {
\tfmt.Println(SumValidExpenses([]int{20, -5, 30, 0, 10}))
}`,
        testCode: `package main

import "testing"

func TestSumValidExpenses(t *testing.T) {
\tif got := SumValidExpenses([]int{20, -5, 30, 0, 10}); got != 60 {
\t\tt.Errorf("got %d, want 60", got)
\t}
}`,
        solutionCode: `package main

import (
\t"fmt"
\t"sync"
)

func SumValidExpenses(amounts []int) int {
\tvar wg sync.WaitGroup
\tch := make(chan int, len(amounts))
\tfor _, a := range amounts {
\t\twg.Add(1)
\t\tval := a
\t\tgo func() {
\t\t\tdefer wg.Done()
\t\t\tif val > 0 {
\t\t\t\tch <- val
\t\t\t}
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
\tfmt.Println(SumValidExpenses([]int{20, -5, 30, 0, 10}))
}`,
        hint: {
          fa: 'برای هر عدد با `wg.Add(1)` یه گوروتین بساز که اگه `val > 0` بود بفرسته توی `ch`؛ بعد `wg.Wait()`، `close(ch)` و جمع.',
          en: 'Spawn a worker per item sending `val > 0` into `ch`, then `wg.Wait()`, `close(ch)`, and sum.',
        },
      },
    },
  ],
};
