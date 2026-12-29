export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface LineWalkthrough {
  line: string;
  meaning: string;
}

export interface QuickQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface BloodLesson {
  id: string;
  number: string;
  chapter: 1 | 2 | 3 | 4 | 5 | 6;
  chapterTitle: string;
  title: string;
  shortTitle: string;
  duration: string;
  concept: string;
  explanation: string[];
  glossary: GlossaryItem[];
  walkthrough: LineWalkthrough[];
  quiz: QuickQuiz;
  keyTakeaway: string;
  task: string;
  starterCode: string;
  solutionCode: string;
  hint: string;
  mode: 'run' | 'test';
  verify: (stdout: string[], ok: boolean, code: string) => { passed: boolean; feedback: string };
}

export const CHAPTERS = [
  { id: 1 as const, title: 'Chapter 1: Absolute Basics', subtitle: 'Your first program, boxes, decisions, and loops' },
  { id: 2 as const, title: 'Chapter 2: Building Blocks', subtitle: 'Reusable recipes, grouped data, and safe choices' },
  { id: 3 as const, title: 'Chapter 3: Blood Superpowers', subtitle: 'Explicit permissions, safe errors, and mock-free tests' },
  { id: 4 as const, title: 'Chapter 4: Real-World Foundations', subtitle: 'Lists, while loops, data modeling, and ownership without GC' },
  { id: 5 as const, title: 'Chapter 5: Deep Language Mastery', subtitle: 'Payload enums, error contracts, parsing, recursion, and nested data' },
  { id: 6 as const, title: 'Chapter 6: Production Architecture', subtitle: 'FakeClock, Loopback HTTP, MemEnv, capability composition, and capstone' },
];

export const PLAIN_ERROR_TRANSLATOR: Record<string, string> = {
  E0101: 'This function uses an outside tool (like files or the clock), so Blood asks you to list that permission in `needs { ... }`.',
  E0204: 'You checked only some states of your enum. Blood wants you to handle every single one so nothing slips through.',
  E0312: 'This step can fail (for example, a file might be missing). Use `??` to give a safe backup value, or add `fails { ... }`.',
  E0408: 'Your test runs code that needs a tool, but you forgot to hand it a practice version inside `provide { ... }`.',
  E0501: 'A bracket like `{` or `(` was opened without its matching closing partner (or closed twice).',
  E0502: 'A piece of text started with `"` and forgot its ending `"` on the same line.',
  E0602: 'You put the wrong kind of value somewhere (like text where a whole number was promised).',
  W0104: 'You marked this box as changeable (`mut`), but never actually changed it. You can safely remove `mut`.',
};

export const BLOOD_LESSONS: BloodLesson[] = [
  // ================= CHAPTER 1: ABSOLUTE BASICS =================
  {
    id: 'first-line',
    number: '01',
    chapter: 1,
    chapterTitle: 'Absolute Basics',
    title: 'Your very first program',
    shortTitle: 'First line',
    duration: '2 min',
    concept: 'Running code',
    explanation: [
      'A program is just a short list of instructions the computer follows from top to bottom. You do not need to memorize anything before trying it.',
      'In Blood, every runnable program starts inside `fn main()`. Whatever you put inside `println("...")` shows up on the screen in the output box below.',
    ],
    glossary: [
      { term: 'fn main()', meaning: 'The starting door of your program. The computer always runs what is inside these curly braces first.' },
      { term: 'println("...")', meaning: 'Prints the text between the quotes onto the output screen.' },
      { term: 'return 0', meaning: 'Tells the computer "everything finished smoothly with zero errors."' },
    ],
    walkthrough: [
      { line: 'fn main() -> i64 {', meaning: 'Start the program here and promise to finish with a whole number.' },
      { line: '    println("Hello, world!")', meaning: 'Show the words inside the quotes on the screen.' },
      { line: '    return 0', meaning: 'End the program and report success (0 means no problem).' },
      { line: '}', meaning: 'Closes the main block.' },
    ],
    quiz: {
      question: 'Which line makes text actually appear in the output?',
      options: ['fn main() -> i64 {', 'println("Hello, world!")', 'return 0'],
      correctIndex: 1,
      explanation: '`println(...)` prints whatever text you place inside its quotes.',
    },
    keyTakeaway: 'Programs start at `fn main()` and run top to bottom.',
    task: 'Change the message inside `println("...")` so it prints "I am learning Blood!".',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    println("Hello, world!")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    println("I am learning Blood!")
    return 0
}`,
    hint: 'Replace `Hello, world!` with `I am learning Blood!` while keeping the double quotes.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check that both quotes around your message are still there.' };
      return stdout.some((l) => l.trim() === 'I am learning Blood!')
        ? { passed: true, feedback: 'Awesome! You just edited and ran your first Blood program.' }
        : { passed: false, feedback: 'Output should read exactly: I am learning Blood!' };
    },
  },
  {
    id: 'storing-values',
    number: '02',
    chapter: 1,
    chapterTitle: 'Absolute Basics',
    title: 'Storing values in labeled boxes',
    shortTitle: 'Variables',
    duration: '3 min',
    concept: 'let & types',
    explanation: [
      'When you want the computer to remember something—like a name or a score—you put it inside a labeled box using the word `let`.',
      'To place a saved box inside a sentence, put a `$` right before its name inside quotes, like `"Hi, $name"`. Blood swaps in whatever is inside the box automatically.',
    ],
    glossary: [
      { term: 'let', meaning: 'Creates a named box to hold a value so you can reuse it later.' },
      { term: 'str', meaning: 'Short for string — any piece of text inside double quotes.' },
      { term: '$name', meaning: 'Drops the value stored in `name` directly into a text message.' },
    ],
    walkthrough: [
      { line: 'let name = "Ada"', meaning: 'Save the text "Ada" inside a box called name.' },
      { line: 'let score = 10', meaning: 'Save the whole number 10 inside a box called score.' },
      { line: 'println("$name scored $score")', meaning: 'Build a sentence using both saved boxes and print it.' },
    ],
    quiz: {
      question: 'What does `println("Hi, $name")` print when `let name = "Sam"`?',
      options: ['Hi, $name', 'Hi, Sam', 'Sam'],
      correctIndex: 1,
      explanation: 'The `$` tells Blood to replace `$name` with the value stored inside `name`.',
    },
    keyTakeaway: 'Use `let` to remember values and `$name` to place them inside quotes.',
    task: 'Create a variable called `city` set to `"Tehran"` (or change the existing value) and make the program print `Welcome to Tehran`.',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    let city = "London"
    println("Welcome to $city")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let city = "Tehran"
    println("Welcome to $city")
    return 0
}`,
    hint: 'Change `"London"` to `"Tehran"` on line 2.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Make sure the quotes around the city name are closed.' };
      return stdout.some((l) => l.trim() === 'Welcome to Tehran')
        ? { passed: true, feedback: 'Spot on! `$city` swapped in your saved value cleanly.' }
        : { passed: false, feedback: 'Expected output to be `Welcome to Tehran`.' };
    },
  },
  {
    id: 'changing-values',
    number: '03',
    chapter: 1,
    chapterTitle: 'Absolute Basics',
    title: 'Changing a box with mut',
    shortTitle: 'Mutability',
    duration: '3 min',
    concept: 'let mut',
    explanation: [
      'By default, boxes created with `let` are locked so you never overwrite a value by accident. That keeps beginner bugs away.',
      'Whenever you really want a number to count up or change—like a score or lives left—add the word `mut` (short for mutable). Then you can update it with `+=`.',
    ],
    glossary: [
      { term: 'mut', meaning: 'Unlocks a `let` box so its value is allowed to change later.' },
      { term: 'score += 5', meaning: 'Shortcut meaning: add 5 to whatever is currently inside `score`.' },
      { term: 'W0104', meaning: 'A friendly reminder if you unlock a box with `mut` but never end up changing it.' },
    ],
    walkthrough: [
      { line: 'let mut score = 10', meaning: 'Make a changeable box starting at 10.' },
      { line: 'score += 5', meaning: 'Increase score from 10 to 15.' },
      { line: 'println("Score: $score")', meaning: 'Print the updated value.' },
    ],
    quiz: {
      question: 'When should you add `mut` to a variable?',
      options: ['On every single variable', 'Only when its value needs to change later', 'Only for text values'],
      correctIndex: 1,
      explanation: 'Keeping values locked unless they must change prevents accidental mistakes.',
    },
    keyTakeaway: 'Start with `let`, and add `mut` only when a value needs to update.',
    task: 'Start `score` at `10`, add `15` to it so the program prints `Score: 25`.',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    let mut score = 10
    score += 5
    println("Score: $score")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let mut score = 10
    score += 15
    println("Score: $score")
    return 0
}`,
    hint: 'Change `score += 5` to `score += 15`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check syntax on your `score` line.' };
      return stdout.some((l) => l.trim() === 'Score: 25')
        ? { passed: true, feedback: 'Nice! `mut` let you update `score` from 10 to 25.' }
        : { passed: false, feedback: 'Expected output to be `Score: 25`.' };
    },
  },
  {
    id: 'making-decisions',
    number: '04',
    chapter: 1,
    chapterTitle: 'Absolute Basics',
    title: 'Making decisions with if and else',
    shortTitle: 'if / else',
    duration: '3 min',
    concept: 'Branching',
    explanation: [
      'Real programs react differently depending on the situation. An `if / else` block lets you ask a yes-or-no question.',
      'If the question is true, the computer runs the first block. Otherwise, it runs the `else` block.',
    ],
    glossary: [
      { term: 'if', meaning: 'Checks a true/false condition like `score >= 50`.' },
      { term: 'else', meaning: 'The backup path that runs when the `if` condition is false.' },
      { term: '>=', meaning: 'Means "greater than or equal to."' },
    ],
    walkthrough: [
      { line: 'let score = 40', meaning: 'Store the student score to test.' },
      { line: 'if score >= 50 {', meaning: 'Ask: is score at least 50?' },
      { line: '    println("passed")', meaning: 'Runs only when the answer is yes.' },
      { line: '} else {', meaning: 'Otherwise, take this second path.' },
      { line: '    println("keep going")', meaning: 'Runs when score is below 50.' },
    ],
    quiz: {
      question: 'If `score` is `40`, which line runs for `if score >= 50`?',
      options: ['The `if` branch', 'The `else` branch', 'Both branches'],
      correctIndex: 1,
      explanation: '40 is less than 50, so the condition is false and the `else` branch runs.',
    },
    keyTakeaway: 'Use `if / else` whenever code needs to choose between two paths.',
    task: 'Change `score` so the program passes the check and prints `passed`.',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    let score = 40
    if score >= 50 {
        println("passed")
    } else {
        println("keep going")
    }
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let score = 75
    if score >= 50 {
        println("passed")
    } else {
        println("keep going")
    }
    return 0
}`,
    hint: 'Set `let score = 50` (or any higher number like `75`).',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check that your braces `{ }` still match.' };
      return stdout.some((l) => l.trim() === 'passed')
        ? { passed: true, feedback: 'Great! The condition became true and took the `if` branch.' }
        : { passed: false, feedback: 'Expected output to print `passed`.' };
    },
  },
  {
    id: 'repeating-work',
    number: '05',
    chapter: 1,
    chapterTitle: 'Absolute Basics',
    title: 'Repeating steps with for',
    shortTitle: 'Loops',
    duration: '3 min',
    concept: 'for loops',
    explanation: [
      'Instead of typing `println` ten times in a row, use a `for` loop to repeat an action cleanly.',
      'Writing `1..4` creates a sequence starting at `1` and stopping *just before* `4` — so it gives you `1`, `2`, and `3`.',
    ],
    glossary: [
      { term: 'for', meaning: 'Repeats a block of code once for each item in a sequence.' },
      { term: '1..4', meaning: 'A range starting at 1 and stopping before 4 (produces 1, 2, 3).' },
      { term: 'step', meaning: 'A temporary box holding the current loop number.' },
    ],
    walkthrough: [
      { line: 'for step in 1..4 {', meaning: 'Run the block for step = 1, then 2, then 3.' },
      { line: '    println("round $step")', meaning: 'Prints the current round number.' },
      { line: '}', meaning: 'Go back up for the next number until finished.' },
    ],
    quiz: {
      question: 'How many times does `for i in 1..4` run?',
      options: ['3 times (1, 2, 3)', '4 times (1, 2, 3, 4)', '1 time'],
      correctIndex: 0,
      explanation: 'Ranges in Blood stop right before the ending number, so `1..4` runs for 1, 2, and 3.',
    },
    keyTakeaway: 'Use `for x in start..end` to repeat steps without duplicating code.',
    task: 'Update the loop range so it prints `round 1`, `round 2`, `round 3`, and `round 4`.',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    for step in 1..4 {
        println("round $step")
    }
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    for step in 1..5 {
        println("round $step")
    }
    return 0
}`,
    hint: 'Because the end number is excluded, change `1..4` to `1..5`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check your `for` loop line.' };
      const needed = ['round 1', 'round 2', 'round 3', 'round 4'];
      return needed.every((line) => stdout.some((s) => s.trim() === line))
        ? { passed: true, feedback: 'Perfect! `1..5` printed all four rounds.' }
        : { passed: false, feedback: 'Make sure output prints rounds 1 through 4.' };
    },
  },

  // ================= CHAPTER 2: BUILDING BLOCKS =================
  {
    id: 'functions-types',
    number: '06',
    chapter: 2,
    chapterTitle: 'Building Blocks',
    title: 'Writing your own function',
    shortTitle: 'Functions',
    duration: '3 min',
    concept: 'Reusable recipes',
    explanation: [
      'A function (`fn`) is like a labeled recipe. You hand it inputs (parameters), it does a small job, and it hands back a result (`->`).',
      'Blood asks you to write the type of each input and output right on the line. That way you can tell what a function does in one glance without reading inside it.',
    ],
    glossary: [
      { term: 'name: str', meaning: 'An input slot named `name` that only accepts text.' },
      { term: '-> str', meaning: 'A promise that this function hands back a piece of text.' },
      { term: 'return', meaning: 'Sends the finished answer back to whoever called the function.' },
    ],
    walkthrough: [
      { line: 'fn greet(name: str) -> str {', meaning: 'Define a recipe taking text and returning text.' },
      { line: '    return "Welcome, $name"', meaning: 'Build the greeting and send it back.' },
      { line: 'println(greet("Ada"))', meaning: 'Call the recipe with "Ada" and print the result.' },
    ],
    quiz: {
      question: 'What does `-> str` tell us about `greet`?',
      options: ['It prints text automatically', 'It returns text back to the caller', 'It accepts no inputs'],
      correctIndex: 1,
      explanation: 'The arrow `->` always describes the type of value the function gives back.',
    },
    keyTakeaway: 'Functions split big programs into small, easy-to-read recipes.',
    task: 'Update `greet(name)` so running `main()` prints `Welcome, Ada`.',
    mode: 'run',
    starterCode: `fn greet(name: str) -> str {
    return "Hello, $name"
}

