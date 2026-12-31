/**
 * Automated verification suite for JS — Learn Out Loud.
 * Runs all lessons, starters, solutions, mini-examples, quick steps, debug lab,
 * projects, and docs through the exact same runner script preamble used by the site.
 *
 * Fails with exit code 1 if:
 * - any lesson is marked comingSoon / empty
 * - any solution fails tests or throws
 * - any starter passes tests (already solved!)
 * - any mini-example throws unexpectedly or differs from its stored expectedOutput
 * - any lesson references w3schools or blood comparisons
 * - any prose contains unbalanced/raw ** or backticks when checked
 * - any lesson has fewer than 2 quiz questions
 * - any lesson has fewer than 4 explanation paragraphs or fewer than 2 walkthrough lines
 * - any lesson has fewer than 2 gotchas
 * - the quiz UI does not shuffle options in both lesson and review modes
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CHAPTERS, LESSONS, QUICK_STEPS } from '../src/data/curriculum';
import { DEBUG_CHALLENGES } from '../src/data/debugLab';
import { PROJECTS } from '../src/data/projects';
import { DOC_ENTRIES } from '../src/data/docs';
import { createRunnerScript } from '../src/runner/jsRunner';
import type { Lesson } from '../src/types';

interface SimResult {
  ok: boolean;
  logs: Array<{ level: string; args: string[] }>;
  assertions: Array<{ passed: boolean; message: string }>;
  error?: { name: string; message: string };
  testsPassed: boolean;
}

/** Minimal DOM shim for Node CLI verification of DOM lessons (real iframe runs in browser) */
function makeMinimalDomShim(html = '') {
  const attrs = new Map<string, Map<string, string>>();
  const byId = new Map<string, any>();

  const makeEl = (tag: string, id = '', cls = '', text = '') => {
    const classSet = new Set(cls ? cls.split(/\s+/).filter(Boolean) : []);
    const listeners = new Map<string, Array<(ev: any) => void>>();
    const children: any[] = [];
    const elAttrs = new Map<string, string>();
    if (id) elAttrs.set('id', id);
    if (cls) elAttrs.set('class', cls);
    const dataset: Record<string, string> = {};
    const style: Record<string, string> = {};

    const el: any = {
      nodeType: 1,
      tagName: tag.toUpperCase(),
      nodeName: tag.toUpperCase(),
      get id() { return elAttrs.get('id') || ''; },
      set id(v: string) { elAttrs.set('id', String(v)); if (v) byId.set(String(v), el); },
      get className() { return Array.from(classSet).join(' '); },
      set className(v: string) {
        classSet.clear();
        String(v).split(/\s+/).filter(Boolean).forEach((c) => classSet.add(c));
        elAttrs.set('class', el.className);
      },
      textContent: text,
      innerText: text,
      innerHTML: text,
      value: '',
      checked: false,
      disabled: false,
      hidden: false,
      type: 'text',
      style,
      dataset,
      children,
      parentElement: null as any,
      classList: {
        add: (...cs: string[]) => cs.forEach((c) => classSet.add(c)),
        remove: (...cs: string[]) => cs.forEach((c) => classSet.delete(c)),
        toggle: (c: string, force?: boolean) => {
          const on = force !== undefined ? force : !classSet.has(c);
          if (on) classSet.add(c); else classSet.delete(c);
          return on;
        },
        contains: (c: string) => classSet.has(c),
      },
      setAttribute: (k: string, v: string) => {
        elAttrs.set(k, String(v));
        if (k === 'id') byId.set(String(v), el);
        if (k === 'class') el.className = String(v);
        if (k.startsWith('data-')) {
          const dk = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
          dataset[dk] = String(v);
        }
      },
      getAttribute: (k: string) => elAttrs.get(k) ?? null,
      removeAttribute: (k: string) => elAttrs.delete(k),
      hasAttribute: (k: string) => elAttrs.has(k),
      append: (...nodes: any[]) => nodes.forEach((n) => {
        if (typeof n === 'string') { el.textContent += n; return; }
        if (n && n._isFragment) { n.children.forEach((c: any) => { c.parentElement = el; children.push(c); }); n.children.length = 0; return; }
        if (n) { n.parentElement = el; children.push(n); }
      }),
      appendChild: (n: any) => { el.append(n); return n; },
      replaceChildren: (...nodes: any[]) => { children.length = 0; el.append(...nodes); },
      remove: () => {
        if (el.parentElement) {
          const i = el.parentElement.children.indexOf(el);
          if (i >= 0) el.parentElement.children.splice(i, 1);
        }
      },
      addEventListener: (type: string, fn: (ev: any) => void, opts?: any) => {
        const list = listeners.get(type) ?? [];
        const wrapped = opts?.once ? (ev: any) => { el.removeEventListener(type, wrapped); fn(ev); } : fn;
        list.push(wrapped);
        listeners.set(type, list);
      },
      removeEventListener: (type: string, fn: (ev: any) => void) => {
        const list = listeners.get(type) ?? [];
        listeners.set(type, list.filter((f) => f !== fn));
      },
      dispatchEvent: (ev: any) => {
        const eventObj = Object.assign({ target: el, currentTarget: el, preventDefault() { this.defaultPrevented = true; }, stopPropagation() { this._stopped = true; }, defaultPrevented: false, _stopped: false }, ev);
        let cur: any = el;
        while (cur) {
          eventObj.currentTarget = cur;
          const list = cur._listeners?.get(eventObj.type) ?? [];
          for (const fn of [...list]) fn(eventObj);
          if (eventObj._stopped) break;
          cur = cur.parentElement;
        }
        return !eventObj.defaultPrevented;
      },
      click: () => el.dispatchEvent({ type: 'click' }),
      matches: (sel: string) => {
        if (sel.startsWith('#')) return el.id === sel.slice(1);
        if (sel.startsWith('.')) return classSet.has(sel.slice(1));
        const tagMatch = sel.match(/^([a-z0-9-]+)(.*)$/i);
        if (tagMatch) {
          if (el.tagName.toLowerCase() !== tagMatch[1].toLowerCase()) return false;
          const rest = tagMatch[2];
          if (!rest) return true;
          const clsMatches = [...rest.matchAll(/\.([a-z0-9_-]+)/gi)].map((m) => m[1]);
          return clsMatches.every((c) => classSet.has(c));
        }
        return false;
      },
      closest: (sel: string) => {
        let cur: any = el;
        while (cur) {
          if (cur.matches?.(sel)) return cur;
          cur = cur.parentElement;
        }
        return null;
      },
      querySelectorAll: (sel: string) => {
        const parts = sel.trim().split(/\s+/).filter(Boolean);
        const out: any[] = [];
        const walkMatch = (root: any, s: string) => {
          const found: any[] = [];
          const walk = (node: any) => {
            for (const c of node.children) {
              if (c.matches?.(s)) found.push(c);
              walk(c);
            }
          };
          walk(root);
          return found;
        };
        let current = [el];
        for (const p of parts) {
          const next: any[] = [];
          const seen = new Set<any>();
          for (const node of current) {
            for (const hit of walkMatch(node, p)) {
              if (!seen.has(hit)) {
                seen.add(hit);
                next.push(hit);
              }
            }
          }
          current = next;
        }
        out.push(...current);
        return out;
      },
      querySelector: (sel: string) => el.querySelectorAll(sel)[0] ?? null,
      checkValidity: () => el.value !== '',
      animate: () => ({ finished: Promise.resolve(), cancel() {} }),
      getContext: () => {
        const calls: any[] = [];
        return {
          _calls: calls,
          fillStyle: '',
          strokeStyle: '',
          lineWidth: 1,
          font: '',
          fillRect: (...a: any[]) => calls.push(['fillRect', ...a]),
          strokeRect: (...a: any[]) => calls.push(['strokeRect', ...a]),
          clearRect: (...a: any[]) => calls.push(['clearRect', ...a]),
          beginPath: () => calls.push(['beginPath']),
          arc: (...a: any[]) => calls.push(['arc', ...a]),
          moveTo: (...a: any[]) => calls.push(['moveTo', ...a]),
          lineTo: (...a: any[]) => calls.push(['lineTo', ...a]),
          fill: () => calls.push(['fill']),
          stroke: () => calls.push(['stroke']),
          fillText: (...a: any[]) => calls.push(['fillText', ...a]),
        };
      },
      showModal: () => { el.open = true; },
      close: () => { el.open = false; },
      _listeners: listeners,
    };
    if (id) byId.set(id, el);
    return el;
  };

  const body = makeEl('body');
  // Stack-based parser for nested elements, attributes, and inner text from htmlTemplate
  const voidTags = new Set(['input', 'br', 'hr', 'img', 'meta', 'link']);
  const stack: any[] = [body];
  const tokenRe = /<\/([a-z0-9-]+)\s*>|<([a-z0-9-]+)([^>]*?)(\/?)>|([^<]+)/gi;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(html)) !== null) {
    if (m[1]) {
      const closeTag = m[1].toUpperCase();
      for (let i = stack.length - 1; i > 0; i -= 1) {
        if (stack[i].tagName === closeTag) {
          stack.length = i;
          break;
        }
      }
    } else if (m[2]) {
      const tag = m[2];
      const attrStr = m[3] || '';
      const selfClosing = m[4] === '/' || voidTags.has(tag.toLowerCase());
      const idM = attrStr.match(/id=["']([^"']+)["']/i);
      const clsM = attrStr.match(/class=["']([^"']+)["']/i);
      const el = makeEl(tag, idM?.[1] || '', clsM?.[1] || '', '');
      const valM = attrStr.match(/value=["']([^"']*)["']/i);
      if (valM) el.value = valM[1];
      const dataMatches = attrStr.matchAll(/data-([a-z-]+)=["']([^"']*)["']/gi);
      for (const dm of dataMatches) el.setAttribute(`data-${dm[1]}`, dm[2]);
      stack[stack.length - 1].append(el);
      if (!selfClosing) stack.push(el);
    } else if (m[5]) {
      const txt = m[5].trim();
      if (txt && stack.length > 1) {
        const cur = stack[stack.length - 1];
        cur.textContent = cur.textContent ? `${cur.textContent} ${txt}` : txt;
        cur.innerText = cur.textContent;
        cur.innerHTML = cur.textContent;
      }
    }
  }
  attrs.clear();

  const doc: any = {
    body,
    documentElement: body,
    title: 'JS Test',
    cookie: '',
    createElement: (tag: string) => makeEl(tag),
    createDocumentFragment: () => ({ _isFragment: true, children: [] as any[], append(...ns: any[]) { this.children.push(...ns); } }),
    getElementById: (id: string) => byId.get(id) ?? body.querySelector(`#${id}`),
    querySelector: (sel: string) => body.querySelector(sel),
    querySelectorAll: (sel: string) => body.querySelectorAll(sel),
    addEventListener: (t: string, fn: any) => body.addEventListener(t, fn),
  };

  const win: any = {
    document: doc,
    innerWidth: 1280,
    innerHeight: 720,
    screen: { width: 1920, height: 1080 },
    location: { href: 'https://example.test/learn?tab=dom#top', pathname: '/learn', search: '?tab=dom', hash: '#top', origin: 'https://example.test' },
    history: { length: 1, state: null, pushState(s: any, _: any, u: string) { this.state = s; this.length += 1; win.location.href = u; }, replaceState(s: any) { this.state = s; } },
    navigator: {
      language: 'fa-IR',
      userAgent: 'VerifyBot/1.0',
      onLine: true,
      geolocation: {
        getCurrentPosition: (ok: any) => ok({ coords: { latitude: 35.6892, longitude: 51.389 } }),
      },
    },
    requestAnimationFrame: (cb: any) => setTimeout(() => cb(performance.now()), 16),
    cancelAnimationFrame: (id: any) => clearTimeout(id),
    Event: class { constructor(public type: string) {} },
  };
  return { document: doc, window: win };
}

