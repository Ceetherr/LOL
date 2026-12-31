import { BookmarkPlus, Check, Copy, FilePlus, Play, ShieldCheck, Trash2, Wand2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { GoCodeEditor } from '../components/GoCodeEditor';
import { RunResultSummary, StepTracer } from '../components/RunOutputPanel';
import { SectionLayout } from '../components/SectionLayout';
import { Stamp } from '../components/Stamp';
import { CURATED_EXAMPLES } from '../data/examples';
import { runGoFiles } from '../lib/goEngine';
import { formatGoCode } from '../lib/goFmt';
import { checkGoAST, parseGoFile } from '../lib/goParser';
import { typeCheckGoFiles } from '../lib/goTypeCheck';
import { UI } from '../lib/i18n';
import { runGoFilesWithApi } from '../lib/remoteRunner';
import { playFeedbackTone } from '../lib/sound';
import { readStorage, STORAGE_KEYS, writeStorage } from '../lib/storage';
import type { Diagnostic, GoRunResult, Lang, PlaygroundFile, SavedSnippet, SymbolInfo } from '../types';

interface PlaygroundViewProps {
  lang: Lang;
  files: PlaygroundFile[];
  onFilesChange: (next: PlaygroundFile[]) => void;
}

type RightTab = 'output' | 'diagnostics' | 'visualizer' | 'trace' | 'symbols';

export function PlaygroundView({ lang, files, onFilesChange }: PlaygroundViewProps) {
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [rightTab, setRightTab] = useState<RightTab>('output');
  const [result, setResult] = useState<GoRunResult | null>(() => runGoFiles(files, { mode: 'run' }));
  const [runningMode, setRunningMode] = useState<'run' | 'test' | null>(null);
  const runReqRef = useRef(0);
  const [activeTraceLine, setActiveTraceLine] = useState<number | undefined>(undefined);
  const [splitPct, setSplitPct] = useState(55);
  const draggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [addingFile, setAddingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [savingSnippet, setSavingSnippet] = useState(false);
  const [snippetTitle, setSnippetTitle] = useState('');
  const [savedSnippets, setSavedSnippets] = useState<SavedSnippet[]>(() =>
    readStorage<SavedSnippet[]>(STORAGE_KEYS.playgroundSnippets, []),
  );
  const [copiedShare, setCopiedShare] = useState(false);

  const safeIdx = Math.min(activeFileIdx, Math.max(0, files.length - 1));
  const currentFile = files[safeIdx] ?? files[0];

  // Live AST diagnostics & symbols for active file
  const { liveDiags, liveSymbols } = useMemo<{ liveDiags: Diagnostic[]; liveSymbols: SymbolInfo[] }>(() => {
    const parsedAll = files.map((f) => ({ file: f, parsed: parseGoFile(f.content, f.name) }));
    const active = parsedAll[safeIdx] ?? parsedAll[0];
    const checked = checkGoAST(active.parsed.ast, active.file.content, active.file.name.endsWith('_test.go'));
    const typeDiags = typeCheckGoFiles(
      parsedAll.filter((p) => !p.file.name.endsWith('_test.go') || active.file.name.endsWith('_test.go')).map((p) => p.parsed.ast)
    );
    return {
      liveDiags: [...active.parsed.errors, ...checked.diagnostics, ...typeDiags],
      liveSymbols: checked.symbols,
    };
  }, [files, safeIdx]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!draggingRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const raw = ((e.clientX - rect.left) / rect.width) * 100;
      const pct = lang === 'fa' ? 100 - raw : raw;
      setSplitPct(Math.max(32, Math.min(72, pct)));
    };
    const onUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [lang]);

  const updateCurrentContent = (nextCode: string) => {
    const copy = files.map((f, idx) => (idx === safeIdx ? { ...f, content: nextCode } : f));
    onFilesChange(copy);
    setActiveTraceLine(undefined);
  };

  const executeFiles = async (targetFiles: PlaygroundFile[], mode: 'run' | 'test' | 'check') => {
    if (mode === 'check') {
      const res = runGoFiles(targetFiles, { mode: 'check' });
      setResult(res);
      setActiveTraceLine(undefined);
      setRightTab('diagnostics');
      playFeedbackTone(res.ok ? 'pass' : 'fail');
      return;
    }

    const reqId = ++runReqRef.current;
    setRunningMode(mode);
    const res = await runGoFilesWithApi(targetFiles, { mode });
    if (runReqRef.current !== reqId) return;
    setRunningMode(null);
    setResult(res);
    setActiveTraceLine(undefined);
    if (!(res.concurrencyEvents.length > 0 && rightTab === 'output')) {
      setRightTab('output');
    }
    playFeedbackTone(res.ok ? 'pass' : 'fail');
  };

  const executeMode = (mode: 'run' | 'test' | 'check') => {
    void executeFiles(files, mode);
  };

  const handleFormat = () => {
    const formatted = formatGoCode(currentFile.content);
    updateCurrentContent(formatted);
    playFeedbackTone('tick');
  };

  const handleAddFile = () => {
    const trimmed = newFileName.trim();
    if (!trimmed) return;
    const normalized = trimmed.endsWith('.go') ? trimmed : `${trimmed}.go`;
    if (files.some((f) => f.name === normalized)) {
      setAddingFile(false);
      setNewFileName('');
      return;
    }
    const template = normalized.endsWith('_test.go')
      ? `package main\n\nimport "testing"\n\nfunc TestExample(t *testing.T) {\n\t// t.Errorf("msg")\n}\n`
      : `package main\n\nfunc helper() string {\n\treturn "ready"\n}\n`;
    const nextFiles = [...files, { name: normalized, content: template }];
    onFilesChange(nextFiles);
    setActiveFileIdx(nextFiles.length - 1);
    setAddingFile(false);
    setNewFileName('');
  };

  const handleDeleteFile = (idx: number) => {
    if (files.length <= 1) return;
    const next = files.filter((_, i) => i !== idx);
    onFilesChange(next);
    setActiveFileIdx(Math.max(0, Math.min(safeIdx, next.length - 1)));
  };

  const handleSaveSnippet = () => {
    const title = snippetTitle.trim() || `Snippet ${savedSnippets.length + 1}`;
    const entry: SavedSnippet = {
      id: `snip-${Date.now()}`,
      title,
      files: files.map((f) => ({ ...f })),
      savedAt: Date.now(),
    };
    const next = [entry, ...savedSnippets].slice(0, 25);
    setSavedSnippets(next);
    writeStorage(STORAGE_KEYS.playgroundSnippets, next);
    setSavingSnippet(false);
    setSnippetTitle('');
    playFeedbackTone('pass');
  };

  const handleDeleteSnippet = (id: string) => {
    const next = savedSnippets.filter((s) => s.id !== id);
    setSavedSnippets(next);
    writeStorage(STORAGE_KEYS.playgroundSnippets, next);
  };

  const handleShare = () => {
    try {
      const payload = JSON.stringify(files);
      const bytes = new TextEncoder().encode(payload);
      let bin = '';
      for (const b of bytes) bin += String.fromCharCode(b);
      const b64 = btoa(bin);
      const hash = `#play=${encodeURIComponent(b64)}`;
      window.history.replaceState(null, '', hash);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      // ignore encode errors
    }
  };

  const displayedDiagnostics = result && result.diagnostics.length > 0 ? result.diagnostics : liveDiags;

  return (
    <SectionLayout className="py-6 space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#191919] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Stamp variant={3} onClick={() => executeMode('run')} disabled={runningMode !== null}>
            <Play className="h-3.5 w-3.5" />
            <span className={lang === 'en' ? 'font-code' : ''}>
              {runningMode === 'run'
                ? lang === 'fa'
                  ? 'در حال اجرا...'
                  : 'Running...'
                : UI.playground.run[lang]}
            </span>
          </Stamp>
          <button
            type="button"
            onClick={() => executeMode('test')}
            disabled={runningMode !== null}
            className={`ink-btn ${lang === 'en' ? 'font-code' : ''}`}
          >
            <span>
              {runningMode === 'test'
                ? lang === 'fa'
                  ? 'در حال تست...'
                  : 'Testing...'
                : UI.playground.test[lang]}
            </span>
          </button>
          <button
            type="button"
            onClick={() => executeMode('check')}
            className={`ink-btn ${lang === 'en' ? 'font-code' : ''}`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#5ea4b8]" />
            <span>{UI.playground.check[lang]}</span>
          </button>
          <button
            type="button"
            onClick={handleFormat}
            className={`ink-btn ${lang === 'en' ? 'font-code' : ''}`}
          >
            <Wand2 className="h-3.5 w-3.5 text-[#a8a195]" />
            <span>{UI.playground.fmt[lang]}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 max-w-full">
          <select
            aria-label={lang === 'fa' ? 'بارگذاری مثال آماده' : 'Load preset'}
            defaultValue=""
            onChange={(e) => {
              const ex = CURATED_EXAMPLES.find((c) => c.id === e.target.value);
              if (!ex) return;
              const nextFiles = [{ name: 'main.go', content: ex.code }];
              onFilesChange(nextFiles);
              setActiveFileIdx(0);
              void executeFiles(nextFiles, 'run');
              e.target.value = '';
            }}
            className="w-full sm:w-auto max-w-full rounded-[2px] border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs text-[#d4d4d4] outline-none"
          >
            <option value="" disabled>
              {lang === 'fa' ? 'بارگذاری مثال آماده...' : 'Load preset example...'}
            </option>
            {CURATED_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title[lang]}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setSavingSnippet((v) => !v)}
            className="ink-btn"
          >
            <BookmarkPlus className="h-3.5 w-3.5 text-[#5ea4b8]" />
            <span>{UI.playground.saveSnippet[lang]}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="ink-btn"
          >
            {copiedShare ? <Check className="h-3.5 w-3.5 text-[#5ea4b8]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedShare ? UI.playground.copied[lang] : UI.playground.share[lang]}</span>
          </button>
        </div>
      </div>

      {/* Inline Save Snippet Strip */}
      {savingSnippet && (
        <div className="flex flex-wrap items-center gap-2 rounded-[2px] border border-[#262626] bg-[#141414] p-2.5">
          <input
            type="text"
            value={snippetTitle}
            onChange={(e) => setSnippetTitle(e.target.value)}
            placeholder={lang === 'fa' ? 'نام کد برای ذخیره آفلاین...' : 'Snippet title...'}
            className="flex-1 min-w-[180px] rounded-[2px] border border-[#262626] bg-[#0a0a0a] px-2.5 py-1 text-xs text-white outline-none"
          />
          <button
            type="button"
            onClick={handleSaveSnippet}
            className="rounded-[2px] bg-[#5ea4b8] px-3 py-1 text-xs font-semibold text-[#0a0a0a] cursor-pointer"
          >
            {lang === 'fa' ? 'ذخیره' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => setSavingSnippet(false)}
            className="text-xs text-[#686868] hover:text-white px-2 cursor-pointer"
          >
            {UI.modals.close[lang]}
          </button>
        </div>
      )}

      {/* Split Workspace */}
      <div ref={containerRef} className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-0">
        {/* Left Pane: Files & Editor */}
        <div
          className="flex flex-col min-w-0 w-full lg:w-[var(--split-w)] space-y-2"
          style={{ '--split-w': `${splitPct}%` } as CSSProperties}
        >
          {/* File tabs */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-[#1c1c1c] pb-2" dir="ltr">
            {files.map((f, idx) => {
              const active = idx === safeIdx;
              return (
                <div
                  key={f.name}
                  className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-code text-xs ${
                    active
                      ? 'border-[#5ea4b8] bg-[#141414] text-white'
                      : 'border-[#202020] bg-[#0e0e0e] text-[#8a8a8a] hover:text-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFileIdx(idx)}
                    className="cursor-pointer"
                  >
                    {f.name}
                  </button>
                  {files.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteFile(idx)}
                      aria-label={`Close ${f.name}`}
                      className="text-[#686868] hover:text-[#dc1f3a] cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}

            {addingFile ? (
              <div className="inline-flex items-center gap-1">
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddFile()}
                  placeholder="helper.go"
                  className="w-28 rounded-[2px] border border-[#5ea4b8] bg-[#0a0a0a] px-2 py-0.5 font-code text-xs text-white outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddFile}
                  className="rounded-[2px] bg-[#5ea4b8] px-2 py-0.5 font-code text-[11px] font-semibold text-[#0a0a0a] cursor-pointer"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setAddingFile(false)}
                  className="text-[#686868] hover:text-white px-1 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAddingFile(true)}
                className={`inline-flex items-center gap-1 rounded-[2px] border border-dashed border-[#2a2a2a] px-2 py-1 text-xs text-[#686868] hover:text-[#5ea4b8] cursor-pointer ${
                  lang === 'en' ? 'font-code' : ''
                }`}
              >
                <FilePlus className="h-3 w-3" />
                <span>{UI.playground.newFile[lang]}</span>
              </button>
            )}
          </div>

          <GoCodeEditor
            value={currentFile.content}
            onChange={updateCurrentContent}
            lang={lang}
            diagnostics={liveDiags}
            activeLine={activeTraceLine}
            minHeight={420}
            maxHeight={620}
            onRunShortcut={() => executeMode('run')}
          />
        </div>

        {/* Draggable splitter (desktop lg+) */}
        <div
          role="separator"
          aria-orientation="vertical"
          onMouseDown={() => {
            draggingRef.current = true;
          }}
          className="hidden lg:flex w-3 shrink-0 cursor-col-resize items-center justify-center group"
        >
          <div className="h-16 w-[2px] bg-[#222] group-hover:bg-[#5ea4b8] transition-colors" />
        </div>

        {/* Right Pane: Output / Diagnostics / Concurrency / Trace / Symbols */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-4 border-b border-[#1c1c1c] pb-2" dir="ltr">
            {(['output', 'diagnostics', 'visualizer', 'trace', 'symbols'] as const).map((tab) => {
              const active = rightTab === tab;
              const badge =
                tab === 'diagnostics' && displayedDiagnostics.length > 0
                  ? displayedDiagnostics.length
                  : tab === 'visualizer' && result?.concurrencyEvents.length
                    ? result.concurrencyEvents.length
                    : undefined;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRightTab(tab)}
                  className={`text-[11px] pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
                    lang === 'en' ? 'font-code uppercase tracking-wider' : ''
                  } ${
                    active
                      ? 'border-[#5ea4b8] text-white font-semibold'
                      : 'border-transparent text-[#686868] hover:text-[#a8a195]'
                  }`}
                >
                  <span>{UI.playground.tabs[tab][lang]}</span>
                  {badge !== undefined && (
                    <span className="text-[10px] text-[#5ea4b8]">{badge}</span>
                  )}
                </button>
              );
            })}
          </div>

          {rightTab === 'output' && (
            <div className="space-y-3">
              <RunResultSummary result={result} lang={lang} />
              {result && (
                <div className="flex flex-wrap items-center gap-4 font-code text-[11px] text-[#686868]" dir="ltr">
                  <span>status: {result.ok ? 'exit 0' : 'exit 1'}</span>
                  <span>trace frames: {result.trace.length}</span>
                  <span>virtual clock: {result.virtualTimeMs}ms</span>
                </div>
              )}
            </div>
          )}

          {rightTab === 'diagnostics' && (
            <div className="rounded-[3px] border border-[#262626] bg-[#0c0c0c] p-3 space-y-2">
              {displayedDiagnostics.length === 0 ? (
                <p className={`text-xs text-[#5ea4b8] ${lang === 'en' ? 'font-code' : ''}`}>
                  {lang === 'fa' ? 'هیچ خطا یا هشداری پیدا نشد.' : '0 diagnostics — clean syntax and AST check.'}
                </p>
              ) : (
                displayedDiagnostics.map((d, idx) => (
                  <div key={idx} className="border-b border-[#181818] pb-2 last:border-0 last:pb-0 text-xs space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`font-code font-bold break-words ${d.severity === 'error' ? 'text-[#dc1f3a]' : 'text-[#d1bc8c]'}`}>
                        [{d.code}] Line {d.line}:{d.col}
                      </span>
                      {d.quickFix && (
                        <button
                          type="button"
                          onClick={() => updateCurrentContent(d.quickFix!.apply(currentFile.content))}
                          className="rounded-[2px] border border-[#5ea4b8]/40 px-2 py-0.5 text-[11px] text-[#5ea4b8] hover:border-[#5ea4b8] cursor-pointer"
                        >
                          {lang === 'fa' ? d.quickFix.labelFa : d.quickFix.labelEn}
                        </button>
                      )}
                    </div>
                    <p className="text-[#d4d4d4]">{lang === 'fa' ? d.messageFa : d.messageEn}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {rightTab === 'visualizer' && (
            <div className="rounded-[3px] border border-[#262626] bg-[#0c0c0c] p-3 space-y-3">
              <div className="flex items-center justify-between font-code text-[11px] text-[#8a8a8a]" dir="ltr">
                <span>CONCURRENCY TIMELINE</span>
                <span>virtual time: {result?.virtualTimeMs ?? 0}ms</span>
              </div>
              {!result || result.concurrencyEvents.length === 0 ? (
                <p className="text-xs text-[#686868]">
                  {lang === 'fa'
                    ? 'برنامه فعلی رویداد گوروتین یا کانال ندارد. یکی از مثال‌های Concurrency را اجرا کنید.'
                    : 'No goroutine, channel, or WaitGroup events captured in this run.'}
                </p>
              ) : (
                <div className="max-h-[420px] overflow-y-auto space-y-1.5 font-code text-xs" dir="ltr">
                  {result.concurrencyEvents.map((ev, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-3 border-b border-[#161616] py-1.5 last:border-0"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[#686868] w-12 shrink-0 tabular-nums">{ev.timeMs}ms</span>
                        <span className="text-[#5ea4b8] shrink-0">{ev.goroutineId}</span>
                        <span
                          className={`uppercase text-[10px] shrink-0 ${
                            ev.kind === 'deadlock' ? 'text-[#dc1f3a]' : 'text-[#a8a195]'
                          }`}
                        >
                          {ev.kind}
                        </span>
                        <span className="text-[#d4d4d4] truncate">{ev.detail}</span>
                      </div>
                      <span className="text-[#555] text-[10px] shrink-0">#{ev.step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {rightTab === 'trace' && (
            <div className="rounded-[3px] border border-[#262626] bg-[#0c0c0c] p-3">
              <StepTracer
                trace={result?.trace ?? []}
                lang={lang}
                onActiveLineChange={setActiveTraceLine}
              />
            </div>
          )}

          {rightTab === 'symbols' && (
            <div className="rounded-[3px] border border-[#262626] bg-[#0c0c0c] p-3">
              {liveSymbols.length === 0 ? (
                <p className="text-xs text-[#686868]">
                  {lang === 'fa' ? 'نمادی در این فایل یافت نشد.' : 'No top-level symbols found in this file.'}
                </p>
              ) : (
                <div className="space-y-1.5 font-code text-xs" dir="ltr">
                  {liveSymbols.map((sym, idx) => (
                    <button
                      key={`${sym.name}-${idx}`}
                      type="button"
                      onClick={() => setActiveTraceLine(sym.line)}
                      className="flex w-full items-center justify-between gap-3 border-b border-[#161616] py-1.5 text-left hover:bg-[#141414] cursor-pointer"
                    >
                      <span className="text-white truncate">
                        <span className="text-[#5ea4b8] mr-2">{sym.kind}</span>
                        {sym.signature || sym.name}
                      </span>
                      <span className="text-[#686868] shrink-0">L{sym.line}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Saved Snippets Drawer */}
      {savedSnippets.length > 0 && (
        <section className="border-t border-[#181818] pt-4 space-y-2.5">
          <h2
            className={`text-xs text-[#8a8a8a] ${
              lang === 'en' ? 'font-code uppercase tracking-wider' : 'font-semibold'
            }`}
          >
            {UI.playground.savedSnippets[lang]} ({savedSnippets.length})
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {savedSnippets.map((snip) => (
              <div
                key={snip.id}
                className="flex items-center justify-between gap-2 rounded-[2px] border border-[#222] bg-[#111] px-3 py-2"
              >
                <button
                  type="button"
                  onClick={() => {
                    onFilesChange(snip.files);
                    setActiveFileIdx(0);
                    void executeFiles(snip.files, 'run');
                  }}
                  className="min-w-0 text-start cursor-pointer"
                >
                  <div className="text-xs font-medium text-white truncate hover:text-[#5ea4b8]">
                    {snip.title}
                  </div>
                  <div className="font-code text-[10px] text-[#686868]">
                    {snip.files.length} file(s)
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSnippet(snip.id)}
                  aria-label="Delete snippet"
                  className="text-[#686868] hover:text-[#dc1f3a] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </SectionLayout>
  );
}