fn main() -> i64 {
    println(greet("Ada"))
    return 0
}`,
    solutionCode: `fn greet(name: str) -> str {
    return "Welcome, $name"
}

fn main() -> i64 {
    println(greet("Ada"))
    return 0
}`,
    hint: 'Change `"Hello, $name"` inside `greet` to `"Welcome, $name"`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Fix the syntax error before checking.' };
      return stdout.some((l) => l.includes('Welcome, Ada'))
        ? { passed: true, feedback: 'Nice! Your custom function returned "Welcome, Ada".' }
        : { passed: false, feedback: 'Expected output to contain `Welcome, Ada`.' };
    },
  },
  {
    id: 'structs-enums',
    number: '07',
    chapter: 2,
    chapterTitle: 'Building Blocks',
    title: 'Grouping info with struct',
    shortTitle: 'Structs',
    duration: '4 min',
    concept: 'Custom data',
    explanation: [
      'When several pieces of information belong together—like a service name and its port number—bundle them into one custom shape using `struct`.',
      'Read any field back with a dot, like `svc.name` or `svc.port`.',
    ],
    glossary: [
      { term: 'struct', meaning: 'A blueprint for grouping related fields under one name.' },
      { term: 'svc.name', meaning: 'Reads the `name` field from the `svc` variable.' },
      { term: '${svc.name}', meaning: 'Use curly braces around dotted expressions inside quotes.' },
    ],
    walkthrough: [
      { line: 'struct Service {', meaning: 'Start defining a blueprint with two fields.' },
      { line: '    name: str,', meaning: 'Every Service has text called name.' },
      { line: '    port: i64', meaning: 'Every Service has a whole number called port.' },
      { line: 'let svc = Service { name: "api", port: 8080 }', meaning: 'Build one real Service using that blueprint.' },
    ],
    quiz: {
      question: 'Why wrap `svc.name` inside `${...}` inside quotes?',
      options: ['Because it contains a dot', 'Because structs cannot store text', 'To make it uppercase'],
      correctIndex: 0,
      explanation: 'Simple names use `$name`, while dotted field access uses `${svc.name}`.',
    },
    keyTakeaway: 'Use `struct` to keep related values neatly grouped together.',
    task: 'Update `svc` so its `port` is `8080` and the program prints `api:8080`.',
    mode: 'run',
    starterCode: `struct Service {
    name: str,
    port: i64
}

fn main() -> i64 {
    let svc = Service { name: "api", port: 3000 }
    println("\${svc.name}:\${svc.port}")
    return 0
}`,
    solutionCode: `struct Service {
    name: str,
    port: i64
}