async function runCode(
  code: string,
  testCode = '',
  opts: { useDom?: boolean; html?: string; maxWaitMs?: number } = {}
): Promise<SimResult> {
  const { script } = createRunnerScript(code, testCode, false, {
    maxWaitMs: opts.maxWaitMs ?? 800,
    isDomIframe: false,
  });

  const domShim = opts.useDom ? makeMinimalDomShim(opts.html) : null;

  return new Promise((resolve) => {
    const mockSelf = {
      postMessage(msg: any) {
        if (msg.type === 'done') {
          const total = msg.assertions.length;
          const okCount = msg.assertions.filter((a: any) => a.passed).length;
          resolve({
            ok: Boolean(msg.ok),
            logs: msg.logs,
            assertions: msg.assertions,
            error: msg.error,
            testsPassed: Boolean(msg.ok) && total > 0 && okCount === total,
          });
        }
      },
    };
    try {
      const fn = domShim
        ? new Function('self', 'document', 'window', 'navigator', 'location', 'history', 'requestAnimationFrame', 'cancelAnimationFrame', 'Event', script)
        : new Function('self', script);
      if (domShim) {
        fn(
          mockSelf,
          domShim.document,
          domShim.window,
          domShim.window.navigator,
          domShim.window.location,
          domShim.window.history,
          domShim.window.requestAnimationFrame,
          domShim.window.cancelAnimationFrame,
          domShim.window.Event
        );
      } else {
        fn(mockSelf);
      }
    } catch (err: any) {
      resolve({
        ok: false,
        logs: [],
        assertions: [],
        error: { name: err?.name || 'Error', message: err?.message || String(err) },
        testsPassed: false,
      });
    }
  });
}

