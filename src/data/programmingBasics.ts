import type {BilingualText} from './languages';

export interface BasicsExercise {
  id: string;
  prompt: BilingualText;
  promptCode?: string;
  sampleInput?: string;
  answerText: BilingualText;
  answerCode?: string;
}

export interface BasicsLesson {
  id: string;
  indexCode: string;
  title: BilingualText;
  shortTitle: BilingualText;
  takeaway: BilingualText;
  explanation: {
    fa: string[];
    en: string[];
  };
  analogy: BilingualText;
  pseudocode: string;
  pythonCode: string;
  sampleInput?: string;
  expectedOutput: string;
  exercises: [BasicsExercise, BasicsExercise];
}

export const BASICS_COPY = {
  fa: {
    kicker: 'قبل از انتخاب زبان',
    heading: 'مبانی برنامه‌نویسی - از اینجا شروع کن',
    badge: 'شروع از صفر',
    intro:
      'اگه تا حالا یه خط هم کد ننوشتی، این ۱۲ درس کوتاه همه‌چیزهای پایه رو قدم‌به‌قدم و به زبون ساده برات روشن می‌کنه.',
    previewNote: '۱۲ درس کامل مبانی',
    startReading: 'شروع خواندن درس‌ها',
    closeLessons: 'بستن درس‌ها',
    lessonLabel: 'درس',
    explanationLabel: 'توضیح ساده',
    analogyLabel: 'مثال روزمره',
    pseudocodeLabel: 'شبه‌کد (ترتیب کار به زبون ساده)',
    pythonLabel: 'مثال پایتون',
    sampleInputLabel: 'ورودی نمونه',
    outputLabel: 'خروجی',
    exercisesLabel: 'تمرین‌ها',
    exercisePrefix: 'تمرین',
    showAnswer: 'نمایش جواب',
    hideAnswer: 'پنهان کردن جواب',
    prevLesson: 'درس قبلی',
    nextLesson: 'درس بعدی',
    nextStepsTitle: 'حالا وقت انتخاب زبانه',
    nextStepsBody:
      'الان با دستورها، متغیرها، داده‌ها، شرط، حلقه، لیست، تابع و دیباگ کردن آشنا شدی. مرحله بعد اینه که یه مسیر یا دوره زبان برداری و پروژه‌های واقعی بسازی.',
    goToPaths: 'انتخاب مسیر یادگیری',
    goToLanguages: 'همه دوره‌های زبان',
    liveCoursesLabel: 'دوره‌های آماده همین الان:',
    furtherReadingLabel: 'مطالعه بیشتر:',
    furtherReadingLink: 'آموزش مبانی برنامه‌نویسی در W3Schools',
  },
  en: {
    kicker: 'before choosing a language',
    heading: 'Programming Basics - Start Here',
    badge: 'NO PREREQ',
    intro:
      'never written a line of code? walk through these 12 short lessons step by step before picking a language.',
    previewNote: '12 core fundamentals lessons',
    startReading: 'start reading lessons',
    closeLessons: 'close lessons',
    lessonLabel: 'lesson',
    explanationLabel: 'plain explanation',
    analogyLabel: 'everyday analogy',
    pseudocodeLabel: 'pseudocode',
    pythonLabel: 'python example',
    sampleInputLabel: 'sample input',
    outputLabel: 'output',
    exercisesLabel: 'exercises',
    exercisePrefix: 'exercise',
    showAnswer: 'show answer',
    hideAnswer: 'hide answer',
    prevLesson: 'previous lesson',
    nextLesson: 'next lesson',
    nextStepsTitle: 'ready to pick a language',
    nextStepsBody:
      'you now know instructions, variables, data types, conditions, loops, lists, functions, and debugging. pick a path or dive into a language course next.',
    goToPaths: 'pick your path',
    goToLanguages: 'browse all language courses',
    liveCoursesLabel: 'live courses right now:',
    furtherReadingLabel: 'further reading:',
    furtherReadingLink: 'W3Schools Programming Tutorial',
  },
} as const;