fn main() -> i64 {
    let svc = Service { name: "api", port: 8080 }
    println("\${svc.name}:\${svc.port}")
    return 0
}`,
    hint: 'Change `port: 3000` to `port: 8080`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check your struct literal syntax.' };
      return stdout.some((l) => l.trim() === 'api:8080')
        ? { passed: true, feedback: 'Clean! You grouped and printed structured data.' }
        : { passed: false, feedback: 'Expected stdout to print `api:8080`.' };
    },
  },
  {
    id: 'pattern-matching',
    number: '08',
    chapter: 2,
    chapterTitle: 'Building Blocks',
    title: 'Handling every state with enum & match',
    shortTitle: 'enum & match',
    duration: '4 min',
    concept: 'Safety net',
    explanation: [
      'An `enum` lists every possible state a thing can be in—like `.Queued`, `.Done`, or `.Cancelled`.',
      'When you check an enum with `match`, Blood acts like a safety net: if you forget even one case, the compiler politely refuses to run and points straight to the missing state (`E0204`).',
    ],
    glossary: [
      { term: 'enum', meaning: 'A fixed menu of allowed states, each starting with a dot like `.Done`.' },
      { term: 'match', meaning: 'Chooses an answer depending on which enum state you received.' },
      { term: 'E0204', meaning: 'Means one of your enum states is missing from the `match` list.' },
    ],
    walkthrough: [
      { line: 'enum TaskState { .Queued, .Done, .Cancelled }', meaning: 'Only these three states are allowed.' },
      { line: 'match state {', meaning: 'Inspect which state arrived.' },
      { line: '    .Queued => "waiting",', meaning: 'If it is Queued, give back "waiting".' },
    ],
    quiz: {
      question: 'Why does Blood show error `E0204` here?',
      options: ['Strings cannot be returned', '`.Cancelled` is not handled inside `match`', 'Enums only allow 2 states'],
      correctIndex: 1,
      explanation: 'Every variant in `TaskState` must have a matching branch so bugs cannot hide.',
    },
    keyTakeaway: 'Let the compiler double-check your edge cases with exhaustive `match`.',
    task: 'Add the missing `.Cancelled => "cancelled",` branch to fix `E0204` and run `main()`.',
    mode: 'run',
    starterCode: `enum TaskState {
    .Queued,
    .Done,
    .Cancelled
}

fn status_label(state: TaskState) -> str {
    match state {
        .Queued => "waiting",
        .Done => "complete",
    }
}

fn main() -> i64 {
    println(status_label(.Cancelled))
    return 0
}`,
    solutionCode: `enum TaskState {
    .Queued,
    .Done,
    .Cancelled
}

fn status_label(state: TaskState) -> str {
    match state {
        .Queued => "waiting",
        .Done => "complete",
        .Cancelled => "cancelled",
    }
}

fn main() -> i64 {
    println(status_label(.Cancelled))
    return 0
}`,
    hint: 'Add `.Cancelled => "cancelled",` right below `.Done => "complete",`.',
    verify: (stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Still missing a state in `match` — add `.Cancelled`.' };
      return code.includes('.Cancelled =>') && stdout.length > 0
        ? { passed: true, feedback: 'You cleared `E0204`! Every TaskState is now safe.' }
        : { passed: false, feedback: 'Add an arm for `.Cancelled` and run again.' };
    },
  },

  // ================= CHAPTER 3: BLOOD SUPERPOWERS =================
  {
    id: 'capabilities-needs',
    number: '09',
    chapter: 3,
    chapterTitle: 'Blood Superpowers',
    title: 'Permissions (needs) & safe backups (??)',
    shortTitle: 'needs & ??',
    duration: '5 min',
    concept: 'Signature honesty',
    explanation: [
      'Most languages let any function secretly read files or hit the internet. Blood does the opposite: if a function touches the disk (`std.sys.Fs`), it must write `needs { std.sys.Fs }` right on its header.',
      'And if reading a file or parsing a number might fail, `??` lets you supply a calm backup value right inline—no crashes!',
    ],
    glossary: [
      { term: 'needs { std.sys.Fs }', meaning: 'Explicit permission slip saying "this function reads or writes files."' },
      { term: 'fails { FsError }', meaning: 'Honest warning saying "reading a file might fail."' },
      { term: '?? "default"', meaning: 'Backup value used if the left side fails or is missing.' },
    ],
    walkthrough: [
      { line: 'fn read_banner() -> str needs { std.sys.Fs } fails { FsError } {', meaning: 'Declares file permission and possible error upfront.' },
      { line: 'let text = std.sys.Fs.read_text("banner.txt") ?? "default"', meaning: 'Read the file, or fall back to "default" if missing.' },
    ],
    quiz: {
      question: 'What does `?? "default"` do when `banner.txt` does not exist?',
      options: ['Crashes the program', 'Uses `"default"` instead', 'Creates a new file on disk'],
      correctIndex: 1,
      explanation: 'The `??` operator safely catches failures and substitutes your backup value.',
    },
    keyTakeaway: 'Read one Blood function signature to see every tool and risk it touches.',
    task: 'Add `needs { std.sys.Fs }` to `read_banner` so `E0101` clears and the test passes.',
    mode: 'test',
    starterCode: `fn read_banner() -> str fails { FsError } {
    let text = std.sys.Fs.read_text("banner.txt") ?? "default"
    return text
}

test "reads banner from memory fs" {
    provide { std.sys.MemFs } {
        std.sys.write_text("banner.txt", "Blood")?
        assert read_banner() == "Blood"
    }
}`,
    solutionCode: `fn read_banner() -> str needs { std.sys.Fs } fails { FsError } {
    let text = std.sys.Fs.read_text("banner.txt") ?? "default"
    return text
}

test "reads banner from memory fs" {
    provide { std.sys.MemFs } {
        std.sys.write_text("banner.txt", "Blood")?
        assert read_banner() == "Blood"
    }
}`,
    hint: 'Change line 1 to: `fn read_banner() -> str needs { std.sys.Fs } fails { FsError } {`',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Add `needs { std.sys.Fs }` to `read_banner` so `E0101` resolves.' };
      return code.includes('std.sys.Fs') && code.includes('needs')
        ? { passed: true, feedback: 'Awesome! Permission declared and test passed cleanly.' }
        : { passed: false, feedback: 'Include `needs { std.sys.Fs }` on `read_banner`.' };
    },
  },
  {
    id: 'provide-testing',
    number: '10',
    chapter: 3,
    chapterTitle: 'Blood Superpowers',
    title: 'Practice safely with provide & MemFs',
    shortTitle: 'provide tests',
    duration: '5 min',
    concept: 'Mock-free tests',
    explanation: [
      'When testing code that saves files, you do not want tests messing up your real computer. Blood lets you plug in a pretend in-memory drive called `std.sys.MemFs` using `provide { ... }`.',
      'Inside that block, `write_text` and `read_text` work identically—just faster, cleaner, and completely isolated!',
    ],
    glossary: [
      { term: 'test "..." { }', meaning: 'An automatic check that verifies your code behaves as expected.' },
      { term: 'provide { std.sys.MemFs }', meaning: 'Plugs in a safe pretend filesystem only for the code inside this block.' },
      { term: 'assert', meaning: 'Checks that a statement is true; fails the test if it is not.' },
    ],
    walkthrough: [
      { line: 'provide { std.sys.MemFs } {', meaning: 'Turn on the pretend memory drive for this test.' },
      { line: '    std.sys.write_text("mode.txt", "release")?', meaning: 'Save a pretend file in memory.' },
      { line: '    assert load_mode() == "release"', meaning: 'Confirm `load_mode()` reads it back.' },
    ],
    quiz: {
      question: 'Why use `provide { std.sys.MemFs }` inside tests?',
      options: ['To keep tests fast and avoid touching real files', 'Because real files are disabled in Blood', 'To speed up string printing'],
      correctIndex: 0,
      explanation: '`MemFs` isolates file operations inside memory so tests never leave junk on disk.',
    },
    keyTakeaway: 'You just went from zero to writing safe, isolated Blood tests!',
    task: 'Wrap the two lines inside `test "reads config"` with `provide { std.sys.MemFs } { ... }`.',
    mode: 'test',
    starterCode: `fn load_mode() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("mode.txt") ?? "dev"
}

test "reads config" {
    std.sys.write_text("mode.txt", "release")?
    assert load_mode() == "release"
}`,
    solutionCode: `fn load_mode() -> str needs { std.sys.Fs } fails { FsError } {
    return std.sys.Fs.read_text("mode.txt") ?? "dev"
}