function checkTextQuality(label: string, text: string, errors: string[]) {
  if (/w3schools/i.test(text)) {
    errors.push(`[source-mention] ${label}: contains "w3schools"`);
  }
  // Check for unbalanced raw ** and backtick fences (including `` ` ``)
  let boldCount = 0;
  let unclosedCode = false;
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '`') {
      let tickLen = 0;
      while (text[i + tickLen] === '`') tickLen += 1;
      const fence = '`'.repeat(tickLen);
      const close = text.indexOf(fence, i + tickLen);
      if (close === -1) {
        unclosedCode = true;
        break;
      }
      i = close + tickLen - 1;
      continue;
    }
    if (text[i] === '*' && text[i + 1] === '*') {
      boldCount += 1;
      i += 1;
    }
  }
  if (unclosedCode) {
    errors.push(`[unclosed-backtick] ${label}: "${text.slice(0, 80)}"`);
  }
  if (boldCount % 2 !== 0) {
    errors.push(`[unbalanced-bold] ${label}: "${text.slice(0, 80)}"`);
  }
}

function auditLessonText(lesson: Lesson, errors: string[]) {
  const texts: Array<[string, string]> = [
    [`${lesson.id}.title.fa`, lesson.title.fa],
    [`${lesson.id}.title.en`, lesson.title.en],
    [`${lesson.id}.shortTitle.fa`, lesson.shortTitle.fa],
    [`${lesson.id}.shortTitle.en`, lesson.shortTitle.en],
    [`${lesson.id}.objective.fa`, lesson.objective.fa],
    [`${lesson.id}.objective.en`, lesson.objective.en],
    [`${lesson.id}.hint.fa`, lesson.hint.fa],
    [`${lesson.id}.hint.en`, lesson.hint.en],
  ];
  lesson.explanation.forEach((p, i) => {
    texts.push([`${lesson.id}.explanation[${i}].fa`, p.fa]);
    texts.push([`${lesson.id}.explanation[${i}].en`, p.en]);
  });
  lesson.keyTakeaways.forEach((k, i) => {
    texts.push([`${lesson.id}.keyTakeaways[${i}].fa`, k.fa]);
    texts.push([`${lesson.id}.keyTakeaways[${i}].en`, k.en]);
  });
  (lesson.miniExamples ?? []).forEach((ex, i) => {
    texts.push([`${lesson.id}.miniExamples[${i}].title.fa`, ex.title.fa]);
    texts.push([`${lesson.id}.miniExamples[${i}].title.en`, ex.title.en]);
    if (ex.note) {
      texts.push([`${lesson.id}.miniExamples[${i}].note.fa`, ex.note.fa]);
      texts.push([`${lesson.id}.miniExamples[${i}].note.en`, ex.note.en]);
    }
  });
  (lesson.gotchas ?? []).forEach((g, i) => {
    texts.push([`${lesson.id}.gotchas[${i}].title.fa`, g.title.fa]);
    texts.push([`${lesson.id}.gotchas[${i}].why.fa`, g.why.fa]);
    texts.push([`${lesson.id}.gotchas[${i}].why.en`, g.why.en]);
    // Flag comment-only gotchas
    const strippedBad = g.bad.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    const strippedGood = g.good.replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (!strippedBad || !strippedGood) {
      errors.push(`[comment-only-gotcha] ${lesson.id}.gotchas[${i}]`);
    }
  });
  for (const [label, value] of texts) {
    checkTextQuality(label, value, errors);
  }
}

