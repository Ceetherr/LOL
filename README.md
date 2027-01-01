<div align="center">

# LOL — Learn Out Loud

**Free, ad-free, bilingual (فارسی / English) programming courses that run in your browser.**

[**Start learning →**](https://lolelol.vercel.app)

[![Site](https://img.shields.io/badge/live-lolelol.vercel.app-111111)](https://lolelol.vercel.app)
![Languages](https://img.shields.io/badge/UI-فارسی%20%7C%20English-111111)
![Built with](https://img.shields.io/badge/React%20%2B%20Vite-111111)

[English](#english) · [فارسی](#farsi)

</div>

<a id="english"></a>

## Why

Good programming material in Persian is often a stiff translation, hidden behind a sign-up, or just theory. LOL is written in friendly everyday Persian, with English next to it, and lets you run code while you read. No account, no ads.

## Courses

| Course | What you get | Link |
|---|---|---|
| **JavaScript** | 73 lessons in 12 chapters, runnable examples, auto-checked exercises, real DOM practice | [lol-js.vercel.app](https://lol-js.vercel.app) |
| **Go** | 53 lessons in 10 chapters, playground, debug lab, mini projects | [go-lol.vercel.app](https://go-lol.vercel.app) |
| **Blood** (beta) | An introduction to the young [Blood](https://blood-lang.org) language, with guided steps | [lol-blood.vercel.app](https://lol-blood.vercel.app) |
| **Programming basics** | Start here if you have never written code | [lolelol.vercel.app](https://lolelol.vercel.app) |

Planned: TypeScript, Python, SQL, Rust, C++.

## How code runs

- **JavaScript:** your browser's own engine, isolated from the page.
- **Go:** the official Go Playground compiler, with a built-in learning simulator as a fallback.
- **Blood:** an educational simulator, not the official compiler.

## Project layout

```
.        the hub (course directory and programming basics)
JS/      JavaScript course
Go/      Go course
blood/   Blood course
```

Each folder is its own Vite + React + TypeScript app.

## Run locally

```bash
git clone https://github.com/Ceetherr/LOL..git lol
cd lol            # or: cd lol/JS, lol/Go, lol/blood
npm install --legacy-peer-deps
npx vite
```

## Contributing

Found a typo, an unclear sentence or a wrong example? [Open an issue](https://github.com/Ceetherr/LOL./issues). Persian wording fixes are especially welcome.

If LOL helped you, a ⭐ helps other learners find it.

---

<a id="farsi"></a>

<div dir="rtl">

## چرا LOL؟

منابع خوب برنامه‌نویسی به فارسی خیلی وقت‌ها یه ترجمهٔ خشکن، پشت ثبت‌نام قایم شدن یا فقط تئوری دارن. متن‌های LOL به فارسیِ خودمونی و مرتب نوشته شدن، نسخهٔ انگلیسی هم کنارشونه و می‌تونی همون‌جا که می‌خونی کد اجرا کنی. نه حساب کاربری می‌خواد، نه تبلیغ داره.

## دوره‌ها

| دوره | چی توشه | لینک |
|---|---|---|
| **JavaScript** | ۷۳ درس توی ۱۲ فصل، مثال‌های قابل اجرا، تمرین با بررسی خودکار و تمرین واقعی DOM | [lol-js.vercel.app](https://lol-js.vercel.app) |
| **Go** | ۵۳ درس توی ۱۰ فصل، پلی‌گراند، آزمایشگاه دیباگ و مینی‌پروژه | [go-lol.vercel.app](https://go-lol.vercel.app) |
| **Blood** (آزمایشی) | آشنایی با زبان تازه‌کار [Blood](https://blood-lang.org)، با راهنمای قدم‌به‌قدم | [lol-blood.vercel.app](https://lol-blood.vercel.app) |
| **مبانی برنامه‌نویسی** | اگه تا حالا کد ننوشتی، از این‌جا شروع کن | [lolelol.vercel.app](https://lolelol.vercel.app) |

دوره‌های توی برنامه: TypeScript، Python، SQL، Rust و ++C.

## کدها چطور اجرا می‌شن؟

- **JavaScript:** با موتور خود مرورگرت و جدا از صفحهٔ سایت.
- **Go:** با کامپایلر رسمی Go Playground. اگه در دسترس نباشه، شبیه‌ساز آموزشی خود سایت اجراش می‌کنه.
- **Blood:** با یه شبیه‌ساز آموزشی، نه کامپایلر رسمی.

## ساختار پروژه

</div>

```
.        the hub (course directory and programming basics)
JS/      JavaScript course
Go/      Go course
blood/   Blood course
```

<div dir="rtl">

پوشهٔ اصلی سایت مرجعه و هر کدوم از بقیهٔ پوشه‌ها یه اپ جدا با Vite، React و TypeScript هستن.

## اجرا روی سیستم خودت

</div>

```bash
git clone https://github.com/Ceetherr/LOL..git lol
cd lol            # or: cd lol/JS, lol/Go, lol/blood
npm install --legacy-peer-deps
npx vite
```

<div dir="rtl">

## مشارکت

غلط تایپی، جملهٔ نامفهوم یا مثال اشتباهی دیدی؟ [یه issue باز کن](https://github.com/Ceetherr/LOL./issues). مخصوصاً از پیشنهاد برای بهتر شدن متن‌های فارسی خیلی استقبال می‌شه.

اگه LOL به دردت خورد، یه ⭐ کمک می‌کنه بقیه هم پیداش کنن.

</div>
