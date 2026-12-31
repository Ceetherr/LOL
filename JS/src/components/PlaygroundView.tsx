import React, { useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  Code2,
  FolderOpen,
  Play,
  Plus,
  Share2,
  Trash2,
} from 'lucide-react';
import type {
  ExecutionResult,
  Lang,
  PlaygroundFile,
  PlaygroundSnippet,
  RightPaneTab,
} from '../types';
import { CodeEditor } from './CodeEditor';
import { OutputPanel } from './OutputPanel';
import { extractSymbols, formatJavaScript } from '../utils/formatter';
import { runJavaScript } from '../runner/jsRunner';
import { t } from '../data/translations';
import { deleteSnippet, getSavedSnippets, saveSnippet } from '../utils/storage';
import { playFailThud, playPassChime } from '../utils/audio';

import { encodeFilesToHash } from '../utils/playgroundHash';

interface PlaygroundViewProps {
  lang: Lang;
  files: PlaygroundFile[];
  onFilesChange: (next: PlaygroundFile[]) => void;
  initialRightTab?: RightPaneTab;
}

export function PlaygroundView({
  lang,
  files,
  onFilesChange,
  initialRightTab = 'output',
}: PlaygroundViewProps) {
  const copy = t(lang).playground;
  const learnCopy = t(lang).learn;

  const [activeFileName, setActiveFileName] = useState<string>(files[0]?.name ?? 'main.js');
  const [rightTab, setRightTab] = useState<RightPaneTab>(initialRightTab);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [activeLine, setActiveLine] = useState<number | undefined>();
  const [splitPct, setSplitPct] = useState(52);
  const [sharedOk, setSharedOk] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [snippets, setSnippets] = useState<PlaygroundSnippet[]>(() => getSavedSnippets());
  const [snippetTitle, setSnippetTitle] = useState('');

  const splitContainerRef = useRef<HTMLDivElement>(null);

  const activeFile = files.find((f) => f.name === activeFileName) ?? files[0];
  const jsFile = files.find((f) => f.language === 'js') ?? files[0];
  const htmlFile = files.find((f) => f.language === 'html');
  const cssFile = files.find((f) => f.language === 'css');

  const symbols = useMemo(() => extractSymbols(jsFile?.content ?? ''), [jsFile?.content]);

  const updateActiveContent = (content: string) => {
    onFilesChange(files.map((f) => (f.name === activeFile.name ? { ...f, content } : f)));
  };

  const handleRun = async () => {
    setRunning(true);
    const liveLogs: ExecutionResult['logs'] = [];
    setResult({
      ok: true,
      durationMs: 0,
      logs: [],
      assertions: [],
      trace: [],
      testsPassed: false,
      testsTotal: 0,
      testsSucceeded: 0,
    });
    const res = await runJavaScript(jsFile?.content ?? '', {
      enableTrace: !htmlFile,
      useDom: Boolean(htmlFile),
      html: htmlFile?.content ?? '',
      css: cssFile?.content ?? '',
      onLog: (entry) => {
        liveLogs.push(entry);
        setResult((prev) => (prev ? { ...prev, logs: [...liveLogs] } : prev));
      },
    });
    setResult(res);
    setRunning(false);
    if (res.ok) playPassChime();
    else playFailThud();
  };

  const handleFormat = () => {
    if (activeFile.language !== 'js') return;
    updateActiveContent(formatJavaScript(activeFile.content));
  };

  const handleShare = () => {
    const hash = encodeFilesToHash(files);
    if (!hash) return;
    window.history.replaceState(null, '', hash);
    void navigator.clipboard?.writeText(window.location.href);
    setSharedOk(true);
    setTimeout(() => setSharedOk(false), 1800);
  };

  const handleSaveSnippet = () => {
    const title = snippetTitle.trim() || `Snippet ${new Date().toLocaleTimeString()}`;
    const next = saveSnippet({
      id: `sn-${Date.now()}`,
      title,
      updatedAt: Date.now(),
      files,
    });
    setSnippets(next);
    setSnippetTitle('');
    setSavedOk(true);
    setTimeout(() => setSavedOk(false), 1600);
  };

  const handleAddHtmlCss = () => {
    const next = [...files];
    if (!next.some((f) => f.language === 'html')) {
      next.push({
        name: 'index.html',
        language: 'html',
        content: `<div class="box">\n  <h2 id="title">JS DOM Ready</h2>\n  <button id="btn">Click me</button>\n</div>`,
      });
    }
    if (!next.some((f) => f.language === 'css')) {
      next.push({
        name: 'style.css',
        language: 'css',
        content: `body { margin:0; padding:24px; background:#0a0a0a; color:#fff; font-family:monospace; }\n.box { border:1px solid #262626; background:#141414; padding:20px; }\nh2 { color:#d1bc8c; margin:0 0 12px; }\nbutton { background:#d1bc8c; color:#0a0a0a; border:0; padding:8px 16px; font-family:monospace; font-weight:700; cursor:pointer; }`,
      });
    }
    onFilesChange(next);
    setActiveFileName('index.html');
    setRightTab('dom');
  };

  const handleStartDrag = (e: React.PointerEvent) => {
    e.preventDefault();
    const container = splitContainerRef.current;
    if (!container) return;

    const onMove = (ev: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const relX = ev.clientX - rect.left;
      const pct = (relX / rect.width) * 100;
      setSplitPct(Math.max(30, Math.min(72, pct)));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className="ink-container py-6 sm:py-8 space-y-4 ink-fade-in">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12.5px] hover:bg-[#e0ce9f] disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            <Play size={13} />
            {running ? t(lang).hero.running : learnCopy.runOnly}
          </button>

          <button
            type="button"
            onClick={handleFormat}
            disabled={activeFile.language !== 'js'}
            className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-white disabled:opacity-40 text-[12px] cursor-pointer whitespace-nowrap"
          >
            <Code2 size={13} />
            {copy.format}
          </button>

          {(!htmlFile || !cssFile) && (
            <button
              type="button"
              onClick={handleAddHtmlCss}
              className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer whitespace-nowrap"
            >
              <Plus size={13} />
              {copy.addHtml}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden sm:inline text-[11px] font-mono-code text-[#686868] me-1">
            {copy.runHint}
          </span>

          <button
            type="button"
            onClick={() => setDrawerOpen((d) => !d)}
            className={`inline-flex items-center gap-1 px-3 py-2 border text-[12px] cursor-pointer whitespace-nowrap ${
              drawerOpen
                ? 'border-[#d1bc8c] text-[#d1bc8c] bg-[#1b1b1b]'
                : 'border-[#262626] text-[#a8a195] hover:text-white'
            }`}
          >
            <FolderOpen size={13} />
            {copy.snippets} ({snippets.length})
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1 px-3 py-2 border border-[#262626] text-[#a8a195] hover:text-[#d1bc8c] text-[12px] cursor-pointer whitespace-nowrap"
          >
            {sharedOk ? <Check size={13} className="text-[#d1bc8c]" /> : <Share2 size={13} />}
            {sharedOk ? copy.shared : copy.share}
          </button>
        </div>
      </div>

      {/* Saved snippets drawer */}
      {drawerOpen && (
        <div className="bg-[#141414] border border-[#262626] p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={snippetTitle}
              onChange={(e) => setSnippetTitle(e.target.value)}
              placeholder={copy.snippetTitlePlaceholder}
              className="flex-1 min-w-[200px] bg-[#0a0a0a] border border-[#262626] px-3 py-2 text-[12.5px] text-white outline-none focus:border-[#d1bc8c]"
            />
            <button
              type="button"
              onClick={handleSaveSnippet}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d1bc8c] text-[#0a0a0a] font-bold text-[12px] cursor-pointer"
            >
              <Bookmark size={13} />
              {savedOk ? copy.saved : copy.save}
            </button>
          </div>
          {snippets.length === 0 ? (
            <p className="text-[12px] text-[#686868] m-0">{copy.noSnippets}</p>
          ) : (
            <div className="divide-y divide-[#222]">
              {snippets.map((sn) => (
                <div key={sn.id} className="flex items-center justify-between py-2 gap-3">
                  <span className="text-[13px] text-[#e8dec5] truncate">{sn.title}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onFilesChange(sn.files);
                        setActiveFileName(sn.files[0]?.name ?? 'main.js');
                        setDrawerOpen(false);
                      }}
                      className="text-[11.5px] text-[#d1bc8c] hover:underline cursor-pointer"
                    >
                      {copy.load}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSnippets(deleteSnippet(sn.id))}
                      className="text-[#8a8a8a] hover:text-[#dc1f3a] cursor-pointer"
                      aria-label={copy.remove}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Multi-file tabs */}
      <div className="flex items-center gap-1 border-b border-[#262626]" dir="ltr">
        {files.map((file) => {
          const active = file.name === activeFile.name;
          return (
            <button
              key={file.name}
              type="button"
              onClick={() => setActiveFileName(file.name)}
              className={`px-3.5 py-2 text-[12px] font-mono-code cursor-pointer border border-b-0 transition-colors ${
                active
                  ? 'bg-[#141414] border-[#262626] text-[#d1bc8c]'
                  : 'bg-transparent border-transparent text-[#8a8a8a] hover:text-white'
              }`}
            >
              {file.name}
            </button>
          );
        })}
      </div>

      {/* Draggable split workspace (forced LTR for code/output layout) */}
      <div
        ref={splitContainerRef}
        dir="ltr"
        className="flex flex-col lg:flex-row gap-4 lg:gap-0 items-stretch min-h-[460px]"
      >
        <div
          className="w-full lg:w-auto flex flex-col min-w-0"
          style={{ flexBasis: `${splitPct}%` }}
        >
          <CodeEditor
            value={activeFile.content}
            onChange={updateActiveContent}
            language={activeFile.language}
            onRun={handleRun}
            activeLine={activeFile.language === 'js' ? activeLine : undefined}
            errorLine={activeFile.language === 'js' ? result?.error?.line : undefined}
            minHeight={460}
            className="flex-1"
          />
        </div>

        {/* Drag handle (desktop only) */}
        <div
          role="separator"
          aria-orientation="vertical"
          onPointerDown={handleStartDrag}
          className="hidden lg:flex w-3 items-center justify-center cursor-col-resize group shrink-0"
        >
          <span className="w-[1px] h-full bg-[#262626] group-hover:bg-[#d1bc8c] transition-colors" />
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <OutputPanel
            result={result}
            lang={lang}
            showTabs
            activeTab={rightTab}
            onTabChange={setRightTab}
            onActiveLineChange={setActiveLine}
            html={htmlFile?.content ?? ''}
            css={cssFile?.content ?? ''}
            js={jsFile?.content ?? ''}
            symbols={symbols}
          />
        </div>
      </div>
    </div>
  );
}