export const BASICS_LESSONS: BasicsLesson[] = [
  {
    id: '1',
    indexCode: '01',
    shortTitle: {
      fa: 'برنامه چیه؟',
      en: 'What is a program?',
    },
    title: {
      fa: 'برنامه چیه؟ (دستور و ترتیب)',
      en: 'What is a Program? (Instructions & Order)',
    },
    takeaway: {
      fa: 'کامپیوتر حدس نمی‌زنه؛ فقط دستورهای دقیق رو خط‌به‌خط از بالا به پایین اجرا می‌کنه.',
      en: 'A computer does not guess; it runs exact instructions one line at a time, top to bottom.',
    },
    explanation: {
      fa: [
        'برنامه یعنی یه لیست از دستورهای روشن که به کامپیوتر میگی به ترتیب انجام بده.',
        'کامپیوتر نمی‌تونه منظور تو رو حدس بزنه یا خودش یه مرحله رو جا بندازه.',
        'همیشه از خط اول شروع می‌کنه و یکی‌یکی میاد پایین؛ پس اگه جای دو تا خط رو عوض کنی، نتیجه هم عوض میشه.',
      ],
      en: [
        'A program is a list of clear instructions you write for a computer to follow.',
        'The computer never guesses what you meant or jumps ahead on its own.',
        'It starts at line 1 and moves down one step at a time, so changing the order changes the outcome.',
      ],
    },
    analogy: {
      fa: 'مثل دم کردن چای می‌مونه: اول آب رو تو کتری جوش میاری، بعد چای خشک رو می‌ریزی تو قوری و آب جوش رو روش می‌ریزی. اگه همه همین کارها رو برعکس انجام بدی، هیچ‌وقت چای درست نمیشه چون ترتیبش غلط بوده.',
      en: 'Think of making tea: first you boil water, then put leaves in a pot, then pour the hot water over them. Doing those exact same actions backward leaves you with cold water and dry leaves.',
    },
    pseudocode: `STEP 1: Boil water in the kettle
STEP 2: Put tea leaves in the pot
STEP 3: Pour hot water over the leaves
STEP 4: Wait 5 minutes`,
    pythonCode: `print("1. Boil water")
print("2. Add tea leaves")
print("3. Pour hot water")
print("4. Tea is ready")`,
    expectedOutput: `1. Boil water
2. Add tea leaves
3. Pour hot water
4. Tea is ready`,
    exercises: [
      {
        id: '1-1',
        prompt: {
          fa: 'این سه تا مرحله برای باز کردن درِ قفل به‌هم ریخته‌ست. ترتیب درستش چیه؟ `A: کلید رو بچرخون` · `B: دستگیره رو پایین بکش` · `C: کلید رو بذار تو قفل`',
          en: 'These three steps to open a locked door are scrambled. What is the right order? `A: Turn the key` · `B: Push the handle down` · `C: Insert the key`',
        },
        answerText: {
          fa: 'ترتیب درست میشه: اول `C` (کلید رو بذار تو قفل)، بعد `A` (کلید رو بچرخون) و آخرش `B` (دستگیره رو پایین بکش).',
          en: 'The right order is `C` (Insert the key), then `A` (Turn the key), then `B` (Push the handle down).',
        },
      },
      {
        id: '1-2',
        prompt: {
          fa: 'این دو خط پایتون چی و به چه ترتیبی چاپ می‌کنن؟ خروجی رو حدس بزن:',
          en: 'What do these two Python lines print, and in what order? Predict the output:',
        },
        promptCode: `print("Second")
print("First")`,
        answerText: {
          fa: 'کامپیوتر معنی کلمه‌ها رو نمی‌فهمه، فقط از خط ۱ به خط ۲ میره؛ پس اول `Second` چاپ میشه و خط بعدی `First`.',
          en: 'Python does not read the meaning of the words—it runs line 1 before line 2, so it prints `Second` first and `First` second.',
        },
        answerCode: `Second
First`,
      },
    ],
  },
  {
    id: '2',
    indexCode: '02',
    shortTitle: {
      fa: 'نمایش خروجی',
      en: 'Showing output',
    },
    title: {
      fa: 'نمایش خروجی (print)',
      en: 'Showing Output (print)',
    },
    takeaway: {
      fa: 'برنامه تا چیزی چاپ نکنه نتیجه‌ش دیده نمیشه؛ تو پایتون دستور `print()` متن یا عدد رو رو صفحه نشون میده.',
      en: 'Work inside a program stays invisible until you show it; in Python, `print()` writes a line to the screen.',
    },
    explanation: {
      fa: [
        'کامپیوتر می‌تونه تو پس‌زمینه کلی محاسبه انجام بده، ولی تا نگی نشون بده چیزی رو صفحه نمیاد.',
        'توی پایتون هر چی داخل `print()` بذاری توی خروجی چاپ میشه.',
        'متن معمولی رو باید داخل علامت نقل‌قول (`"..."`) بذاری؛ ولی عدد و حساب‌کتاب رو بدون نقل‌قول می‌نویسی تا پایتون حسابش کنه.',
      ],
      en: [
        'A computer can do work silently, but nothing shows up for the user until you ask for output.',
        'In Python, whatever you put inside `print()` gets displayed as a line on screen.',
        'Wrap plain text in quotes (`"..."`), and leave numbers unquoted when you want Python to compute them.',
      ],
    },
    analogy: {
      fa: 'مثل صندوق فروشگاه و دستگاه چاپ فیشه: همه جمع‌زدن‌ها داخل دستگاه انجام میشه، ولی مشتری فقط همون خط‌هایی رو می‌بینه که روی کاغذ فیش چاپ میشن.',
      en: 'Think of a cash register receipt: all the internal adding happens inside the machine, and you only see the lines that get printed onto the paper slip.',
    },
    pseudocode: `SHOW "Receipt total:"
SHOW 15000 + 5000
SHOW "Paid"`,
    pythonCode: `print("Receipt total:")
print(15000 + 5000)
print("Paid")`,
    expectedOutput: `Receipt total:
20000
Paid`,
    exercises: [
      {
        id: '2-1',
        prompt: {
          fa: 'دو خط پایتون بنویس که خط اول اسم `Sara` رو چاپ کنه و خط دوم حاصل جمع `7 + 8` رو حساب کنه و نشون بده.',
          en: 'Write two Python lines: the first prints `"Sara"`, and the second computes and prints `7 + 8`.',
        },
        answerText: {
          fa: 'اسم رو داخل کوتیشن می‌ذاریم تا عیناً چاپ بشه، و `7 + 8` رو بدون کوتیشن تا جوابش (`15`) چاپ بشه:',
          en: 'Keep `"Sara"` in quotes so it prints as text, and leave `7 + 8` unquoted so Python prints `15`:',
        },
        answerCode: `print("Sara")
print(7 + 8)`,
      },
      {
        id: '2-2',
        prompt: {
          fa: 'خروجی این دو تا دستور چه فرقی با هم داره؟',
          en: 'How does the output of these two lines differ?',
        },
        promptCode: `print("4 + 4")
print(4 + 4)`,
        answerText: {
          fa: 'خط اول چون داخل کوتیشنه دقیقاً خود متن `4 + 4` رو چاپ می‌کنه؛ خط دوم بدون کوتیشنه، پس حسابش می‌کنه و `8` رو نشون میده.',
          en: 'Line 1 prints the literal text `4 + 4` because of the quotes. Line 2 has no quotes, so Python calculates it and prints `8`.',
        },
        answerCode: `4 + 4
8`,
      },
    ],
  },
  {
    id: '3',
    indexCode: '03',
    shortTitle: {
      fa: 'متغیرها',
      en: 'Variables',
    },
    title: {
      fa: 'متغیرها — نگه داشتن اطلاعات',
      en: 'Variables — Storing Information',
    },
    takeaway: {
      fa: 'متغیر یه اسم مشخص برای نگه داشتن یه داده توی حافظه‌ست تا بعداً بتونی ازش استفاده کنی یا عوضش کنی.',
      en: 'A variable gives a name to a piece of data so your program can reuse or update it later.',
    },
    explanation: {
      fa: [
        'وقتی یه عدد یا متن رو تو برنامه چند بار لازم داری، بهش یه اسم میدی تا گمش نکنی.',
        'به این اسم میگن متغیر؛ با علامت `=` مقدار رو می‌ذاری توش (مثلاً `temp = 18`).',
        'اگه بعداً مقدار عوض شد، کافیه دوباره با `=` مقدار جدید رو به همون اسم بدی.',
      ],
      en: [
        'When you need to remember a number or piece of text across steps, give it a clear name.',
        'That named slot is a variable; use `=` to store a value inside it (for example `temp = 18`).',
        'If the value changes later, assign a new value to the same name with `=`.',
      ],
    },
    analogy: {
      fa: 'مثل شیشه‌های ادویه روی قفسه‌ست که روشون برچسب زدی: یه برچسب `salt`، یه برچسب `tea`. با خوندن اسم برچسب می‌دونی چی توشه و هر وقت بخوای می‌تونی محتوای همون شیشه رو عوض کنی.',
      en: 'Think of labeled jars on a kitchen shelf: one says `salt`, another says `tea`. You grab a jar by its label, and you can refill or replace what is inside without changing the label.',
    },
    pseudocode: `SET city TO "Shiraz"
SET temp TO 18
SHOW city
SHOW temp

SET temp TO 21
SHOW temp`,
    pythonCode: `city = "Shiraz"
temp = 18
print(city)
print(temp)

temp = 21
print(temp)`,
    expectedOutput: `Shiraz
18
21`,
    exercises: [
      {
        id: '3-1',
        prompt: {
          fa: 'دو تا متغیر بساز: `price = 120` و `discount = 20`. بعد باقی‌مونده (`price - discount`) رو با `print()` چاپ کن.',
          en: 'Create two variables, `price = 120` and `discount = 20`, then print `price - discount`.',
        },
        answerText: {
          fa: 'اول هر دو متغیر رو تعریف می‌کنیم و بعد تفریقشون رو چاپ می‌کنیم (خروجی میشه `100`):',
          en: 'Store both numbers in variables, then subtract them inside `print()` to get `100`:',
        },
        answerCode: `price = 120
discount = 20
print(price - discount)`,
      },
      {
        id: '3-2',
        prompt: {
          fa: 'این کد چی چاپ می‌کنه؟ خط‌به‌خط دنبالش کن:',
          en: 'What does this code print? Trace it line by line:',
        },
        promptCode: `score = 10
score = score + 5
print(score)`,
        answerText: {
          fa: 'خط اول `10` رو می‌ذاره تو `score`. خط دوم اول سمت راست (`10 + 5`) رو حساب می‌کنه یعنی `15` و می‌ریزه تو `score`. خط سوم عدد `15` رو چاپ می‌کنه.',
          en: 'Line 1 sets `score` to `10`. Line 2 computes the right side (`10 + 5` = `15`) and stores `15` back into `score`, so line 3 prints `15`.',
        },
        answerCode: `15`,
      },
    ],
  },
  {
    id: '4',
    indexCode: '04',
    shortTitle: {
      fa: 'نوع داده‌ها',
      en: 'Data types',
    },
    title: {
      fa: 'نوع داده‌ها (متن، عدد، درست/غلط)',
      en: 'Data Types (Text, Numbers & Booleans)',
    },
    takeaway: {
      fa: 'هر داده نوع خودش رو داره؛ کامپیوتر با متن، عدد صحیح، عدد اعشاری و مقدار درست/غلط رفتارهای متفاوتی داره.',
      en: 'Every value has a type; text, whole numbers, decimals, and true/false values behave differently.',
    },
    explanation: {
      fa: [
        'توی برنامه‌نویسی ۴ نوع داده پایه رو همه‌جا می‌بینی: متن (`str`)، عدد صحیح (`int`)، عدد اعشاری (`float`) و مقدار منطقی درست/غلط (`bool`).',
        'عدد `5` با متن `"5"` فرق داره: دو تا عدد رو می‌تونی جمع بزنی و `10` بگیری، ولی دو تا متن رو به هم بچسبونی میشه `"55"`.',
        'مقدار منطقی فقط دو حالت داره: `True` (درست) یا `False` (غلط)، و پایه تصمیم‌گیری تو برنامه‌ست.',
      ],
      en: [
        'Four basic types show up everywhere: text (`str`), whole numbers (`int`), decimal numbers (`float`), and booleans (`bool`).',
        'The number `5` is not the same as the text `"5"`: adding two numbers gives `10`, while joining two texts gives `"55"`.',
        'A boolean only ever holds `True` or `False`, and it powers every decision a program makes.',
      ],
    },
    analogy: {
      fa: 'مثل فرم‌های اداریه که هر کادرش یه نوع اطلاعات مشخص می‌خواد: کادر «نام» متن می‌گیره، کادر «سن» عدد صحیح، کادر «وزن» عدد اعشاری و تیک «عضو هست؟» فقط بله یا خیر داره.',
      en: 'Think of a paper form: the Name box expects text, Age expects a whole number, Weight allows a decimal, and a checkbox is simply yes or no.',
    },
    pseudocode: `SET label TO "Notebook"        (text)
SET count TO 3                 (whole number)
SET weight TO 0.45             (decimal number)
SET in_stock TO TRUE           (boolean)
SHOW type of each value`,
    pythonCode: `label = "Notebook"
count = 3
weight = 0.45
in_stock = True

print(type(label).__name__)
print(type(count).__name__)
print(type(weight).__name__)
print(type(in_stock).__name__)`,
    expectedOutput: `str
int
float
bool`,
    exercises: [
      {
        id: '4-1',
        prompt: {
          fa: 'به نظرت خروجی این دو خط پایتون چیه؟',
          en: 'What do these two Python lines output?',
        },
        promptCode: `print("20" + "5")
print(20 + 5)`,
        answerText: {
          fa: 'خط اول چون هر دو متن هستن فقط می‌چسبه به هم و `205` چاپ می‌کنه؛ خط دوم چون عددن جمع میشن و `25` میده.',
          en: 'Line 1 joins two pieces of text to print `205`. Line 2 adds two numbers to print `25`.',
        },
        answerCode: `205
25`,
      },
      {
        id: '4-2',
        prompt: {
          fa: 'نوع هر کدوم از این چهار تا مقدار رو حدس بزن: `"Tehran"`, `42`, `3.14`, `False`',
          en: 'Identify the type of each value: `"Tehran"`, `42`, `3.14`, `False`.',
        },
        answerText: {
          fa: '`"Tehran"` متن (`str`) هست، `42` عدد صحیح (`int`)، `3.14` عدد اعشاری (`float`) و `False` مقدار منطقی (`bool`).',
          en: '`"Tehran"` is `str`, `42` is `int`, `3.14` is `float`, and `False` is `bool`.',
        },
      },
    ],
  },
  {
    id: '5',
    indexCode: '05',
    shortTitle: {
      fa: 'عملگرها و مقایسه',
      en: 'Operators & comparisons',
    },
    title: {
      fa: 'عملگرها و مقایسه مقدارها',
      en: 'Operators & Comparisons',
    },
    takeaway: {
      fa: 'با عملگرهای ریاضی حساب‌کتاب می‌کنی و با عملگرهای مقایسه یه سوال درست/غلط از کامپیوتر می‌پرسی.',
      en: 'Math operators compute new numbers, while comparison operators ask a yes/no question that returns True or False.',
    },
    explanation: {
      fa: [
        'علاوه بر `+` و `-` و `*` و `/`، دو تا عملگر خیلی کاربردی هم هست: `//` (خارج‌قسمت صحیح تقسیم) و `%` (باقی‌مونده تقسیم).',
        'برای مقایسه دو مقدار از `==` (مساوی هست؟)، `!=` (مخالف هست؟)، `>`، `<`، `>=` و `<=` استفاده می‌کنی.',
        'حواست باشه `=` مقدار می‌ذاره توی متغیر، ولی `==` فقط می‌پرسه دو طرف برابرن یا نه.',
      ],
      en: [
        'Alongside `+`, `-`, `*`, and `/`, two handy operators are `//` (whole-number division) and `%` (remainder).',
        'To compare two values, use `==` (equal?), `!=` (not equal?), `>`, `<`, `>=`, and `<=`.',
        'Keep them distinct: single `=` assigns a value, while double `==` checks equality.',
      ],
    },
    analogy: {
      fa: 'عملگر ریاضی مثل ماشین‌حسابه که عدد جدید تحویلت میده؛ عملگر مقایسه مثل ترازوی فروشنده یا متر اندازه گرفتنه که فقط جوابت میده «بله سنگین‌تره» یا «نه برابر نیست».',
      en: 'Math operators act like a calculator producing a number; comparison operators act like a balance scale answering "is this side heavier?" with yes or no.',
    },
    pseudocode: `SHOW 17 DIV 5        (whole groups)
SHOW 17 MOD 5        (leftover)
SHOW 12 >= 10        (comparison)
SHOW 4 == 5          (equality check)`,
    pythonCode: `print(17 // 5)
print(17 % 5)
print(12 >= 10)
print(4 == 5)`,
    expectedOutput: `3
2
True
False`,
    exercises: [
      {
        id: '5-1',
        prompt: {
          fa: 'فرض کن `23` تا کلوچه داری و می‌خوای بذاریشون تو جعبه‌های `4` تایی. با `//` و `%` چاپ کن چند تا جعبه پر میشه و چند تا اضافه میاد.',
          en: 'You have `23` cookies packed into boxes of `4`. Use `//` and `%` to print full boxes and leftovers.',
        },
        answerText: {
          fa: 'حاصل `23 // 4` میشه `5` جعبه کامل و `23 % 4` میشه `3` تا باقی‌مونده:',
          en: '`23 // 4` gives `5` full boxes, and `23 % 4` leaves `3` cookies:',
        },
        answerCode: `print(23 // 4)
print(23 % 4)`,
      },
      {
        id: '5-2',
        prompt: {
          fa: 'خروجی این سه خط چیه؟',
          en: 'What do these three comparisons print?',
        },
        promptCode: `print(9 != 9)
print(15 > 12)
print(8 <= 8)`,
        answerText: {
          fa: 'خط اول `False` (چون ۹ با ۹ برابره)، خط دوم `True` (۱۵ بزرگ‌تر از ۱۲ هست) و خط سوم `True` (۸ کوچک‌تر یا مساوی ۸ هست).',
          en: 'Line 1 is `False` (9 equals 9), line 2 is `True`, and line 3 is `True` (8 is equal to 8).',
        },
        answerCode: `False
True
True`,
      },
    ],
  },
  {
    id: '6',
    indexCode: '06',
    shortTitle: {
      fa: 'ورودی از کاربر',
      en: 'User input',
    },
    title: {
      fa: 'گرفتن ورودی از کاربر (input)',
      en: 'Getting User Input (input)',
    },
    takeaway: {
      fa: 'با `input()` برنامه منتظر جواب کاربر می‌مونه؛ خروجی‌ش همیشه متنه و اگه عدد بخوای باید با `int()` یا `float()` تبدیلش کنی.',
      en: '`input()` pauses to read what the user types as text; wrap it with `int()` or `float()` when you need math.',
    },
    explanation: {
      fa: [
        'تا اینجا همه داده‌ها رو خودمون توی کد نوشته بودیم؛ با `input()` برنامه می‌تونه از کاربر سوال بپرسه.',
        'مقداری که `input()` برمی‌گردونه همیشه از نوع متن (`str`) هست، حتی اگه کاربر عدد `25` رو تایپ کنه.',
        'پس اگه می‌خوای روی ورودی جمع یا ضرب بزنی، اول با `int()` (عدد صحیح) یا `float()` (عدد اعشاری) تبدیلش کن.',
      ],
      en: [
        'So far every value was written directly in code; `input()` lets your program ask the user a question.',
        'Whatever `input()` returns is always text (`str`), even when the user types digits like `25`.',
        'Before doing math with it, convert the text using `int()` (whole number) or `float()` (decimal).',
      ],
    },
    analogy: {
      fa: 'مثل سفارش گرفتن گارسون پای میزه: حرفت رو روی کاغذ یادداشت می‌کنه (متن). بعد صندوق‌دار موقع حساب کردن، اون نوشته رو به عدد تبدیل می‌کنه تا قیمت رو جمع بزنه.',
      en: 'Think of a waiter writing down your order as text on a slip; before adding up the bill, the register turns the written quantity into a real number.',
    },
    pseudocode: `ASK "Your name?" AND STORE IN name
ASK "How many cups?" AND CONVERT TO number IN cups
SHOW "Order for " + name
SHOW cups * 30`,
    pythonCode: `name = input("Your name? ")
cups = int(input("How many cups? "))
print("Order for " + name)
print(cups * 30)`,
    sampleInput: `Mina
3`,
    expectedOutput: `Your name? How many cups? Order for Mina
90`,
    exercises: [
      {
        id: '6-1',
        prompt: {
          fa: 'اگه تو خط دوم کد بالا یادت بره `int()` بذاری و کاربر بنویسه `3`، نتیجه `cups * 30` چی میشه؟',
          en: 'If you forget `int()` in `cups = input(...)` and the user types `3`, what happens with `cups * 3`?',
        },
        answerText: {
          fa: 'چون `cups` هنوز متنه (`"3"`)، پایتون به‌جای ضرب ریاضی، متن `"3"` رو تکرار می‌کنه و خروجی میشه `"333"` نه `9` (و اگه بخوای جمعش کنی خطا میده).',
          en: 'Because `cups` is still text (`"3"`), Python repeats the string instead of multiplying numbers—giving `"333"` instead of `9`.',
        },
      },
      {
        id: '6-2',
        prompt: {
          fa: 'یه برنامه ۳ خطی بنویس که سن کاربر رو بگیره و سنش تو سال آینده رو چاپ کنه (ورودی نمونه: `20`).',
          en: 'Write a 3-line program that asks for the user age and prints their age next year (sample input: `20`).',
        },
        sampleInput: `20`,
        answerText: {
          fa: 'ورودی رو با `int()` به عدد تبدیل می‌کنیم و با `1` جمع می‌زنیم (برای ورودی `20` خروجی `21` میشه):',
          en: 'Convert the input text with `int()`, add `1`, and print the result (`21` for input `20`):',
        },
        answerCode: `age = int(input())
next_age = age + 1
print(next_age)`,
      },
    ],
  },
  {
    id: '7',
    indexCode: '07',
    shortTitle: {
      fa: 'شرط و تصمیم',
      en: 'Conditions (if/else)',
    },
    title: {
      fa: 'شرط‌ها و تصمیم‌گیری (if / elif / else)',
      en: 'Conditions & Decisions (if / elif / else)',
    },
    takeaway: {
      fa: 'با `if` و `elif` و `else` برنامه بسته به شرایط فقط یکی از مسیرها رو انتخاب و اجرا می‌کنه.',
      en: 'With `if`, `elif`, and `else`, a program checks a condition and runs only the matching branch.',
    },
    explanation: {
      fa: [
        'همه برنامه‌ها نباید همیشه دقیقاً یه کار رو بکنن؛ خیلی وقت‌ها باید بر اساس یه شرط تصمیم بگیرن.',
        'پایتون شرط‌ها رو از بالا به پایین چک می‌کنه و اولین شرطی که `True` باشه، فقط همون بلوک تورفته‌ش (با فاصله) اجرا میشه.',
        '`else` آخر کار برای وقتیه که هیچ‌کدوم از شرط‌های بالا برقرار نبودن.',
      ],
      en: [
        'Programs rarely follow one fixed path; they often branch based on a condition.',
        'Python tests `if` and `elif` from top to bottom and runs only the indented block of the first `True` condition.',
        '`else` acts as the fallback when none of the earlier checks matched.',
      ],
    },
    analogy: {
      fa: 'مثل بیرون رفتن از خونه‌ست: نگاه به هوا می‌کنی. اگه بارون میاد چتر برمی‌داری، وگرنه اگه سرده کاپشن می‌پوشی، در غیر این صورت بدون هیچ‌کدوم میری بیرون.',
      en: 'Think of stepping outside: if it is raining grab an umbrella; otherwise if it is cold wear a jacket; otherwise just head out as you are.',
    },
    pseudocode: `SET battery TO 15
IF battery <= 10 THEN
  SHOW "Charge now"
ELSE IF battery <= 25 THEN
  SHOW "Battery low"
ELSE
  SHOW "Battery ok"`,
    pythonCode: `battery = 15

if battery <= 10:
    print("Charge now")
elif battery <= 25:
    print("Battery low")
else:
    print("Battery ok")`,
    expectedOutput: `Battery low`,
    exercises: [
      {
        id: '7-1',
        prompt: {
          fa: 'تو مثال بالا اگه `battery = 8` باشه، چرا فقط `Charge now` چاپ میشه و `Battery low` چاپ نمیشه؟',
          en: 'In the example above, when `battery = 8`, why does it print only `Charge now` and not `Battery low`?',
        },
        answerText: {
          fa: 'چون `if / elif / else` فقط اولین شرط درست رو اجرا می‌کنه و بقیه شاخه‌ها رو رد می‌کنه؛ حتی اگه شرط بعدی هم درست باشه.',
          en: 'Because an `if / elif / else` chain stops at the first matching branch and skips the rest.',
        },
      },
      {
        id: '7-2',
        prompt: {
          fa: 'خروجی این کد رو حدس بزن:',
          en: 'Predict what this code prints:',
        },
        promptCode: `grade = 14
if grade >= 10:
    print("Pass")
else:
    print("Retry")`,
        answerText: {
          fa: 'چون `14 >= 10` درسته (`True`)، فقط شاخه `if` اجرا میشه و `Pass` چاپ میشه.',
          en: 'Since `14 >= 10` is `True`, Python takes the `if` branch and prints `Pass`.',
        },
        answerCode: `Pass`,
      },
    ],
  },
  {
    id: '8',
    indexCode: '08',
    shortTitle: {
      fa: 'منطق ترکیبی',
      en: 'Combining logic',
    },
    title: {
      fa: 'ترکیب شرط‌ها (and / or / not)',
      en: 'Combining Logic (and / or / not)',
    },
    takeaway: {
      fa: 'با `and` هر دو شرط باید درست باشن، با `or` یکی کافیه، و `not` نتیجه درست/غلط رو برعکس می‌کنه.',
      en: '`and` requires both checks to be True, `or` needs just one, and `not` flips True to False (or back).',
    },
    explanation: {
      fa: [
        'گاهی یه تصمیم به دو یا چند شرط همزمان بستگی داره؛ به‌جای تو در تو کردن `if`ها می‌تونی ترکیبشون کنی با `and` و `or`.',
        'عبارت `A and B` فقط وقتی `True` هست که هم `A` درست باشه و هم `B`.',
        'عبارت `A or B` کافیه حداقل یکی‌شون درست باشه؛ `not A` هم دقیقاً برعکسش رو میده.',
      ],
      en: [
        'When a rule depends on multiple checks at once, combine them cleanly with `and`, `or`, and `not`.',
        '`A and B` is `True` only when both `A` and `B` are `True`.',
        '`A or B` is `True` if at least one side is `True`, while `not A` reverses the result.',
      ],
    },
    analogy: {
      fa: 'برای سوار شدن به ترن هوایی قدت باید بلند باشه `and` بلیط داشته باشی. برای پرداخت توی مغازه کارت بانکی داشته باشی `or` پول نقد کافیه. و `not` مثل اینه که ببینی مغازه بسته نیست.',
      en: 'Boarding a flight requires a ticket `and` an ID. Paying for coffee works with a card `or` cash. Checking `not closed` simply asks whether the shop is still open.',
    },
    pseudocode: `SET has_ticket TO TRUE
SET has_id TO FALSE
SET can_enter TO has_ticket AND has_id
SHOW can_enter
SHOW has_ticket OR has_id
SHOW NOT has_id`,
    pythonCode: `has_ticket = True
has_id = False

print(has_ticket and has_id)
print(has_ticket or has_id)
print(not has_id)`,
    expectedOutput: `False
True
True`,
    exercises: [
      {
        id: '8-1',
        prompt: {
          fa: 'این شرط کی `True` میشه؟ `age >= 18 and has_card`',
          en: 'When does `age >= 18 and has_card` evaluate to `True`?',
        },
        answerText: {
          fa: 'فقط وقتی هم سن `18` یا بیشتر باشه و هم `has_card` مقدارش `True` باشه. اگه یکی‌شون غلط باشه کلش `False` میشه.',
          en: 'Only when `age` is at least `18` AND `has_card` is `True`. If either fails, the whole check is `False`.',
        },
      },
      {
        id: '8-2',
        prompt: {
          fa: 'خروجی این کد چیه؟',
          en: 'What does this snippet print?',
        },
        promptCode: `is_weekend = True
is_raining = False
print(is_weekend and not is_raining)`,
        answerText: {
          fa: '`not is_raining` میشه `True`، پس `True and True` در نهایت `True` چاپ می‌کنه.',
          en: '`not is_raining` turns `False` into `True`, so `True and True` prints `True`.',
        },
        answerCode: `True`,
      },
    ],
  },
  {
    id: '9',
    indexCode: '09',
    shortTitle: {
      fa: 'حلقه‌ها و تکرار',
      en: 'Loops',
    },
    title: {
      fa: 'حلقه‌ها و تکرار (for و while)',
      en: 'Loops & Repetition (for & while)',
    },
    takeaway: {
      fa: 'به‌جای کپی کردن یه دستور ده بار، از حلقه استفاده می‌کنی: `for` وقتی تعداد تکرار معلومه و `while` تا وقتی یه شرط برقراره.',
      en: 'Use loops instead of repeating lines: `for` runs a known number of times, and `while` runs until a condition turns False.',
    },
    explanation: {
      fa: [
        'کامپیوتر تو تکرار کردن کارهای یکسان خیلی سریعه و خسته نمیشه.',
        'حلقه `for` با `range(1, 4)` دقیقاً برای عددهای `1`، `2` و `3` اجرا میشه (خود عدد آخر یعنی `4` حساب نمیشه).',
        'حلقه `while` تا وقتی شرطش درسته می‌چرخه؛ پس حتماً داخلش یه چیزی رو تغییر بده تا یه جایی تموم بشه و گیر نکنه.',
      ],
      en: [
        'Computers shine at repeating the same task without getting tired or sloppy.',
        '`for n in range(1, 4)` runs for `1`, `2`, and `3` (the stop value `4` is excluded).',
        '`while` keeps repeating as long as its condition stays `True`, so always update the counter inside it.',
      ],
    },
    analogy: {
      fa: 'حلقه `for` مثل اینه که بگی «دقیقاً ۵ دور دورِ پارک بدو». حلقه `while` مثل اینه که بگی «تا وقتی گوشیت زیر ۸۰ درصد شارژ داره تو شارژر بمونه».',
      en: 'A `for` loop is like doing exactly 5 laps around a track. A `while` loop is like keeping a phone plugged in until the battery reaches 80%.',
    },
    pseudocode: `REPEAT n FROM 1 TO 3
  SHOW "Lap " + n

SET count TO 3
WHILE count > 0
  SHOW count
  DECREASE count BY 1`,
    pythonCode: `for lap in range(1, 4):
    print("Lap", lap)

count = 3
while count > 0:
    print(count)
    count = count - 1`,
    expectedOutput: `Lap 1
Lap 2
Lap 3
3
2
1`,
    exercises: [
      {
        id: '9-1',
        prompt: {
          fa: 'این حلقه `for` چند بار کلمه `Hi` رو چاپ می‌کنه؟',
          en: 'How many times does this loop print `Hi`?',
        },
        promptCode: `for i in range(4):
    print("Hi")`,
        answerText: {
          fa: 'دقیقاً `4` بار (`i` مقدارهای `0`، `1`، `2` و `3` رو می‌گیره).',
          en: 'It prints `Hi` exactly `4` times (for `i` values `0`, `1`, `2`, and `3`).',
        },
        answerCode: `Hi
Hi
Hi
Hi`,
      },
      {
        id: '9-2',
        prompt: {
          fa: 'خروجی این حلقه `while` چیه؟',
          en: 'What does this `while` loop print?',
        },
        promptCode: `step = 2
while step <= 6:
    print(step)
    step = step + 2`,
        answerText: {
          fa: 'از `2` شروع می‌کنه و هر بار دوتا اضافه می‌کنه تا وقتی `step <= 6` برقراره؛ پس `2`، `4` و `6` چاپ میشه.',
          en: 'It starts at `2` and adds `2` each round while `step <= 6`, printing `2`, `4`, and `6`.',
        },
        answerCode: `2
4
6`,
      },
    ],
  },
  {
    id: '10',
    indexCode: '10',
    shortTitle: {
      fa: 'لیست‌ها',
      en: 'Lists',
    },
    title: {
      fa: 'لیست‌ها — چند مقدار توی یه جا',
      en: 'Lists — Storing Multiple Values',
    },
    takeaway: {
      fa: 'لیست مجموعه‌ای مرتب از مقدارهاست؛ شمارش خونه‌هاش از `0` شروع میشه و با حلقه می‌تونی همه‌شون رو یکی‌یکی بخونی.',
      en: 'A list holds an ordered sequence of values under one name; indexing starts at `0`, and loops walk through every item.',
    },
    explanation: {
      fa: [
        'اگه ۱۰ تا اسم یا قیمت داشته باشی، ساختن ۱۰ تا متغیر جدا خیلی شلوغ و سخته.',
        'با کروشه `[]` همه رو تو یه لیست نگه می‌داری، با `.append()` مورد جدید اضافه می‌کنی و با `len()` تعدادشون رو می‌گیری.',
        'توی بیشتر زبان‌ها از جمله پایتون، اولین خونه لیست شماره `0` هست، نه `1`.',
      ],
      en: [
        'When you have ten prices or names, ten separate variables become messy fast.',
        'Put them in a list with square brackets `[]`, add new items with `.append()`, and get the count with `len()`.',
        'In Python and most languages, the first item sits at index `0`, not `1`.',
      ],
    },
    analogy: {
      fa: 'مثل لیست خرید روی کاغذ می‌مونه: همه اقلام زیر یک عنوان مرتب ردیف شدن، هر وقت چیز جدید یادت اومد آخرش اضافه می‌کنی و به ترتیب خط‌ها می‌خونی.',
      en: 'Think of a grocery list on a fridge: all items stay grouped in order under one heading, you append new ones at the bottom, and scan them top to bottom.',
    },
    pseudocode: `SET items TO ["bread", "tea", "dates"]
ADD "milk" TO items
SHOW items[0]
SHOW LENGTH OF items
FOR EACH item IN items
  SHOW item`,
    pythonCode: `items = ["bread", "tea", "dates"]
items.append("milk")
print(items[0])
print(len(items))

for item in items:
    print(item)`,
    expectedOutput: `bread
4
bread
tea
dates
milk`,
    exercises: [
      {
        id: '10-1',
        prompt: {
          fa: 'این دو خط چی چاپ می‌کنن؟',
          en: 'What do these two lines print?',
        },
        promptCode: `colors = ["red", "bone", "black"]
print(colors[1])`,
        answerText: {
          fa: 'چون شماره‌گذاری از `0` شروع میشه، `colors[0]` میشه `"red"` و `colors[1]` میشه `"bone"`.',
          en: 'Indexing starts at `0`, so `colors[0]` is `"red"` and `colors[1]` prints `"bone"`.',
        },
        answerCode: `bone`,
      },
      {
        id: '10-2',
        prompt: {
          fa: 'یه لیست با عددهای `[5, 10, 15]` بساز، عدد `20` رو بهش اضافه کن و طول نهایی لیست رو چاپ کن.',
          en: 'Start with `[5, 10, 15]`, append `20`, and print the final length of the list.',
        },
        answerText: {
          fa: 'با `.append(20)` چهارمین عنصر اضافه میشه و `len(nums)` عدد `4` رو چاپ می‌کنه:',
          en: '`.append(20)` adds a fourth item, so `len(nums)` prints `4`:',
        },
        answerCode: `nums = [5, 10, 15]
nums.append(20)
print(len(nums))`,
      },
    ],
  },
  {
    id: '11',
    indexCode: '11',
    shortTitle: {
      fa: 'توابع',
      en: 'Functions',
    },
    title: {
      fa: 'توابع — بسته‌بندی دستورها (def)',
      en: 'Functions — Reusable Blocks (def)',
    },
    takeaway: {
      fa: 'تابع یه کار مشخص رو با یه اسم بسته‌بندی می‌کنه تا هر بار لازم شد فقط صداش بزنی، ورودی بدی و جواب (`return`) بگیری.',
      en: 'A function wraps a named task so you can call it anywhere, pass in inputs, and get a result back with `return`.',
    },
    explanation: {
      fa: [
        'وقتی یه محاسبه یا کار مشخص رو چند جای برنامه لازم داری، یک‌بار داخل یه تابع می‌نویسیش.',
        'با کلمه `def` تابع رو تعریف می‌کنی؛ متغیرهای داخل پرانتز ورودی‌هاش (پارامترهاش) هستن.',
        'دستور `return` جواب رو برمی‌گردونه به جایی که تابع صدا زده شده تا بشه تو متغیر گذاشت یا چاپش کرد.',
      ],
      en: [
        'Whenever the same calculation appears in multiple places, write it once inside a function.',
        'Define it with `def`; the names inside parentheses are the inputs it accepts.',
        '`return` sends the computed answer back to whoever called the function.',
      ],
    },
    analogy: {
      fa: 'مثل دکمه‌های مایکروویو یا دستگاه قهوه‌سازه: لازم نیست هر بار همه تنظیمات حرارت و زمان رو دستی وارد کنی؛ فقط دکمه مشخصش رو می‌زنی و خروجی آماده رو تحویل می‌گیری.',
      en: 'Think of a coffee machine button: instead of dialing water temperature and pressure every morning, you press one labeled button and get your cup back.',
    },
    pseudocode: `DEFINE apply_tax(amount, rate)
  RETURN amount + (amount * rate)

SET total TO CALL apply_tax(100, 0.1)
SHOW total`,
    pythonCode: `def apply_tax(amount, rate):
    return amount + (amount * rate)

total = apply_tax(100, 0.1)
print(total)
print(apply_tax(200, 0.05))`,
    expectedOutput: `110.0
210.0`,
    exercises: [
      {
        id: '11-1',
        prompt: {
          fa: 'تابعی به اسم `double(n)` بنویس که یه عدد بگیره و دو برابرش رو با `return` برگردونه؛ بعد `print(double(7))` رو صدا بزن.',
          en: 'Write a function `double(n)` that returns twice its input, then print `double(7)`.',
        },
        answerText: {
          fa: 'با `return n * 2` عدد دو برابر برگردونده میشه و خروجی `14` میشه:',
          en: '`return n * 2` hands back double the input, printing `14`:',
        },
        answerCode: `def double(n):
    return n * 2

print(double(7))`,
      },
      {
        id: '11-2',
        prompt: {
          fa: 'خروجی این کد چیه؟',
          en: 'What does this function call print?',
        },
        promptCode: `def greet(name):
    return "Salam, " + name

print(greet("Reza"))`,
        answerText: {
          fa: 'تابع متن `"Salam, "` رو به `"Reza"` می‌چسبونه و برمی‌گردونه؛ پس `Salam, Reza` چاپ میشه.',
          en: 'The function concatenates `"Salam, "` with `"Reza"` and returns `Salam, Reza`.',
        },
        answerCode: `Salam, Reza`,
      },
    ],
  },
  {
    id: '12',
    indexCode: '12',
    shortTitle: {
      fa: 'خطاها و دیباگ',
      en: 'Errors & debugging',
    },
    title: {
      fa: 'خطاها و دیباگ کردن — پیدا کردن مشکل',
      en: 'Errors & Debugging — Finding Bugs',
    },
    takeaway: {
      fa: 'خطا یعنی کامپیوتر دقیقاً داره میگه کجا گیر کرده؛ با خوندن خط و پیام آخر، خیلی سریع اصل مشکل رو پیدا می‌کنی.',
      en: 'An error is a clue, not a failure; read the line number and the final message first to pinpoint the real cause.',
    },
    explanation: {
      fa: [
        'سه جور خطای اصلی داریم: خطای نگارشی (`SyntaxError` مثل جا انداختن پرانتز)، خطای حین اجرا (مثل تقسیم بر صفر یا نوع اشتباه) و خطای منطقی (کد اجرا میشه ولی جواب غلطه).',
        'موقع دیدن پیام خطا نترس؛ مستقیم برو خط آخر که نوع خطا و دلیلش نوشته شده، بعد شماره خط رو چک کن.',
        'برای خطای منطقی، بهترین روش ساده اینه که وسط برنامه چند تا `print()` بذاری تا ببینی مقدار متغیرها کجا با انتظارت فرق کرده.',
      ],
      en: [
        'Most bugs fall into three groups: syntax errors (missing quotes or parens), runtime errors (dividing by zero or mixing types), and logic bugs (runs fine, wrong answer).',
        'When reading an error message, start at the bottom line for the error type, then look at the reported line number.',
        'For logic bugs, insert temporary `print()` checks to see where a variable stopped matching what you expected.',
      ],
    },
    analogy: {
      fa: 'مثل وقتی چراغ اتاق روشن نمیشه: به‌جای اینکه همه سیم‌ها رو بِکَنی، مرحله‌به‌مرحله چک می‌کنی — برق ساختمون وصله؟ کلید زده شده؟ لامپ نسوخته؟ دیباگ هم دقیقاً همینه.',
      en: 'Think of troubleshooting a lamp that will not turn on: you check one link at a time—is the outlet powered, is the switch on, is the bulb working?',
    },
    pseudocode: `SET total TO 0
SET scores TO [12, 16, 20]
FOR EACH s IN scores
  ADD s TO total
SET average TO total / LENGTH OF scores
SHOW "sum =", total
SHOW "avg =", average`,
    pythonCode: `scores = [12, 16, 20]
total = 0

for s in scores:
    total = total + s

average = total / len(scores)
print("sum:", total)
print("avg:", average)`,
    expectedOutput: `sum: 48
avg: 16.0`,
    exercises: [
      {
        id: '12-1',
        prompt: {
          fa: 'تو این کد یه خطای منطقی هست و معدل رو غلط حساب می‌کنه. مشکلش کجاست؟',
          en: 'This snippet runs without crashing, but prints the wrong average. Spot the logic bug:',
        },
        promptCode: `a = 10
b = 20
print(a + b / 2)`,
        answerText: {
          fa: 'تقسیم اولویت بالاتری از جمع داره؛ پس اول `20 / 2` میشه `10` و بعد با `10` جمع میشه (`20`). باید پرانتز بذاری: `print((a + b) / 2)` تا درست `15.0` بده.',
          en: 'Division runs before addition, so `b / 2` runs first (`10 + 10 = 20`). Wrap the sum in parentheses: `print((a + b) / 2)` to get `15.0`.',
        },
        answerCode: `a = 10
b = 20
print((a + b) / 2)`,
      },
      {
        id: '12-2',
        prompt: {
          fa: 'این خط چه نوع خطایی میده؟ `print("Count: " + 5)`',
          en: 'What goes wrong when you run `print("Count: " + 5)`?',
        },
        answerText: {
          fa: 'خطای حین اجرا (`TypeError`) میده چون نمی‌تونی متن `"Count: "` رو مستقیم با عدد `5` جمع بزنی. راه‌حل اینه که عدد رو با `str(5)` متن کنی یا با کاما بنویسی: `print("Count:", 5)`.',
          en: 'It raises a `TypeError` because Python cannot add text and a number directly. Use `print("Count:", 5)` or convert with `str(5)`.',
        },
        answerCode: `print("Count:", 5)`,
      },
    ],
  },
];

export const W3SCHOOLS_PROGRAMMING_URL =
  'https://www.w3schools.com/programming/index.php';