test "reads config" {
    provide { std.sys.MemFs } {
        std.sys.write_text("mode.txt", "release")?
        assert load_mode() == "release"
    }
}`,
    hint: 'Put `provide { std.sys.MemFs } {` above `std.sys.write_text` and add a matching `}` after `assert`.',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Wrap the test body in `provide { std.sys.MemFs } { ... }` to clear `E0408`.' };
      return code.includes('provide') && code.includes('MemFs')
        ? { passed: true, feedback: 'Nice! You isolated file tests safely in memory.' }
        : { passed: false, feedback: 'Include `provide { std.sys.MemFs }` inside the test block.' };
    },
  },

  // ================= CHAPTER 4: REAL-WORLD FOUNDATIONS =================
  {
    id: 'collections-lists',
    number: '11',
    chapter: 4,
    chapterTitle: 'Real-World Foundations',
    title: 'Lists, pushing items, and summing values',
    shortTitle: 'Lists',
    duration: '4 min',
    concept: 'Arrays & .len()',
    explanation: [
      'When you have multiple values of the same kind—like quiz scores or user names—store them together in a list using square brackets: `[10, 20, 30]`.',
      'Use `for item in scores` to visit every element one by one, `.push(val)` to append, and `.len()` to check how many items are inside.',
    ],
    glossary: [
      { term: '[10, 20, 30]', meaning: 'A list holding three whole numbers in order.' },
      { term: '.push(40)', meaning: 'Appends `40` to the end of the list.' },
      { term: '.len()', meaning: 'Returns how many items are currently in the list.' },
    ],
    walkthrough: [
      { line: 'let scores = [10, 20, 30]', meaning: 'Creates a list starting with three numbers.' },
      { line: 'scores.push(40)', meaning: 'Adds a fourth score (40) to the end.' },
      { line: 'for s in scores {', meaning: 'Loops through each score in order.' },
      { line: '    total += s', meaning: 'Adds the current score into `total`.' },
    ],
    quiz: {
      question: 'After `let nums = [5, 10]` and `nums.push(15)`, what is `nums.len()`?',
      options: ['2', '3', '30'],
      correctIndex: 1,
      explanation: 'Pushing one more item makes the list contain 3 values: `[5, 10, 15]`.',
    },
    keyTakeaway: 'Use lists `[...]` plus `for x in list` whenever you handle multiple items.',
    task: 'Push `40` onto `scores` so the program prints `Count: 4, Total: 100`.',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    let scores = [10, 20, 30]
    let mut total = 0
    for s in scores {
        total += s
    }
    println("Count: \${scores.len()}, Total: $total")
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let scores = [10, 20, 30]
    scores.push(40)
    let mut total = 0
    for s in scores {
        total += s
    }
    println("Count: \${scores.len()}, Total: $total")
    return 0
}`,
    hint: 'Add `scores.push(40)` right after `let scores = [10, 20, 30]`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check syntax around your list or `push` call.' };
      return stdout.some((l) => l.trim() === 'Count: 4, Total: 100')
        ? { passed: true, feedback: 'Great! You updated a list, counted it, and summed every item.' }
        : { passed: false, feedback: 'Expected output: `Count: 4, Total: 100`.' };
    },
  },
  {
    id: 'while-loops',
    number: '12',
    chapter: 4,
    chapterTitle: 'Real-World Foundations',
    title: 'Condition-driven loops with while',
    shortTitle: 'while',
    duration: '4 min',
    concept: 'while loops',
    explanation: [
      'A `for` loop is great when you know the exact count or list ahead of time. Use `while` when you want to keep repeating *as long as* a condition stays true.',
      'Always update the variable checked inside `while`—otherwise the loop would keep running forever.',
    ],
    glossary: [
      { term: 'while count <= 3', meaning: 'Keeps running the block while `count` is 3 or smaller.' },
      { term: 'count += 1', meaning: 'Moves the counter forward so the loop eventually stops.' },
    ],
    walkthrough: [
      { line: 'let mut count = 1', meaning: 'Starts the counter at 1 (marked `mut` so it can change).' },
      { line: 'while count <= 3 {', meaning: 'Checks before every round whether to keep going.' },
      { line: '    println("tick $count")', meaning: 'Prints the current step.' },
      { line: '    count += 1', meaning: 'Advances the counter toward stopping.' },
    ],
    quiz: {
      question: 'What happens if you forget `count += 1` inside a `while count <= 3` loop?',
      options: ['It runs 3 times anyway', 'The condition stays true forever (infinite loop)', 'It skips the loop'],
      correctIndex: 1,
      explanation: 'Without changing `count`, `count <= 3` stays true on every check.',
    },
    keyTakeaway: 'Use `while` for condition-based repetition and always advance its condition.',
    task: 'Change the loop so it counts from `1` up to `4` (printing `tick 1` through `tick 4`).',
    mode: 'run',
    starterCode: `fn main() -> i64 {
    let mut count = 1
    while count <= 2 {
        println("tick $count")
        count += 1
    }
    return 0
}`,
    solutionCode: `fn main() -> i64 {
    let mut count = 1
    while count <= 4 {
        println("tick $count")
        count += 1
    }
    return 0
}`,
    hint: 'Update `while count <= 2 {` to `while count <= 4 {`.',
    verify: (stdout, ok) => {
      if (!ok) return { passed: false, feedback: 'Check your `while` condition and braces.' };
      const needed = ['tick 1', 'tick 2', 'tick 3', 'tick 4'];
      return needed.every((line) => stdout.some((s) => s.trim() === line))
        ? { passed: true, feedback: 'Clean! Your `while` loop ran all four ticks and stopped safely.' }
        : { passed: false, feedback: 'Output should print `tick 1` through `tick 4`.' };
    },
  },
  {
    id: 'struct-functions',
    number: '13',
    chapter: 4,
    chapterTitle: 'Real-World Foundations',
    title: 'Passing structs into functions & testing',
    shortTitle: 'Struct logic',
    duration: '5 min',
    concept: 'Data + behavior',
    explanation: [
      'Real programs rarely print structs directly inside `main()`. Instead, you pass a `struct` into a focused helper function and write a `test` using `assert` to verify its answer.',
      'This pattern—clean data shape, pure helper function, fast `assert` test—is how larger Blood codebases stay readable.',
    ],
    glossary: [
      { term: 'bool', meaning: 'A true/false switch such as `done: bool`.' },
      { term: 't: Task', meaning: 'Accepts a `Task` struct as input.' },
      { term: 'assert', meaning: 'Fails the test automatically if the condition is false.' },
    ],
    walkthrough: [
      { line: 'fn format_task(t: Task) -> str {', meaning: 'Takes a Task struct and promises a string back.' },
      { line: '    if t.done {', meaning: 'Checks the boolean field inside the struct.' },
      { line: '        return "[x] \${t.title}"', meaning: 'Formats completed tasks with `[x]`.' },
      { line: '    } else { return "[ ] \${t.title}" }', meaning: 'Formats pending tasks with `[ ]`.' },
    ],
    quiz: {
      question: 'Why pass `t: Task` into `format_task` instead of hardcoding `println` inside it?',
      options: ['Because structs cannot be printed', 'So the output can be reused and verified with `assert`', 'To avoid using strings'],
      correctIndex: 1,
      explanation: 'Returning a string makes the logic reusable in apps and easy to verify in tests.',
    },
    keyTakeaway: 'Combine `struct`, pure functions, and `assert` tests for rock-solid logic.',
    task: 'Complete the `else` branch so unfinished tasks return `"[ ] ${t.title}"` and both tests pass.',
    mode: 'test',
    starterCode: `struct Task {
    title: str,
    done: bool
}

fn format_task(t: Task) -> str {
    if t.done {
        return "[x] \${t.title}"
    } else {
        return "\${t.title}"
    }
}

test "formats done and open tasks" {
    let a = Task { title: "Ship v1", done: true }
    let b = Task { title: "Write docs", done: false }
    assert format_task(a) == "[x] Ship v1"
    assert format_task(b) == "[ ] Write docs"
}`,
    solutionCode: `struct Task {
    title: str,
    done: bool
}

fn format_task(t: Task) -> str {
    if t.done {
        return "[x] \${t.title}"
    } else {
        return "[ ] \${t.title}"
    }
}

test "formats done and open tasks" {
    let a = Task { title: "Ship v1", done: true }
    let b = Task { title: "Write docs", done: false }
    assert format_task(a) == "[x] Ship v1"
    assert format_task(b) == "[ ] Write docs"
}`,
    hint: 'Change `return "${t.title}"` inside the `else` block to `return "[ ] ${t.title}"`.',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Check the `else` return format so both assertions pass.' };
      return code.includes('[ ]')
        ? { passed: true, feedback: 'Both struct tests passed! You separated data, logic, and checks.' }
        : { passed: false, feedback: 'Make sure unfinished tasks start with `[ ] `.' };
    },
  },
  {
    id: 'ownership-no-gc',
    number: '14',
    chapter: 4,
    chapterTitle: 'Real-World Foundations',
    title: 'Memory safety without GC (in practice)',
    shortTitle: 'No GC',
    duration: '5 min',
    concept: 'Ownership & scope',
    explanation: [
      'A garbage collector (GC) pauses a running program to hunt for unused memory. Blood avoids that completely: every value belongs to the block `{ ... }` where it was created and is freed the moment that block ends.',
      'Even better, pure functions that skip `needs { ... }` cannot touch files, networks, or clocks—making them predictable and safe without lifetime annotations.',
    ],
    glossary: [
      { term: 'GC', meaning: 'Background memory cleaner that can pause running programs.' },
      { term: 'ownership', meaning: 'Each value belongs to one scope and cleans up right when it ends.' },
      { term: 'pure function', meaning: 'A function with no `needs` — same input always gives the same output.' },
    ],
    walkthrough: [
      { line: 'fn apply_discount(price: i64, off: i64) -> i64 {', meaning: 'No `needs` clause: pure math, zero side effects.' },
      { line: '    let final_price = price - off', meaning: 'Owned inside this function; freed right on `return`.' },
      { line: '    if final_price < 0 { return 0 }', meaning: 'Guards against negative prices.' },
      { line: '    return final_price', meaning: 'Returns the computed number cleanly.' },
    ],
    quiz: {
      question: 'When does Blood release a local variable created inside a function?',
      options: ['Only when the user restarts the computer', 'Automatically when its `{ ... }` scope finishes (no GC pause)', 'Never'],
      correctIndex: 1,
      explanation: 'Scope-based ownership frees memory deterministically right when the block ends.',
    },
    keyTakeaway: 'Immutable defaults + pure functions + scoped ownership = safe code with zero GC pauses.',
    task: 'Clamp negative totals to `0` so `apply_discount(20, 50)` returns `0` and all tests pass.',
    mode: 'test',
    starterCode: `fn apply_discount(price: i64, off: i64) -> i64 {
    let result = price - off
    return result
}

test "never returns negative price" {
    assert apply_discount(100, 25) == 75
    assert apply_discount(20, 50) == 0
}`,
    solutionCode: `fn apply_discount(price: i64, off: i64) -> i64 {
    let result = price - off
    if result < 0 {
        return 0
    }
    return result
}

test "never returns negative price" {
    assert apply_discount(100, 25) == 75
    assert apply_discount(20, 50) == 0
}`,
    hint: 'Add `if result < 0 { return 0 }` before `return result`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Chapter 4 complete! Now continue into Chapter 5 for deep Blood mastery.' }
        : { passed: false, feedback: 'When `result < 0`, return `0` so the second assertion passes.' };
    },
  },

  // ================= CHAPTER 5: DEEP LANGUAGE MASTERY =================
  {
    id: 'payload-enums',
    number: '15',
    chapter: 5,
    chapterTitle: 'Deep Language Mastery',
    title: 'Enums with payloads & pattern extraction',
    shortTitle: 'Payload enums',
    duration: '5 min',
    concept: 'Algebraic data types',
    explanation: [
      'A simple enum names a state, like `.Pending`. In real systems, states often carry extra facts: a failure carries an exit code, or a response carries a body. Blood lets you attach typed payloads directly to variants: `.Failed(code: i32)`.',
      'Inside `match`, write `.Failed(code) => ...` to unwrap that inner value safely. Because the compiler checks every variant, you can never read a code that does not exist.',
    ],
    glossary: [
      { term: '.Failed(code: i32)', meaning: 'An enum variant carrying a 32-bit integer error code inside it.' },
      { term: '.Failed(code) =>', meaning: 'Extracts the carried code into a local variable named `code` for this branch.' },
      { term: 'algebraic enum', meaning: 'A type that represents one of several named shapes, each holding its own data.' },
    ],
    walkthrough: [
      { line: 'enum Build {', meaning: 'Defines all possible outcomes of a build.' },
      { line: '    .Failed(code: i32)', meaning: 'Only failures carry an exit code — no wasted null fields.' },
      { line: 'match b {', meaning: 'Checks which variant `b` actually holds.' },
      { line: '    .Failed(code) => "exit $code",', meaning: 'Pulls `code` out and formats it into a readable message.' },
    ],
    quiz: {
      question: 'Why attach `code: i32` directly to `.Failed` instead of adding a `code` field to a struct for every state?',
      options: ['Structs cannot hold numbers', 'So an exit code only exists when a build actually failed', 'Because enums are faster to type'],
      correctIndex: 1,
      explanation: 'Attaching data to the variant makes impossible states (like a `.Passed` build with an error code) unrepresentable.',
    },
    keyTakeaway: 'Put variant-specific data inside enum payloads and unwrap it exhaustively with `match`.',
    task: 'Complete the `.Failed(code)` arm so it returns `"exit $code"` and all three assertions pass.',
    mode: 'test',
    starterCode: `enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}

fn describe(b: Build) -> str {
    match b {
        .Queued => "waiting",
        .Passed => "ok",
        .Failed(code) => "error",
    }
}

test "formats every build state with payload" {
    assert describe(.Queued) == "waiting"
    assert describe(.Passed) == "ok"
    assert describe(.Failed(code: 127)) == "exit 127"
}`,
    solutionCode: `enum Build {
    .Queued,
    .Passed,
    .Failed(code: i32)
}

fn describe(b: Build) -> str {
    match b {
        .Queued => "waiting",
        .Passed => "ok",
        .Failed(code) => "exit $code",
    }
}

test "formats every build state with payload" {
    assert describe(.Queued) == "waiting"
    assert describe(.Passed) == "ok"
    assert describe(.Failed(code: 127)) == "exit 127"
}`,
    hint: 'Change `.Failed(code) => "error",` to `.Failed(code) => "exit $code",`.',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Make sure `.Failed(code)` returns `"exit $code"`.' };
      return code.includes('$code')
        ? { passed: true, feedback: 'Awesome! You unwrapped typed enum payloads safely with exhaustive matching.' }
        : { passed: false, feedback: 'Interpolate `$code` inside the `.Failed(code)` branch.' };
    },
  },
  {
    id: 'error-contracts',
    number: '16',
    chapter: 5,
    chapterTitle: 'Deep Language Mastery',
    title: 'Typed error contracts with fails, ? & ??',
    shortTitle: 'Error contracts',
    duration: '6 min',
    concept: 'Explicit error handling',
    explanation: [
      'Many languages hide failures behind invisible exceptions that crash far from where they started. Blood puts every possible error right in the function signature with `fails { ParseError }`.',
      'At a call site, you pick one of two honest choices: propagate the error upward with `?`, or recover right away with a safe fallback using `??`.',
    ],
    glossary: [
      { term: 'fails { ParseError }', meaning: 'Declares in the signature that this function can fail with a parsing error.' },
      { term: 'std.num.parse_i64', meaning: 'Turns text like `"42"` into an `i64` integer, or fails with `ParseError`.' },
      { term: '??', meaning: 'Provides a fallback value on the right if the expression on the left fails.' },
    ],
    walkthrough: [
      { line: 'fn parse_timeout(raw: str) -> i64 fails { ParseError } {', meaning: 'Announces that invalid input is a possible failure.' },
      { line: '    let secs = std.num.parse_i64(raw.trim()) ?? 30', meaning: 'Trims spaces, parses digits, or falls back to `30`.' },
      { line: '    if secs < 1 { return 30 }', meaning: 'Rejects zero or negative timeouts.' },
      { line: '    return secs', meaning: 'Returns a guaranteed positive timeout.' },
    ],
    quiz: {
      question: 'When calling a function declared with `fails { ParseError }`, what happens if you ignore the error completely?',
      options: ['It silently returns 0', 'The compiler raises E0312 asking for `?` or `??`', 'It crashes only in production'],
      correctIndex: 1,
      explanation: 'Blood refuses to let errors disappear silently; you must either propagate (`?`) or recover (`??`).',
    },
    keyTakeaway: 'Every failure path in Blood is explicit: declare `fails`, propagate with `?`, or recover with `??`.',
    task: 'Use `std.num.parse_i64(raw.trim()) ?? 30` and clamp values `< 1` back to `30` so all assertions pass.',
    mode: 'test',
    starterCode: `fn parse_timeout(raw: str) -> i64 fails { ParseError } {
    let secs = std.num.parse_i64(raw.trim()) ?? 0
    return secs
}

test "parses valid timeouts and recovers safely" {
    assert parse_timeout("15") == 15
    assert parse_timeout("  45  ") == 45
    assert parse_timeout("oops") == 30
    assert parse_timeout("-5") == 30
}`,
    solutionCode: `fn parse_timeout(raw: str) -> i64 fails { ParseError } {
    let secs = std.num.parse_i64(raw.trim()) ?? 30
    if secs < 1 {
        return 30
    }
    return secs
}

test "parses valid timeouts and recovers safely" {
    assert parse_timeout("15") == 15
    assert parse_timeout("  45  ") == 45
    assert parse_timeout("oops") == 30
    assert parse_timeout("-5") == 30
}`,
    hint: 'Change `?? 0` to `?? 30`, then add `if secs < 1 { return 30 }` before `return secs`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Solid! Your function handles bad strings, whitespace, and invalid numbers cleanly.' }
        : { passed: false, feedback: 'Check both the `?? 30` fallback and the `secs < 1` guard.' };
    },
  },
  {
    id: 'strings-validation',
    number: '17',
    chapter: 5,
    chapterTitle: 'Deep Language Mastery',
    title: 'String methods, boolean logic & guards',
    shortTitle: 'Validation',
    duration: '5 min',
    concept: 'Guard clauses & text rules',
    explanation: [
      'Clean validation reads like a checklist from top to bottom. Instead of deep nested `if` blocks, check each rule early and `return false` the moment a requirement fails.',
      'Combine Blood string helpers (`.trim()`, `.to_lower()`, `.contains()`, `.len()`) with `&&` (and), `||` (or), and `!` (not) to express clear domain rules.',
    ],
    glossary: [
      { term: '.trim()', meaning: 'Removes leading and trailing spaces from a string.' },
      { term: '.contains("@")', meaning: 'Returns `true` if the substring appears anywhere in the text.' },
      { term: '&& / || / !', meaning: 'Boolean AND, OR, and NOT operators for combining conditions.' },
    ],
    walkthrough: [
      { line: 'let clean = raw.trim().to_lower()', meaning: 'Normalizes user input before checking rules.' },
      { line: 'if clean.len() < 5 { return false }', meaning: 'Early guard clause: rejects strings that are too short.' },
      { line: 'if clean.contains(" ") { return false }', meaning: 'Rejects spaces inside an email address.' },
      { line: 'return clean.contains("@") && clean.contains(".")', meaning: 'Passes only when both required characters exist.' },
    ],
    quiz: {
      question: 'Why are early `return false` guard clauses preferred over deeply nested `if` blocks?',
      options: ['They run 100x faster', 'They keep validation flat, readable, and easy to extend', 'Blood only allows one `if` per function'],
      correctIndex: 1,
      explanation: 'Guard clauses reject invalid cases right away so the happy path stays clear and unindented.',
    },
    keyTakeaway: 'Normalize text first, reject bad input with early guards, and combine checks with `&&`, `||`, `!`.',
    task: 'Reject emails containing spaces or missing `"."` so all four assertions in `is_valid_email` pass.',
    mode: 'test',
    starterCode: `fn is_valid_email(raw: str) -> bool {
    let clean = raw.trim().to_lower()
    if clean.len() < 5 {
        return false
    }
    return clean.contains("@")
}

test "validates email strings cleanly" {
    assert is_valid_email("  Ada@Blood.dev ") == true
    assert is_valid_email("a@b") == false
    assert is_valid_email("bad email@blood.dev") == false
    assert is_valid_email("ada@localhost") == false
}`,
    solutionCode: `fn is_valid_email(raw: str) -> bool {
    let clean = raw.trim().to_lower()
    if clean.len() < 5 {
        return false
    }
    if clean.contains(" ") {
        return false
    }
    return clean.contains("@") && clean.contains(".")
}

test "validates email strings cleanly" {
    assert is_valid_email("  Ada@Blood.dev ") == true
    assert is_valid_email("a@b") == false
    assert is_valid_email("bad email@blood.dev") == false
    assert is_valid_email("ada@localhost") == false
}`,
    hint: 'Add `if clean.contains(" ") { return false }` and change the return to `clean.contains("@") && clean.contains(".")`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Clean guard clauses! Every valid and invalid email case passed.' }
        : { passed: false, feedback: 'Make sure spaces return `false` and both `@` and `.` are required.' };
    },
  },
  {
    id: 'recursion-algorithms',
    number: '18',
    chapter: 5,
    chapterTitle: 'Deep Language Mastery',
    title: 'Recursion, base cases & modulo math',
    shortTitle: 'Recursion',
    duration: '6 min',
    concept: 'Recursive functions',
    explanation: [
      'A function can call itself on a smaller piece of the same problem — that is recursion. Every safe recursive function needs two parts: a base case that stops immediately, and a recursive step that moves closer to that base case.',
      'Combine recursion with modulo (`%`) for classic algorithms like Euclidean greatest common divisor (`gcd`).',
    ],
    glossary: [
      { term: 'base case', meaning: 'The stopping condition (like `if b == 0`) that ends recursion.' },
      { term: 'a % b', meaning: 'Modulo operator: gives the remainder after dividing `a` by `b`.' },
      { term: 'stack overflow', meaning: 'Error caused when recursion never stops and fills call memory.' },
    ],
    walkthrough: [
      { line: 'fn gcd(a: i64, b: i64) -> i64 {', meaning: 'Computes the greatest common divisor of two numbers.' },
      { line: '    if b == 0 { return a }', meaning: 'Base case: once the remainder is 0, `a` is the answer.' },
      { line: '    return gcd(b, a % b)', meaning: 'Recursive step: shrinks the problem using the remainder.' },
    ],
    quiz: {
      question: 'In `fn gcd(a: i64, b: i64) -> i64`, what happens if you remove `if b == 0 { return a }`?',
      options: ['It returns `a` automatically', 'It divides by zero or recurses endlessly (stack overflow)', 'It runs in reverse'],
      correctIndex: 1,
      explanation: 'Without the base case, `gcd` never stops calling itself and eventually hits `a % 0`.',
    },
    keyTakeaway: 'Every recursive function must have a reachable base case and a strictly shrinking recursive step.',
    task: 'Complete `gcd(a, b)` so it handles `b == 0` and recurses with `gcd(b, a % b)`.',
    mode: 'test',
    starterCode: `fn gcd(a: i64, b: i64) -> i64 {
    if b == 0 {
        return a
    }
    return a
}

test "computes greatest common divisor" {
    assert gcd(48, 18) == 6
    assert gcd(100, 25) == 25
    assert gcd(7, 3) == 1
}`,
    solutionCode: `fn gcd(a: i64, b: i64) -> i64 {
    if b == 0 {
        return a
    }
    return gcd(b, a % b)
}

test "computes greatest common divisor" {
    assert gcd(48, 18) == 6
    assert gcd(100, 25) == 25
    assert gcd(7, 3) == 1
}`,
    hint: 'Replace `return a` at the bottom with `return gcd(b, a % b)`.',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Check the recursive call `gcd(b, a % b)`.' };
      return code.includes('gcd(') && code.includes('%')
        ? { passed: true, feedback: 'Brilliant! Euclidean GCD passed all three recursive assertions.' }
        : { passed: false, feedback: 'Use recursion with `gcd(b, a % b)`.' };
    },
  },
  {
    id: 'nested-data',
    number: '19',
    chapter: 5,
    chapterTitle: 'Deep Language Mastery',
    title: 'Nested structs, indexing & data lookup',
    shortTitle: 'Nested data',
    duration: '5 min',
    concept: 'Composing domain models',
    explanation: [
      'Real software models rich objects by nesting one `struct` inside another — for example, a `Service` holding an `Endpoint` struct (`svc.endpoint.host` and `svc.endpoint.port`).',
      'You can also read specific items from a list by index (`hosts[0]`), starting from `0` for the very first element.',
    ],
    glossary: [
      { term: 'svc.endpoint.host', meaning: 'Chained field access reading `host` inside `endpoint` inside `svc`.' },
      { term: 'hosts[0]', meaning: 'Reads the first item of a list (indexing starts at 0).' },
      { term: 'composition', meaning: 'Building complex data shapes out of smaller, focused structs.' },
    ],
    walkthrough: [
      { line: 'struct Endpoint { host: str, port: i64 }', meaning: 'Small reusable struct for a network address.' },
      { line: 'struct Service { name: str, endpoint: Endpoint }', meaning: 'Embeds `Endpoint` inside `Service`.' },
      { line: 'return "${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"', meaning: 'Reads nested fields cleanly inside interpolation.' },
    ],
    quiz: {
      question: 'Given `let ports = [80, 443, 8080]`, what does `ports[1]` return?',
      options: ['80', '443', '8080'],
      correctIndex: 1,
      explanation: 'List indexes start at 0, so index 0 is `80` and index 1 is `443`.',
    },
    keyTakeaway: 'Compose small structs with chained field access instead of dumping dozens of flat fields into one type.',
    task: 'Return `"${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"` from `format_service` so the test passes.',
    mode: 'test',
    starterCode: `struct Endpoint {
    host: str,
    port: i64
}

struct Service {
    name: str,
    endpoint: Endpoint
}

fn format_service(s: Service) -> str {
    return "\${s.name}"
}

test "formats nested struct fields and list index" {
    let hosts = ["api.local", "backup.local"]
    let primary = Endpoint { host: hosts[0], port: 8080 }
    let svc = Service { name: "gateway", endpoint: primary }
    assert format_service(svc) == "gateway -> api.local:8080"
}`,
    solutionCode: `struct Endpoint {
    host: str,
    port: i64
}

struct Service {
    name: str,
    endpoint: Endpoint
}

fn format_service(s: Service) -> str {
    return "\${s.name} -> \${s.endpoint.host}:\${s.endpoint.port}"
}

test "formats nested struct fields and list index" {
    let hosts = ["api.local", "backup.local"]
    let primary = Endpoint { host: hosts[0], port: 8080 }
    let svc = Service { name: "gateway", endpoint: primary }
    assert format_service(svc) == "gateway -> api.local:8080"
}`,
    hint: 'Change the return line to `return "${s.name} -> ${s.endpoint.host}:${s.endpoint.port}"`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Chapter 5 complete! Next up: production architecture and all capabilities.' }
        : { passed: false, feedback: 'Format both `s.endpoint.host` and `s.endpoint.port` separated by `:`.' };
    },
  },

  // ================= CHAPTER 6: PRODUCTION ARCHITECTURE =================
  {
    id: 'deterministic-clock',
    number: '20',
    chapter: 6,
    chapterTitle: 'Production Architecture',
    title: 'Time without flaky tests (std.clock.Fake)',
    shortTitle: 'FakeClock',
    duration: '5 min',
    concept: 'Deterministic time',
    explanation: [
      'Code that reads the real wall clock is notorious for flaky tests — a test passes on your laptop and fails at midnight in CI. Blood treats time as an explicit capability: `needs { std.clock }`.',
      'In tests, wrap calls in `provide { std.clock.Fake }` and move time forward manually with `std.clock.Fake.set(ms)`. Zero `sleep()`, instant deterministic results.',
    ],
    glossary: [
      { term: 'std.clock.now_ms()', meaning: 'Returns the current time in milliseconds from the active clock provider.' },
      { term: 'std.clock.Fake', meaning: 'A controllable test clock whose value only changes when you call `Fake.set(...)`.' },
      { term: 'flaky test', meaning: 'A test that passes sometimes and fails other times without code changes.' },
    ],
    walkthrough: [
      { line: 'fn is_expired(expires_at: i64) -> bool needs { std.clock } {', meaning: 'Declares that checking expiry reads the clock.' },
      { line: '    return std.clock.now_ms() >= expires_at', meaning: 'Compares active clock time against the deadline.' },
      { line: 'provide { std.clock.Fake } {', meaning: 'Swaps real system time for a frozen test clock.' },
      { line: '    std.clock.Fake.set(5000)', meaning: 'Jumps straight to 5000ms instantly.' },
    ],
    quiz: {
      question: 'What is the biggest advantage of `provide { std.clock.Fake }` over calling `sleep(5000)` in a test?',
      options: ['It uses more RAM', 'Tests run instantaneously and never flake from real clock drift', 'It connects to NTP servers'],
      correctIndex: 1,
      explanation: 'Jumping a fake clock forward takes microseconds and produces identical results on every machine.',
    },
    keyTakeaway: 'Never read wall-clock time invisibly — declare `needs { std.clock }` and freeze time in tests.',
    task: 'Implement `is_expired` to return `std.clock.now_ms() >= expires_at` and pass both clock states.',
    mode: 'test',
    starterCode: `fn is_expired(expires_at: i64) -> bool needs { std.clock } {
    let now = std.clock.now_ms()
    return now > expires_at + 1000
}

test "checks token expiration deterministically" {
    provide { std.clock.Fake } {
        std.clock.Fake.set(1000)
        assert is_expired(2000) == false
        std.clock.Fake.set(2000)
        assert is_expired(2000) == true
        std.clock.Fake.set(2500)
        assert is_expired(2000) == true
    }
}`,
    solutionCode: `fn is_expired(expires_at: i64) -> bool needs { std.clock } {
    let now = std.clock.now_ms()
    return now >= expires_at
}

test "checks token expiration deterministically" {
    provide { std.clock.Fake } {
        std.clock.Fake.set(1000)
        assert is_expired(2000) == false
        std.clock.Fake.set(2000)
        assert is_expired(2000) == true
        std.clock.Fake.set(2500)
        assert is_expired(2000) == true
    }
}`,
    hint: 'Change `return now > expires_at + 1000` to `return now >= expires_at`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Zero-flake clock test passed across all three timestamps!' }
        : { passed: false, feedback: 'A token is expired as soon as `now >= expires_at`.' };
    },
  },
  {
    id: 'http-loopback',
    number: '21',
    chapter: 6,
    chapterTitle: 'Production Architecture',
    title: 'Isolated HTTP clients (http.Call.Loopback)',
    shortTitle: 'Loopback HTTP',
    duration: '5 min',
    concept: 'Offline network testing',
    explanation: [
      'Calling an external API in a function requires both `needs { std.http }` (permission) and `fails { HttpError }` (network failure contract).',
      'Inside tests, `provide { http.Call.Loopback }` intercepts every `std.http.get(...)` call locally in memory — no internet access, no mock frameworks, and instant feedback.',
    ],
    glossary: [
      { term: 'std.http.get(url)', meaning: 'Fetches a response body string from a URL (may fail with `HttpError`).' },
      { term: 'http.Call.Loopback', meaning: 'In-memory HTTP provider that responds locally inside tests.' },
      { term: 'HttpError', meaning: 'Error type raised when a network request fails or has no provider.' },
    ],
    walkthrough: [
      { line: 'fn check_health(url: str) -> str needs { std.http } fails { HttpError } {', meaning: 'Signature exposes both network permission and failure mode.' },
      { line: '    let body = std.http.get(url) ?? ""', meaning: 'Calls HTTP safely with an empty fallback on failure.' },
      { line: '    if body.contains("200") { return "healthy" }', meaning: 'Checks the returned body for status 200.' },
      { line: '    return "down"', meaning: 'Reports unhealthy otherwise.' },
    ],
    quiz: {
      question: 'Which provider lets you test a function with `needs { std.http }` completely offline?',
      options: ['std.sys.MemFs', 'http.Call.Loopback', 'std.clock.Fake'],
      correctIndex: 1,
      explanation: '`http.Call.Loopback` handles HTTP requests locally inside the `provide` block without touching the network.',
    },
    keyTakeaway: 'Declare `needs { std.http } fails { HttpError }` and test network logic offline with `http.Call.Loopback`.',
    task: 'Return `"healthy"` when `body.contains("200")` and `"down"` otherwise, tested via `http.Call.Loopback`.',
    mode: 'test',
    starterCode: `fn check_health(url: str) -> str needs { std.http } fails { HttpError } {
    let body = std.http.get(url) ?? ""
    return "down"
}

test "checks service health via loopback" {
    provide { http.Call.Loopback } {
        let status = check_health("http://local/health")
        assert status == "healthy"
    }
}`,
    solutionCode: `fn check_health(url: str) -> str needs { std.http } fails { HttpError } {
    let body = std.http.get(url) ?? ""
    if body.contains("200") {
        return "healthy"
    }
    return "down"
}

test "checks service health via loopback" {
    provide { http.Call.Loopback } {
        let status = check_health("http://local/health")
        assert status == "healthy"
    }
}`,
    hint: 'Add `if body.contains("200") { return "healthy" }` before `return "down"`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'HTTP health check passed offline using `http.Call.Loopback`!' }
        : { passed: false, feedback: 'Check `body.contains("200")` and return `"healthy"`.' };
    },
  },
  {
    id: 'env-configuration',
    number: '22',
    chapter: 6,
    chapterTitle: 'Production Architecture',
    title: 'Environment config with std.env & MemEnv',
    shortTitle: 'MemEnv',
    duration: '5 min',
    concept: 'Hermetic configuration',
    explanation: [
      'Production apps read secrets and flags from environment variables like `APP_MODE`. Directly reading global env vars leaks state between tests.',
      'In Blood, reading config requires `needs { std.env }`, and `std.env.get` is fallible (`fails { EnvError }`). In tests, `provide { std.env.MemEnv }` gives each test its own clean, isolated environment map.',
    ],
    glossary: [
      { term: 'std.env.get(key)', meaning: 'Reads an environment variable; fails with `EnvError` if unset.' },
      { term: 'std.env.set(key, val)', meaning: 'Sets a variable in the active environment provider.' },
      { term: 'std.env.MemEnv', meaning: 'In-memory test environment isolated from your real OS variables.' },
    ],
    walkthrough: [
      { line: 'fn app_mode() -> str needs { std.env } fails { EnvError } {', meaning: 'Explicitly declares env access and missing-var failure.' },
      { line: '    return std.env.get("APP_MODE") ?? "dev"', meaning: 'Falls back to `"dev"` whenever `APP_MODE` is missing.' },
      { line: 'provide { std.env.MemEnv } {', meaning: 'Creates a fresh isolated env just for this test.' },
      { line: '    std.env.set("APP_MODE", "prod")', meaning: 'Never touches your real shell environment.' },
    ],
    quiz: {
      question: 'If two tests both use `provide { std.env.MemEnv }`, can one test’s `std.env.set` accidentally pollute the other?',
      options: ['Yes, environment vars are always global', 'No, each `MemEnv` test gets an isolated map', 'Only on Linux'],
      correctIndex: 1,
      explanation: 'Every test starts with its own clean `MemEnv`, eliminating order-dependent test bugs.',
    },
    keyTakeaway: 'Model environment config as a capability (`std.env`) and isolate every test with `MemEnv`.',
    task: 'Read `"APP_MODE"` using `std.env.get("APP_MODE") ?? "dev"` so both default and `"prod"` assertions pass.',
    mode: 'test',
    starterCode: `fn app_mode() -> str needs { std.env } fails { EnvError } {
    return "dev"
}

test "defaults to dev when APP_MODE is unset" {
    provide { std.env.MemEnv } {
        assert app_mode() == "dev"
    }
}

test "reads APP_MODE from MemEnv" {
    provide { std.env.MemEnv } {
        std.env.set("APP_MODE", "prod")
        assert app_mode() == "prod"
    }
}`,
    solutionCode: `fn app_mode() -> str needs { std.env } fails { EnvError } {
    return std.env.get("APP_MODE") ?? "dev"
}

test "defaults to dev when APP_MODE is unset" {
    provide { std.env.MemEnv } {
        assert app_mode() == "dev"
    }
}

test "reads APP_MODE from MemEnv" {
    provide { std.env.MemEnv } {
        std.env.set("APP_MODE", "prod")
        assert app_mode() == "prod"
    }
}`,
    hint: 'Replace `return "dev"` with `return std.env.get("APP_MODE") ?? "dev"`.',
    verify: (_stdout, ok, code) => {
      if (!ok) return { passed: false, feedback: 'Make sure both `MemEnv` tests pass.' };
      return code.includes('std.env.get')
        ? { passed: true, feedback: 'Both isolated `MemEnv` tests passed cleanly!' }
        : { passed: false, feedback: 'Call `std.env.get("APP_MODE") ?? "dev"` instead of hardcoding `"dev"`.' };
    },
  },
  {
    id: 'composing-capabilities',
    number: '23',
    chapter: 6,
    chapterTitle: 'Production Architecture',
    title: 'Composing multiple capabilities',
    shortTitle: 'Composition',
    duration: '6 min',
    concept: 'Transitive effects',
    explanation: [
      'Real workflows rarely use just one tool — a logger needs both the clock AND the filesystem. In Blood, list every permission together: `needs { std.sys.Fs, std.clock }`.',
      'Capabilities propagate upward automatically: any caller of `stamp_note` must either declare those same `needs` or satisfy them inside a `provide { std.sys.MemFs, std.clock.Fake }` block.',
    ],
    glossary: [
      { term: 'needs { A, B }', meaning: 'Lists multiple required capabilities in one clear signature.' },
      { term: 'provide { A, B }', meaning: 'Supplies test providers for multiple capabilities at once.' },
      { term: 'transitive', meaning: 'Requirements automatically bubble up from helper functions to their callers.' },
    ],
    walkthrough: [
      { line: 'fn format_entry(ts: i64, msg: str) -> str {', meaning: 'Pure helper: no `needs`, easy to reason about.' },
      { line: '    return "[$ts] $msg"', meaning: 'Formats the log line deterministically.' },
      { line: 'fn stamp_note(path: str, msg: str) needs { std.sys.Fs, std.clock } fails { FsError } {', meaning: 'Thin effectful shell combining disk + clock.' },
      { line: '    provide { std.sys.MemFs, std.clock.Fake } {', meaning: 'Provides both fake tools together for one test.' },
    ],
    quiz: {
      question: 'Why split `format_entry` (pure) from `stamp_note` (`needs { std.sys.Fs, std.clock }`)?',
      options: ['Blood forbids string interpolation in `needs` functions', 'Keeping formatting pure makes logic reusable and pushes side effects to the edges', 'To make files larger'],
      correctIndex: 1,
      explanation: 'Pure core + thin effectful shell is the cleanest architecture for testable, maintainable software.',
    },
    keyTakeaway: 'Keep business logic pure, compose capabilities in `needs { ... }`, and swap them together in `provide { ... }`.',
    task: 'Use `format_entry(now, msg)` inside `stamp_note` and save it via `std.sys.Fs.write_text(path, entry)?` so the test passes.',
    mode: 'test',
    starterCode: `fn format_entry(ts: i64, msg: str) -> str {
    return "[$ts] $msg"
}

fn stamp_note(path: str, msg: str) -> str needs { std.sys.Fs, std.clock } fails { FsError } {
    let now = std.clock.now_ms()
    let entry = msg
    std.sys.Fs.write_text(path, entry)?
    return entry
}

test "writes timestamped note with combined providers" {
    provide { std.sys.MemFs, std.clock.Fake } {
        std.clock.Fake.set(900)
        let written = stamp_note("log.txt", "boot")
        assert written == "[900] boot"
        assert std.sys.Fs.read_text("log.txt") == "[900] boot"
    }
}`,
    solutionCode: `fn format_entry(ts: i64, msg: str) -> str {
    return "[$ts] $msg"
}

fn stamp_note(path: str, msg: str) -> str needs { std.sys.Fs, std.clock } fails { FsError } {
    let now = std.clock.now_ms()
    let entry = format_entry(now, msg)
    std.sys.Fs.write_text(path, entry)?
    return entry
}

test "writes timestamped note with combined providers" {
    provide { std.sys.MemFs, std.clock.Fake } {
        std.clock.Fake.set(900)
        let written = stamp_note("log.txt", "boot")
        assert written == "[900] boot"
        assert std.sys.Fs.read_text("log.txt") == "[900] boot"
    }
}`,
    hint: 'Change `let entry = msg` to `let entry = format_entry(now, msg)`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Pure core + multi-capability shell verified with `MemFs` and `FakeClock`!' }
        : { passed: false, feedback: 'Call `format_entry(now, msg)` before writing to `path`.' };
    },
  },
  {
    id: 'capstone-service',
    number: '24',
    chapter: 6,
    chapterTitle: 'Production Architecture',
    title: 'Capstone: resilient config loader',
    shortTitle: 'Capstone',
    duration: '8 min',
    concept: 'Full Blood architecture',
    explanation: [
      'This capstone brings together the entire Blood toolkit: a payload `enum` (`LoadResult`), a pure parser, `std.sys.Fs` capability declaration, explicit `fails { FsError, ParseError }`, `??` fallbacks, exhaustive `match`, and hermetic `MemFs` tests.',
      'After completing this lesson, you can read, design, debug, and test real Blood services from scratch — and you can keep sharpening your instincts in the Projects tab and Playground.',
    ],
    glossary: [
      { term: 'LoadResult', meaning: 'A sum type distinguishing `.Loaded(port: i64)` from `.Fallback(reason: str)`.' },
      { term: 'pure parser', meaning: 'Parses text without touching the filesystem so it can be tested anywhere.' },
      { term: 'hermetic test', meaning: 'A self-contained test that passes identically offline on any machine.' },
    ],
    walkthrough: [
      { line: 'fn parse_port(raw: str) -> LoadResult {', meaning: 'Pure function returning a rich enum instead of magic numbers.' },
      { line: '    let port = std.num.parse_i64(raw.trim()) ?? -1', meaning: 'Uses `-1` sentinel internally to detect parse failure.' },
      { line: '    if port < 1 { return .Fallback(reason: "invalid") }', meaning: 'Rejects unparseable or non-positive ports.' },
      { line: '    return .Loaded(port: port)', meaning: 'Carries the validated port inside `.Loaded`.' },
    ],
    quiz: {
      question: 'Why does returning `LoadResult` (`.Loaded` / `.Fallback`) beat returning a plain integer like `8080`?',
      options: ['Integers cannot equal 8080', 'Callers can tell whether `8080` came from the file or from a fallback', 'It disables type checking'],
      correctIndex: 1,
      explanation: 'Sum types preserve the *reason* behind a value, enabling clear logging and exhaustive matching.',
    },
    keyTakeaway: 'Model outcomes with enums, isolate pure parsing, declare `needs`/`fails`, and verify every edge case hermetically.',
    task: 'Finish `load_port` so it reads `path` via `std.sys.Fs.read_text(path) ?? ""`, parses it with `parse_port`, and handles empty files as `.Fallback(reason: "missing")` — passing all 3 tests.',
    mode: 'test',
    starterCode: `enum LoadResult {
    .Loaded(port: i64),
    .Fallback(reason: str)
}

fn parse_port(raw: str) -> LoadResult {
    let trimmed = raw.trim()
    if trimmed.len() == 0 {
        return .Fallback(reason: "missing")
    }
    let port = std.num.parse_i64(trimmed) ?? -1
    if port < 1 {
        return .Fallback(reason: "invalid")
    }
    return .Loaded(port: port)
}

fn describe_load(res: LoadResult) -> str {
    match res {
        .Loaded(port) => "port:$port",
        .Fallback(reason) => "fallback:$reason",
    }
}

fn load_port(path: str) -> LoadResult needs { std.sys.Fs } fails { FsError, ParseError } {
    return .Fallback(reason: "missing")
}

test "loads valid port from MemFs" {
    provide { std.sys.MemFs } {
        std.sys.Fs.write_text("port.txt", "  3000 ")?
        assert describe_load(load_port("port.txt")) == "port:3000"
    }
}

test "reports invalid port cleanly" {
    provide { std.sys.MemFs } {
        std.sys.Fs.write_text("port.txt", "abc")?
        assert describe_load(load_port("port.txt")) == "fallback:invalid"
    }
}

test "reports missing file cleanly" {
    provide { std.sys.MemFs } {
        assert describe_load(load_port("nope.txt")) == "fallback:missing"
    }
}`,
    solutionCode: `enum LoadResult {
    .Loaded(port: i64),
    .Fallback(reason: str)
}

fn parse_port(raw: str) -> LoadResult {
    let trimmed = raw.trim()
    if trimmed.len() == 0 {
        return .Fallback(reason: "missing")
    }
    let port = std.num.parse_i64(trimmed) ?? -1
    if port < 1 {
        return .Fallback(reason: "invalid")
    }
    return .Loaded(port: port)
}

fn describe_load(res: LoadResult) -> str {
    match res {
        .Loaded(port) => "port:$port",
        .Fallback(reason) => "fallback:$reason",
    }
}

fn load_port(path: str) -> LoadResult needs { std.sys.Fs } fails { FsError, ParseError } {
    let raw = std.sys.Fs.read_text(path) ?? ""
    return parse_port(raw)
}

test "loads valid port from MemFs" {
    provide { std.sys.MemFs } {
        std.sys.Fs.write_text("port.txt", "  3000 ")?
        assert describe_load(load_port("port.txt")) == "port:3000"
    }
}

test "reports invalid port cleanly" {
    provide { std.sys.MemFs } {
        std.sys.Fs.write_text("port.txt", "abc")?
        assert describe_load(load_port("port.txt")) == "fallback:invalid"
    }
}

test "reports missing file cleanly" {
    provide { std.sys.MemFs } {
        assert describe_load(load_port("nope.txt")) == "fallback:missing"
    }
}`,
    hint: 'Inside `load_port`, write `let raw = std.sys.Fs.read_text(path) ?? ""` and then `return parse_port(raw)`.',
    verify: (_stdout, ok) => {
      return ok
        ? { passed: true, feedback: 'Mastery achieved! You completed all 24 lessons across 6 chapters of Blood.' }
        : { passed: false, feedback: 'Read `path` with `std.sys.Fs.read_text(path) ?? ""` and pass it to `parse_port(raw)`.' };
    },
  },
];
