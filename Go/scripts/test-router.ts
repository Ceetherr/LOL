import assert from 'node:assert/strict';
import { buildHashRoute, loadSharedFilesFromHash, parseHashRoute } from '../src/lib/router';

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed++;
}

check('home routes', () => {
  assert.deepEqual(parseHashRoute(''), { view: 'home' });
  assert.deepEqual(parseHashRoute('#'), { view: 'home' });
  assert.deepEqual(parseHashRoute('#/'), { view: 'home' });
  assert.deepEqual(parseHashRoute('#/unknown'), { view: 'home' });
  assert.equal(buildHashRoute({ view: 'home' }), '#/');
});

check('top-level views', () => {
  assert.deepEqual(parseHashRoute('#/playground'), { view: 'playground' });
  assert.deepEqual(parseHashRoute('#/docs'), { view: 'docs' });
  assert.deepEqual(parseHashRoute('#/examples'), { view: 'examples' });
  assert.equal(buildHashRoute({ view: 'playground' }), '#/playground');
  assert.equal(buildHashRoute({ view: 'docs' }), '#/docs');
  assert.equal(buildHashRoute({ view: 'examples' }), '#/examples');
});

check('learn tabs and item routes', () => {
  assert.deepEqual(parseHashRoute('#/learn/start'), { view: 'learn', learnTab: 'start' });
  assert.deepEqual(parseHashRoute('#/learn/quickstart'), { view: 'learn', learnTab: 'quickstart' });
  assert.deepEqual(parseHashRoute('#/learn/review'), { view: 'learn', learnTab: 'review' });
  assert.deepEqual(parseHashRoute('#/learn/mastery'), { view: 'learn', learnTab: 'mastery' });
  assert.deepEqual(parseHashRoute('#/learn/lesson/ch03-02'), {
    view: 'learn',
    learnTab: 'curriculum',
    lessonId: 'ch03-02',
  });
  assert.deepEqual(parseHashRoute('#/learn/debug/dbg-04'), {
    view: 'learn',
    learnTab: 'debug',
    debugId: 'dbg-04',
  });
  assert.deepEqual(parseHashRoute('#/learn/projects/proj-03'), {
    view: 'learn',
    learnTab: 'projects',
    projectId: 'proj-03',
  });

  assert.equal(buildHashRoute({ view: 'learn', learnTab: 'curriculum', lessonId: 'ch03-02' }), '#/learn/lesson/ch03-02');
  assert.equal(buildHashRoute({ view: 'learn', learnTab: 'debug', debugId: 'dbg-04' }), '#/learn/debug/dbg-04');
  assert.equal(buildHashRoute({ view: 'learn', learnTab: 'projects', projectId: 'proj-03' }), '#/learn/projects/proj-03');
});

check('#play= share link round-trip with UTF-8 Persian comments', () => {
  const files = [
    { name: 'main.go', content: 'package main\n// سلام دنیا\nfunc main() { println("ok") }\n' },
    { name: 'helper.go', content: 'package main\nfunc helper() int { return 7 }\n' },
  ];
  const bytes = new TextEncoder().encode(JSON.stringify(files));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  const hash = `#play=${encodeURIComponent(btoa(bin))}`;

  assert.deepEqual(loadSharedFilesFromHash(hash), files);
  assert.deepEqual(parseHashRoute(hash), { view: 'playground', sharedFiles: files });
  assert.equal(loadSharedFilesFromHash('#play=not-valid-base64!!!'), null);
});

console.log(`ROUTER TESTS PASSED: ${passed}`);