async function main() {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  console.log(`Checking ${CHAPTERS.length} chapters, ${LESSONS.length} lessons, ${QUICK_STEPS.length} quick steps, ${DEBUG_CHALLENGES.length} debug challenges, ${PROJECTS.length} projects, ${DOC_ENTRIES.length} docs...`);

  for (const ch of CHAPTERS) {
    checkTextQuality(`${ch.id}.title.fa`, ch.title.fa, errors);
    checkTextQuality(`${ch.id}.title.en`, ch.title.en, errors);
    checkTextQuality(`${ch.id}.desc.fa`, ch.description.fa, errors);
    checkTextQuality(`${ch.id}.desc.en`, ch.description.en, errors);
  }

  for (const lesson of LESSONS) {
    if (seenIds.has(lesson.id)) errors.push(`[duplicate-id] ${lesson.id}`);
    seenIds.add(lesson.id);

    if (lesson.comingSoon) {
      errors.push(`[placeholder] ${lesson.id} is still marked comingSoon`);
      continue;
    }
    if (!lesson.explanation.length || !lesson.solutionCode.trim() || !lesson.testCode.trim()) {
      errors.push(`[empty-lesson] ${lesson.id}`);
      continue;
    }
    if ((lesson.comparisons as any)?.blood) {
      errors.push(`[blood-comparison] ${lesson.id}`);
    }
    if (lesson.starterCode.trim() === lesson.solutionCode.trim()) {
      errors.push(`[starter-equals-solution] ${lesson.id}`);
    }
    const quizCount = (lesson.quizzes ?? [lesson.quiz]).length;
    if (quizCount < 2) {
      errors.push(`[few-quizzes] ${lesson.id}: only ${quizCount} quiz question(s)`);
    }
    if (lesson.explanation.length < 4) {
      errors.push(`[thin-explanation] ${lesson.id}: only ${lesson.explanation.length} paragraph(s) (need >= 4)`);
    }
    const walkthroughCount = lesson.walkthrough?.length ?? 0;
    if (walkthroughCount < 2) {
      errors.push(`[thin-walkthrough] ${lesson.id}: only ${walkthroughCount} walkthrough line(s) (need >= 2)`);
    }
    const gotchaCount = lesson.gotchas?.length ?? 0;
    if (gotchaCount < 2) {
      errors.push(`[few-gotchas] ${lesson.id}: only ${gotchaCount} gotcha(s) (need >= 2)`);
    }

    auditLessonText(lesson, errors);

    const opts = { useDom: Boolean(lesson.hasDomPreview), html: lesson.htmlTemplate ?? '' };

    // 1. Solution MUST pass
    const sol = await runCode(lesson.solutionCode, lesson.testCode, opts);
    if (!sol.testsPassed) {
      errors.push(`[solution-fail] ${lesson.id}: ok=${sol.ok} err=${sol.error?.name}:${sol.error?.message} assertions=${JSON.stringify(sol.assertions)}`);
    }

    // 2. Starter MUST NOT pass
    const st = await runCode(lesson.starterCode, lesson.testCode, opts);
    if (st.testsPassed) {
      errors.push(`[starter-passes] ${lesson.id}: starter already passes tests!`);
    }

    // 3. Mini-examples MUST NOT throw & must match expectedOutput if provided
    for (let i = 0; i < (lesson.miniExamples?.length ?? 0); i += 1) {
      const ex = lesson.miniExamples![i];
      const er = await runCode(ex.code, '', opts);
      if (!er.ok) {
        errors.push(`[example-throw] ${lesson.id}.miniExamples[${i}]: ${er.error?.name}: ${er.error?.message}`);
      } else if (ex.expectedOutput !== undefined) {
        const actual = er.logs.map((l) => l.args.join(' ')).join('\n').trim();
        const expected = ex.expectedOutput.trim();
        if (actual !== expected) {
          errors.push(`[example-output-mismatch] ${lesson.id}.miniExamples[${i}]: expected=${JSON.stringify(expected)} actual=${JSON.stringify(actual)}`);
        }
      }
    }
  }

  // Quick Start steps
  for (const step of QUICK_STEPS) {
    checkTextQuality(`qs.${step.id}.title.fa`, step.title.fa, errors);
    checkTextQuality(`qs.${step.id}.prompt.fa`, step.prompt.fa, errors);
    const r = await runCode(step.starterCode, step.testCode);
    if (r.testsPassed) {
      errors.push(`[quickstep-starter-passes] ${step.id}`);
    }
  }

  // Debug Lab
  for (const item of DEBUG_CHALLENGES) {
    checkTextQuality(`dbg.${item.id}.title.fa`, item.title.fa, errors);
    checkTextQuality(`dbg.${item.id}.symptom.fa`, item.symptom.fa, errors);
    const sol = await runCode(item.solutionCode, item.testCode);
    if (!sol.testsPassed) {
      errors.push(`[debug-solution-fail] ${item.id}: ${sol.error?.message} ${JSON.stringify(sol.assertions)}`);
    }
    const broken = await runCode(item.brokenCode, item.testCode);
    if (broken.testsPassed) {
      errors.push(`[debug-broken-passes] ${item.id}`);
    }
  }

  // Projects
  for (const p of PROJECTS) {
    checkTextQuality(`proj.${p.id}.title.fa`, p.title.fa, errors);
    checkTextQuality(`proj.${p.id}.desc.fa`, p.description.fa, errors);
    const sol = await runCode(p.solutionCode, p.testCode);
    if (!sol.testsPassed) {
      errors.push(`[project-solution-fail] ${p.id}: ${sol.error?.message} ${JSON.stringify(sol.assertions)}`);
    }
    const st = await runCode(p.starterCode, p.testCode);
    if (st.testsPassed) {
      errors.push(`[project-starter-passes] ${p.id}`);
    }
  }

  // Docs examples
  for (const d of DOC_ENTRIES) {
    checkTextQuality(`doc.${d.id}.summary.fa`, d.summary.fa, errors);
    checkTextQuality(`doc.${d.id}.summary.en`, d.summary.en, errors);
    const er = await runCode(d.example);
    if (!er.ok) {
      errors.push(`[doc-example-throw] ${d.id}: ${er.error?.name}: ${er.error?.message}`);
    }
  }

  // Quiz option shuffling check (CurriculumTab + ReviewTab)
  try {
    const learnViewSrc = readFileSync(resolve(process.cwd(), 'src/components/LearnView.tsx'), 'utf8');
    const importsShuffler = /import\s*\{[^}]*\bgetShuffledQuizOptions\b[^}]*\}\s*from\s*['"]\.\.\/utils\/quizShuffle['"]/.test(learnViewSrc);
    const callMatches = learnViewSrc.match(/\bgetShuffledQuizOptions\s*\(/g) ?? [];
    if (!importsShuffler || callMatches.length < 2) {
      errors.push(`[quiz-not-shuffled] src/components/LearnView.tsx: expected getShuffledQuizOptions import and >= 2 calls (lesson & review quizzes), found import=${importsShuffler}, calls=${callMatches.length}`);
    }
  } catch (err: any) {
    errors.push(`[quiz-not-shuffled] unable to read src/components/LearnView.tsx: ${err?.message || String(err)}`);
  }

  if (errors.length > 0) {
    console.error(`\nFAILED with ${errors.length} error(s):`);
    for (const e of errors.slice(0, 60)) console.error(' -', e);
    if (errors.length > 60) console.error(` ... and ${errors.length - 60} more`);
    process.exit(1);
  }

  console.log('\nALL CHECKS PASSED! 0 errors.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
