import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import {
  analyzeBlood,
  formatBloodCode,
  runBloodCode,
  type BloodDiagnostic,
  type RunResult,
} from '../lib/bloodEngine';
import {
  buildShareUrl,
  combineWorkspaceFiles,
  type WorkspaceFile,
} from '../lib/workspaceShare';
import { BLOOD_PRESETS } from '../data/presets';
import {
  playBuildError,
  playBuildSuccess,
  playExecutionClick,
  playKeyClick,
  playQuickFix,
  type AudioPrefs,
} from '../lib/audioFeedback';
import { useI18n } from '../lib/i18n';
import { BidiText } from './BidiText';
import { BloodCodeEditor } from './BloodCodeEditor';
import { AudioSettingsPopover } from './AudioSettingsPopover';
import { RuntimeVisualizer } from './RuntimeVisualizer';
import { StepTracerPanel } from './StepTracerPanel';
import { InkTabs, Stamp } from './InkPrimitives';

interface SavedSnippet {
  id: string;
  name: string;
  code: string;
  savedAt: number;
}

interface MappedDiagnostic extends BloodDiagnostic {
  fileId: string;
  fileName: string;
  localLine: number;
}

interface ErrorExplanation {
  summary: string;
  whyItHappens: string;
  howToFix: string;
  exampleFix: string;
}

const STORAGE_KEY = 'blood_playground_snippets_v1';

interface PlaygroundViewProps {
  files: WorkspaceFile[];
  activeFileId: string;
  activePresetId: string;
  onFilesChange: (files: WorkspaceFile[]) => void;
  onActiveFileChange: (fileId: string) => void;
  onSelectPreset: (presetId: string) => void;
  onOpenDocs: (docId: string) => void;
  onOpenCheatSheet: () => void;
  onOpenCommandPalette: () => void;
  onOpenBackup?: () => void;
  audioPrefs: AudioPrefs;
  onAudioPrefsChange: (prefs: AudioPrefs) => void;
  runSignal?: { mode: 'run' | 'check' | 'test'; nonce: number } | null;
}

export function PlaygroundView({
  files,
  activeFileId,
  activePresetId,
  onFilesChange,
  onActiveFileChange,
  onSelectPreset,
  onOpenDocs,
  onOpenCheatSheet,
  onOpenCommandPalette,
  onOpenBackup,
  audioPrefs,
  onAudioPrefsChange,
  runSignal,
}: PlaygroundViewProps) {
  const { t, isRtl, lang } = useI18n();
  const [rightTab, setRightTab] = useState<'output' | 'diagnostics' | 'visualizer' | 'trace' | 'symbols'>('output');
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [hitKey, setHitKey] = useState(0);
  const [jumpTarget, setJumpTarget] = useState<{ line: number; col: number; nonce: number } | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [sharedNotice, setSharedNotice] = useState(false);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);
  const [snippetName, setSnippetName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');

  const [seededMemFs, setSeededMemFs] = useState<Record<string, string>>({});
  const [seededMemEnv, setSeededMemEnv] = useState<Record<string, string>>({});
  const [randSeed, setRandSeed] = useState<number>(42);
  const [mockHttp, setMockHttp] = useState<Record<string, string>>({});
  const [activeTraceLine, setActiveTraceLine] = useState<number | null>(null);

  const [splitPct, setSplitPct] = useState(58);
  const [isDragging, setIsDragging] = useState(false);
  const workbenchRef = useRef<HTMLDivElement>(null);

  const [savedSnippets, setSavedSnippets] = useState<SavedSnippet[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [explanations, setExplanations] = useState<Record<string, ErrorExplanation>>({});
  const [explainLoadingKey, setExplainLoadingKey] = useState<string | null>(null);
  const [explainErrors, setExplainErrors] = useState<Record<string, string>>({});
  const [openExplainKeys, setOpenExplainKeys] = useState<Record<string, boolean>>({});
  const [copiedFixKey, setCopiedFixKey] = useState<string | null>(null);

  useEffect(() => {
    const syncSnippets = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        setSavedSnippets(raw ? JSON.parse(raw) : []);
      } catch {
        // ignore
      }
    };
    window.addEventListener('blood-backup-imported', syncSnippets);
    return () => window.removeEventListener('blood-backup-imported', syncSnippets);
  }, []);

  const activeFile = files.find((f) => f.id === activeFileId) || files[0];
  const combined = useMemo(() => combineWorkspaceFiles(files), [files]);
  const analysis = useMemo(() => analyzeBlood(combined.source), [combined.source]);

  const mappedDiagnostics = useMemo<MappedDiagnostic[]>(() => {
    return analysis.diagnostics.map((d) => {
      const match =
        combined.ranges.find((r) => d.line >= r.startLine && d.line <= r.endLine) ||
        combined.ranges[0];
      return {
        ...d,
        fileId: match.fileId,
        fileName: match.name,
        localLine: d.line - match.startLine + 1,
      };
    });
  }, [analysis.diagnostics, combined.ranges]);

  const activeFileDiagnostics = useMemo(
    () =>
      mappedDiagnostics
        .filter((d) => d.fileId === activeFile.id)
        .map((d) => ({ ...d, line: d.localLine })),
    [mappedDiagnostics, activeFile.id]
  );

  const errorCount = mappedDiagnostics.filter((d) => d.severity === 'error').length;
  const warnCount = mappedDiagnostics.filter((d) => d.severity === 'warning').length;

  const tabErrors = useMemo(() => {
    const map: Record<string, number> = {};
    for (const d of mappedDiagnostics) {
      if (d.severity === 'error') {
        map[d.fileId] = (map[d.fileId] || 0) + 1;
      }
    }
    return map;
  }, [mappedDiagnostics]);

  useEffect(() => {
    const preset = BLOOD_PRESETS.find((p) => p.id === activePresetId);
    const mode = preset?.defaultMode || 'run';
    if (activePresetId === 'service-layer') {
      setSeededMemFs({});
      setSeededMemEnv({});
      setMockHttp({
        'http://local/users/42': '{ "status": 200, "id": 42, "name": "Ada" }',
      });
    } else {
      setSeededMemFs({});
      setSeededMemEnv({});
      setMockHttp({});
    }
    setActiveTraceLine(null);
    const res = runBloodCode(combined.source, mode, {
      initialRandSeed: randSeed,
    });
    setRunResult(res);
    setHitKey((k) => k + 1);
    if (res.diagnostics.some((d) => d.severity === 'error') && mode === 'check') {
      setRightTab('diagnostics');
    } else {
      setRightTab('output');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePresetId]);

  useEffect(() => {
    if (rightTab !== 'trace') {
      setActiveTraceLine(null);
    }
  }, [rightTab]);

  const execute = (
    mode: 'run' | 'check' | 'test',
    overrides?: {
      memFs?: Record<string, string>;
      memEnv?: Record<string, string>;
      randSeed?: number;
      http?: Record<string, string>;
    }
  ) => {
    if (audioPrefs.enabled && audioPrefs.executionClick) {
      playExecutionClick(audioPrefs.volume);
    }
    const res = runBloodCode(combined.source, mode, {
      initialMemFs: overrides?.memFs ?? seededMemFs,
      initialMemEnv: overrides?.memEnv ?? seededMemEnv,
      initialRandSeed: overrides?.randSeed ?? randSeed,
      mockHttpResponses: overrides?.http ?? mockHttp,
    });
    setRunResult(res);
    setHitKey((k) => k + 1);
    if (!res.ok && res.diagnostics.some((d) => d.severity === 'error') && mode === 'check') {
      setRightTab('diagnostics');
    } else if (rightTab !== 'visualizer' && rightTab !== 'trace') {
      setRightTab('output');
    }
    if (audioPrefs.enabled && audioPrefs.buildChimes) {
      window.setTimeout(() => {
        if (res.ok) playBuildSuccess(audioPrefs.volume);
        else playBuildError(audioPrefs.volume);
      }, 65);
    }
  };

  useEffect(() => {
    if (!runSignal) return;
    execute(runSignal.mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runSignal?.nonce]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: PointerEvent) => {
      if (!workbenchRef.current) return;
      const rect = workbenchRef.current.getBoundingClientRect();
      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
      const pct = isRtl ? 100 - rawPct : rawPct;
      setSplitPct(Math.max(32, Math.min(74, pct)));
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [isDragging, isRtl]);

  const updateActiveFileCode = (nextCode: string) => {
    onFilesChange(files.map((f) => (f.id === activeFile.id ? { ...f, code: nextCode } : f)));
  };

  const handleAddFile = () => {
    const idx = files.length + 1;
    let candidate = `module_${idx}.blood`;
    while (files.some((f) => f.name === candidate)) {
      candidate = `module_${idx}_${Math.floor(Math.random() * 90)}.blood`;
    }
    const created: WorkspaceFile = {
      id: `file-${Date.now()}`,
      name: candidate,
      code: `// ${candidate} — shared across this workspace\nfn helper_${idx}(x: i64) -> i64 {\n    return x * 2\n}\n`,
    };
    onFilesChange([...files, created]);
    onActiveFileChange(created.id);
    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
  };

  const handleCloseFile = (id: string) => {
    if (files.length <= 1) return;
    const idx = files.findIndex((f) => f.id === id);
    const next = files.filter((f) => f.id !== id);
    onFilesChange(next);
    if (activeFileId === id) {
      const fallback = next[Math.max(0, idx - 1)] || next[0];
      onActiveFileChange(fallback.id);
    }
  };

  const commitRename = (id: string) => {
    const clean = renameDraft.trim();
    if (clean) {
      const finalName = clean.endsWith('.blood') ? clean : `${clean}.blood`;
      onFilesChange(files.map((f) => (f.id === id ? { ...f, name: finalName } : f)));
    }
    setRenamingId(null);
  };

  const handleFormat = () => {
    updateActiveFileCode(formatBloodCode(activeFile.code));
  };

  const handleReset = () => {
    const preset = BLOOD_PRESETS.find((p) => p.id === activePresetId) || BLOOD_PRESETS[0];
    onSelectPreset(preset.id);
  };

  const handleShareLink = async () => {
    const url = buildShareUrl({
      files,
      activeFileId: activeFile.id,
      presetId: activePresetId,
    });
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // URL hash is already updated
    }
    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
    setSharedNotice(true);
    window.setTimeout(() => setSharedNotice(false), 1800);
  };

  const handleSaveSnippet = () => {
    const label =
      snippetName.trim() || `${activeFile.name.replace(/\.blood$/, '')}-${savedSnippets.length + 1}`;
    const entry: SavedSnippet = {
      id: `${Date.now()}`,
      name: label,
      code: activeFile.code,
      savedAt: Date.now(),
    };
    const next = [entry, ...savedSnippets].slice(0, 12);
    setSavedSnippets(next);
    setSnippetName('');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  const handleDeleteSnippet = (id: string) => {
    const next = savedSnippets.filter((s) => s.id !== id);
    setSavedSnippets(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const applyQuickFix = (d: MappedDiagnostic) => {
    if (!d.quickFix) return;
    if (audioPrefs.enabled) playQuickFix(audioPrefs.volume);
    const patchedCombined = d.quickFix.apply(combined.source);
    const patchedLines = patchedCombined.split('\n');
    const totalOriginalLines = combined.source.split('\n').length;
    const delta = patchedLines.length - totalOriginalLines;

    const nextFiles = files.map((file) => {
      const range = combined.ranges.find((r) => r.fileId === file.id);
      if (!range) return file;
      if (file.id === d.fileId) {
        const start = range.startLine - 1;
        const end = range.endLine + delta;
        return { ...file, code: patchedLines.slice(start, Math.max(start, end)).join('\n') };
      }
      const shift = range.startLine > (combined.ranges.find((r) => r.fileId === d.fileId)?.endLine ?? 0) ? delta : 0;
      const start = range.startLine - 1 + shift;
      const end = range.endLine + shift;
      return { ...file, code: patchedLines.slice(start, end).join('\n') };
    });
    onFilesChange(nextFiles);
  };

  const jumpToDiagnostic = (d: MappedDiagnostic) => {
    if (d.fileId !== activeFile.id) {
      onActiveFileChange(d.fileId);
    }
    window.requestAnimationFrame(() => {
      setJumpTarget({ line: d.localLine, col: d.col, nonce: Date.now() });
    });
  };

  const applyEditorQuickFix = (localDiag: BloodDiagnostic) => {
    const match = mappedDiagnostics.find(
      (md) =>
        md.id === localDiag.id ||
        (md.fileId === activeFile.id && md.localLine === localDiag.line && md.code === localDiag.code)
    );
    if (match) applyQuickFix(match);
  };

  const getExplainKey = (d: MappedDiagnostic) =>
    `${d.code}|${d.fileName}|${d.localLine}|${d.message}|${lang}`;

  const handleExplainError = async (d: MappedDiagnostic) => {
    const key = getExplainKey(d);
    if (explanations[key]) {
      setOpenExplainKeys((prev) => ({ ...prev, [key]: !prev[key] }));
      return;
    }

    setOpenExplainKeys((prev) => ({ ...prev, [key]: true }));
    setExplainErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setExplainLoadingKey(key);

    try {
      const owningFile = files.find((f) => f.id === d.fileId) || activeFile;
      const resp = await fetch('/api/explain-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: owningFile.code,
          lang,
          diagnostic: {
            code: d.code,
            severity: d.severity,
            line: d.localLine,
            col: d.col,
            message: d.message,
            hint: d.hint,
          },
        }),
      });

      const payload = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg =
          typeof payload.error === 'string' && payload.error
            ? payload.error
            : lang === 'fa'
              ? 'فعلاً توضیحش آماده نشد. یه بار دیگه امتحان کنید.'
              : 'could not generate an explanation right now.';
        setExplainErrors((prev) => ({ ...prev, [key]: msg }));
        return;
      }

      setExplanations((prev) => ({ ...prev, [key]: payload as ErrorExplanation }));
    } catch {
      setExplainErrors((prev) => ({
        ...prev,
        [key]:
          lang === 'fa'
            ? 'به سرور وصل نشدیم. یه بار دیگه امتحان کنید.'
            : 'network error while requesting an explanation.',
      }));
    } finally {
      setExplainLoadingKey((cur) => (cur === key ? null : cur));
    }
  };

  const handleCopyFix = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFixKey(key);
      window.setTimeout(() => setCopiedFixKey((c) => (c === key ? null : c)), 1500);
    } catch {
      setCopiedFixKey(null);
    }
  };

  const eventCount = runResult?.events.length ?? 0;

  return (
    <section className="ink-container py-12 md:py-16 space-y-6 animate-panel-in">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
        <div className="space-y-2">
          <h1 className="ink-section-title">
            {lang === 'fa' ? t.playground.title : 'PLAYGROUND'}
          </h1>
          <p className="text-[12.5px] text-[#8a8a8a] flex flex-wrap items-center gap-2.5">
            <span>
              {files.length} {files.length === 1 ? t.playground.fileSingular : t.playground.filePlural}
            </span>
            <span className="text-[#686868]">·</span>
            <span className="tabular-nums" dir="ltr">
              {analysis.checkTimeMs}ms
            </span>
            <span className="text-[#686868]">·</span>
            <span className={errorCount > 0 ? 'text-[#dc1f3a]' : 'text-[#d1bc8c]'}>
              {errorCount} {errorCount === 1 ? t.playground.errorSingular : t.playground.errorPlural}
            </span>
            <span className="text-[#686868]">·</span>
            <span className={warnCount > 0 ? 'text-[#d1bc8c]' : 'text-[#686868]'}>
              {warnCount} {warnCount === 1 ? t.playground.warningSingular : t.playground.warningPlural}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
          dir="ltr"
          className="text-[12px] text-[#686868] hover:text-[#ffffff] cursor-pointer self-start md:self-auto"
        >
          ⌘k commands
        </button>
      </div>

      {/* Flat borderless toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="preset-select" className="sr-only">
            Load example preset
          </label>
          <select
            id="preset-select"
            value={activePresetId}
            onChange={(e) => onSelectPreset(e.target.value)}
            className="ink-fill-btn h-9 px-3 text-[12px] cursor-pointer focus:outline-none"
          >
            {BLOOD_PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id} className="bg-[#141414] text-[#ffffff]">
                {preset.title} — {preset.category}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowSavedDrawer((s) => !s)}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.saved : 'saved'} ({savedSnippets.length})
          </button>

          <button
            type="button"
            onClick={handleFormat}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.format : 'format'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.reset : 'reset'}
          </button>

          <button
            type="button"
            onClick={onOpenCheatSheet}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.cheatSheet : 'cheat sheet'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AudioSettingsPopover prefs={audioPrefs} onChange={onAudioPrefsChange} />

          <button
            type="button"
            onClick={handleShareLink}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {sharedNotice
              ? lang === 'fa'
                ? t.playground.linkCopied
                : 'copied'
              : lang === 'fa'
                ? t.playground.share
                : 'share'}
          </button>

          <button
            type="button"
            onClick={handleSaveSnippet}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
          >
            {savedNotice
              ? lang === 'fa'
                ? t.playground.savedNotice
                : 'saved'
              : lang === 'fa'
                ? t.playground.save
                : 'save'}
          </button>

          <button
            type="button"
            onClick={() => execute('check')}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.check : 'check'}
          </button>

          <button
            type="button"
            onClick={() => execute('test')}
            className="ink-fill-btn h-9 px-3 text-[12px] text-[#ffffff] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.test : 'test'}
          </button>

          <button
            type="button"
            onClick={() => execute('run')}
            className="ink-crimson-btn h-9 px-4 text-[12px] uppercase tracking-[0.05em] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.run : 'run'}
          </button>
        </div>
      </div>

      {/* Collapsible Saved Snippets bar (flat faint fill) */}
      {showSavedDrawer && (
        <div className="bg-[#141414] rounded-[2px] p-4 space-y-3 animate-panel-in">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={snippetName}
                onChange={(e) => setSnippetName(e.target.value)}
                placeholder={t.playground.snippetPlaceholder}
                className="h-8 w-56 rounded-[2px] bg-[#0a0a0a] px-3 text-[12px] text-[#ffffff] placeholder:text-[#686868] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveSnippet}
                className="ink-crimson-btn h-8 px-3 text-[12px] cursor-pointer"
              >
                {t.playground.saveCurrentFile}
              </button>
            </div>
            {onOpenBackup && (
              <button
                type="button"
                onClick={onOpenBackup}
                className="text-[12px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {lang === 'fa' ? 'نسخه پشتیبان' : 'export / import json'} ↗
              </button>
            )}
          </div>
          {savedSnippets.length === 0 ? (
            <p className="text-[12px] text-[#686868]">{t.playground.noSnippets}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {savedSnippets.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-2 bg-[#0a0a0a] rounded-[2px] px-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      updateActiveFileCode(s.code);
                      setShowSavedDrawer(false);
                    }}
                    className="text-start min-w-0 flex-1 cursor-pointer"
                  >
                    <p className="text-[12px] text-[#ffffff] truncate">{s.name}</p>
                    <p className="text-[11px] text-[#686868]">
                      {new Date(s.savedAt).toLocaleDateString()}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSnippet(s.id)}
                    aria-label={`Delete ${s.name}`}
                    className="text-[#686868] hover:text-[#dc1f3a] p-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Embedded App Demo Window: Resizable multi-file split workbench */}
      <div
        ref={workbenchRef}
        className={`ink-demo-window flex flex-col lg:flex-row ${
          isDragging ? 'select-none' : ''
        }`}
      >
        {/* Left: File tabs + Code editor */}
        <div
          className="flex flex-col min-h-[480px] lg:h-[600px] min-w-0 lg:shrink-0"
          style={{ flexBasis: `${splitPct}%` }}
        >
          <div
            dir="ltr"
            className="flex items-center justify-between gap-2 bg-[#141414] px-3 overflow-x-auto"
          >
            <div className="flex items-center gap-4 min-w-0">
              {files.map((file) => {
                const isActive = file.id === activeFile.id;
                const fErrs = tabErrors[file.id] || 0;
                return (
                  <div
                    key={file.id}
                    className={`relative flex items-center gap-1.5 py-2.5 text-[12px] shrink-0 ${
                      isActive ? 'text-[#ffffff]' : 'text-[#686868] hover:text-[#ffffff]'
                    }`}
                  >
                    {renamingId === file.id ? (
                      <input
                        autoFocus
                        type="text"
                        value={renameDraft}
                        onChange={(e) => setRenameDraft(e.target.value)}
                        onBlur={() => commitRename(file.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename(file.id);
                          if (e.key === 'Escape') setRenamingId(null);
                        }}
                        className="w-28 bg-[#0a0a0a] px-1.5 py-0.5 text-[12px] text-[#ffffff] focus:outline-none"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => onActiveFileChange(file.id)}
                        onDoubleClick={() => {
                          setRenamingId(file.id);
                          setRenameDraft(file.name);
                        }}
                        title="Double-click to rename"
                        className="flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{file.name}</span>
                        {fErrs > 0 && (
                          <span className="text-[11px] text-[#dc1f3a] tabular-nums">({fErrs})</span>
                        )}
                      </button>
                    )}
                    {files.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleCloseFile(file.id)}
                        aria-label={`Close ${file.name}`}
                        className="text-[#686868] hover:text-[#dc1f3a] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#dc1f3a]"
                      />
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleAddFile}
                title="Add new .blood file"
                aria-label="Add new file"
                className="inline-flex h-7 w-7 items-center justify-center text-[#686868] hover:text-[#ffffff] shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <span className="hidden xl:inline text-[11px] text-[#686868] pr-1 whitespace-nowrap shrink-0">
              {t.playground.runShortcut}
            </span>
          </div>

          <div className="flex-1 min-h-0">
            <BloodCodeEditor
              value={activeFile.code}
              onChange={updateActiveFileCode}
              diagnostics={activeFileDiagnostics}
              onRunShortcut={() => execute('run')}
              onApplyQuickFix={applyEditorQuickFix}
              workspaceSymbols={{
                functions: analysis.functions,
                enums: analysis.enums,
                structs: analysis.structs,
              }}
              onKeyClick={
                audioPrefs.enabled && audioPrefs.keyClicks
                  ? () => playKeyClick(audioPrefs.volume)
                  : undefined
              }
              jumpTarget={jumpTarget}
              activeTraceLine={rightTab === 'trace' ? activeTraceLine : null}
              minHeight="440px"
            />
          </div>
        </div>

        {/* Draggable split divider */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize editor and output panes"
          aria-valuenow={Math.round(splitPct)}
          aria-valuemin={32}
          aria-valuemax={74}
          tabIndex={0}
          title="Drag to resize · Double-click to reset"
          onPointerDown={() => setIsDragging(true)}
          onDoubleClick={() => setSplitPct(58)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(32, p - 2));
            if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(74, p + 2));
          }}
          className={`hidden lg:flex w-1.5 shrink-0 cursor-col-resize items-center justify-center transition-colors ${
            isDragging ? 'bg-[#dc1f3a]' : 'bg-[#141414] hover:bg-[#dc1f3a]/50'
          }`}
        />

        {/* Right pane: Output / Diagnostics / Visualizer / Effects */}
        <div className="flex-1 flex flex-col bg-[#0c0c0c] min-h-[360px] lg:h-[600px] min-w-0">
          <div className="px-4 pt-2 bg-[#141414]">
            <InkTabs
              ariaLabel="Playground output panel"
              activeId={rightTab}
              onChange={setRightTab}
              tabs={[
                { id: 'output', label: t.playground.tabOutput },
                {
                  id: 'diagnostics',
                  label: `${t.playground.tabDiagnostics}${mappedDiagnostics.length > 0 ? ` ${mappedDiagnostics.length}` : ''}`,
                },
                {
                  id: 'visualizer',
                  label: `${t.playground.tabVisualizer}${eventCount > 0 ? ` ${eventCount}` : ''}`,
                },
                {
                  id: 'trace',
                  label: `${lang === 'fa' ? 'ردیابی' : 'TRACE'}${runResult?.trace?.length ? ` ${runResult.trace.length}` : ''}`,
                },
                { id: 'symbols', label: t.playground.tabEffects },
              ]}
            />
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-5 text-[13px]">
            {/* OUTPUT */}
            {rightTab === 'output' && (
              <div key={hitKey} className="space-y-4 animate-panel-in">
                {!runResult ? (
                  <p className="text-[#686868]">{t.playground.emptyRunHint}</p>
                ) : (
                  <>
                    <div
                      dir="ltr"
                      className="flex flex-wrap items-center justify-between gap-3 blood-ltr"
                    >
                      <Stamp
                        seed={runResult.ok ? 2 : 3}
                        tone={runResult.ok ? 'white' : 'crimson'}
                        hit
                      >
                        {runResult.ok
                          ? runResult.mode === 'test'
                            ? 'PASS'
                            : runResult.mode === 'check'
                              ? 'CHECK OK'
                              : 'EXIT 0'
                          : `FAILED ${runResult.exitCode}`}
                      </Stamp>
                      <span className="text-[#686868] text-[12px] tabular-nums">
                        blood {runResult.mode} · {runResult.durationMs}ms
                      </span>
                    </div>

                    {runResult.stdout.length > 0 && (
                      <div dir="ltr" className="space-y-1.5">
                        <p className="text-[11px] text-[#686868]">stdout</p>
                        <pre className="text-[#ffffff] whitespace-pre-wrap leading-relaxed blood-ltr">
                          {runResult.stdout.join('\n')}
                        </pre>
                      </div>
                    )}

                    {runResult.stderr.length > 0 && (
                      <div dir="ltr" className="space-y-1.5">
                        <p className="text-[11px] text-[#dc1f3a]">stderr</p>
                        <pre className="text-[#dc1f3a] whitespace-pre-wrap leading-relaxed blood-ltr">
                          {runResult.stderr.join('\n')}
                        </pre>
                      </div>
                    )}

                    {runResult.tests.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-[11px] text-[#686868]">
                          {t.playground.testResults} ({runResult.tests.filter((item) => item.passed).length}/
                          {runResult.tests.length} {t.playground.passedWord})
                        </p>
                        {runResult.tests.map((testItem) => (
                          <div key={testItem.name} dir="ltr" className="bg-[#141414] rounded-[2px] px-3 py-2.5 blood-ltr">
                            <div className="flex items-center justify-between gap-2 text-[12px]">
                              <span className="text-[#ffffff] truncate">{testItem.name}</span>
                              <span
                                className={`shrink-0 tabular-nums ${
                                  testItem.passed ? 'text-[#d1bc8c]' : 'text-[#dc1f3a]'
                                }`}
                              >
                                {testItem.passed ? 'pass' : 'fail'} · {testItem.durationMs}ms
                              </span>
                            </div>
                            {testItem.provided.length > 0 && (
                              <p className="mt-1 text-[11px] text-[#686868]">
                                provided: {testItem.provided.join(', ')}
                              </p>
                            )}
                            {testItem.error && (
                              <p className="mt-1 text-[11.5px] text-[#dc1f3a]">{testItem.error}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {runResult.events.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setRightTab('visualizer')}
                        className="text-[12px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                      >
                        {t.playground.inspectCalls} ({runResult.events.length}) →
                      </button>
                    )}

                    {runResult.stdout.length === 0 &&
                      runResult.stderr.length === 0 &&
                      runResult.tests.length === 0 && (
                        <p className="text-[#686868]">{t.playground.noStdout}</p>
                      )}
                  </>
                )}
              </div>
            )}

            {/* DIAGNOSTICS */}
            {rightTab === 'diagnostics' && (
              <div className="space-y-4">
                {mappedDiagnostics.length === 0 ? (
                  <div className="space-y-2">
                    <Stamp seed={2} tone="white">ZERO DIAGNOSTICS</Stamp>
                    <p className="text-[#8a8a8a]">
                      <BidiText text={t.playground.zeroDiagnosticsBody} />
                    </p>
                  </div>
                ) : (
                  mappedDiagnostics.map((d) => {
                    const explainKey = getExplainKey(d);
                    const isOpen = Boolean(openExplainKeys[explainKey]);
                    const isLoading = explainLoadingKey === explainKey;
                    const explanation = explanations[explainKey];
                    const errText = explainErrors[explainKey];
                    return (
                      <div key={d.id} className="bg-[#141414] rounded-[2px] p-3.5 space-y-2">
                        <div dir="ltr" className="flex items-center justify-between gap-2 blood-ltr">
                          <button
                            type="button"
                            onClick={() => jumpToDiagnostic(d)}
                            className="cursor-pointer"
                          >
                            <Stamp
                              seed={d.severity === 'error' ? 3 : 4}
                              tone={d.severity === 'error' ? 'crimson' : 'muted'}
                            >
                              {d.severity} {d.code}
                            </Stamp>
                          </button>
                          <button
                            type="button"
                            onClick={() => jumpToDiagnostic(d)}
                            className="text-[11px] text-[#686868] hover:text-[#ffffff] tabular-nums cursor-pointer"
                          >
                            {d.fileName}:{d.localLine}:{d.col}
                          </button>
                        </div>

                        <p dir="ltr" className="text-[12.5px] text-[#ffffff] leading-relaxed blood-ltr">
                          {d.message}
                        </p>
                        {d.hint && (
                          <p dir="ltr" className="text-[12px] text-[#8a8a8a] leading-relaxed blood-ltr">
                            {d.hint}
                          </p>
                        )}

                        <div className="pt-1 flex flex-wrap items-center gap-4 text-[12px]">
                          {d.quickFix && (
                            <button
                              type="button"
                              onClick={() => applyQuickFix(d)}
                              className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
                            >
                              {t.playground.quickFix} {d.quickFix.label}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleExplainError(d)}
                            disabled={isLoading}
                            className="inline-flex items-center gap-1.5 text-[#8a8a8a] hover:text-[#ffffff] disabled:opacity-50 cursor-pointer"
                          >
                            {isLoading && <Loader2 className="w-3 h-3 animate-spin" />}
                            <span>
                              {isLoading
                                ? lang === 'fa'
                                  ? 'در حال بررسی...'
                                  : 'explaining...'
                                : isOpen && explanation
                                  ? lang === 'fa'
                                    ? 'بستن توضیح'
                                    : 'hide explanation'
                                  : lang === 'fa'
                                    ? 'این خطا یعنی چه؟'
                                    : 'explain error'}
                            </span>
                          </button>
                          {d.docId && (
                            <button
                              type="button"
                              onClick={() => onOpenDocs(d.docId!)}
                              className="text-[#686868] hover:text-[#ffffff] cursor-pointer"
                            >
                              {t.playground.viewDocs} ↗
                            </button>
                          )}
                        </div>

                        {isOpen && (isLoading || errText || explanation) && (
                          <div className="mt-2 bg-[#0a0a0a] rounded-[2px] p-3 space-y-2 text-[12px] animate-panel-in">
                            {isLoading && (
                              <p className="text-[#8a8a8a]">
                                {lang === 'fa'
                                  ? 'در حال بررسی دلیل این خطا...'
                                  : 'analyzing this diagnostic against your code...'}
                              </p>
                            )}
                            {!isLoading && errText && (
                              <p className="text-[#dc1f3a]">
                                <BidiText text={errText} />
                              </p>
                            )}
                            {!isLoading && explanation && (
                              <>
                                <p className="text-[#ffffff] font-medium">
                                  <BidiText text={explanation.summary} />
                                </p>
                                <p className="text-[#8a8a8a]">
                                  <span className="text-[#d1bc8c] me-1.5">
                                    {lang === 'fa' ? 'چرا:' : 'why:'}
                                  </span>
                                  <BidiText text={explanation.whyItHappens} />
                                </p>
                                <p className="text-[#8a8a8a]">
                                  <span className="text-[#dc1f3a] me-1.5">
                                    {lang === 'fa' ? 'راه‌حل:' : 'fix:'}
                                  </span>
                                  <BidiText text={explanation.howToFix} />
                                </p>
                                {explanation.exampleFix && (
                                  <div dir="ltr" className="bg-[#141414] rounded-[2px] p-2.5 space-y-1.5 blood-ltr">
                                    <div className="flex items-center justify-between text-[11px] text-[#686868]">
                                      <span>{lang === 'fa' ? 'کد پیشنهادی' : 'suggested fix'}</span>
                                      <button
                                        type="button"
                                        onClick={() => handleCopyFix(explainKey, explanation.exampleFix)}
                                        className="text-[#8a8a8a] hover:text-[#ffffff] cursor-pointer"
                                      >
                                        {copiedFixKey === explainKey ? 'copied' : 'copy'}
                                      </button>
                                    </div>
                                    <pre className="text-[#d1bc8c] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                                      {explanation.exampleFix}
                                    </pre>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {/* VISUALIZER */}
            {rightTab === 'visualizer' && (
              <RuntimeVisualizer
                events={runResult?.events || []}
                memFsSnapshot={runResult?.memFsSnapshot || {}}
                memEnvSnapshot={runResult?.memEnvSnapshot || {}}
                seededMemFs={seededMemFs}
                seededMemEnv={seededMemEnv}
                randSeed={randSeed}
                mockHttp={mockHttp}
                onSeededMemFsChange={setSeededMemFs}
                onSeededMemEnvChange={setSeededMemEnv}
                onRandSeedChange={setRandSeed}
                onMockHttpChange={setMockHttp}
                onRerun={() => execute(runResult?.mode || 'test')}
              />
            )}

            {/* STEP-THROUGH TRACER */}
            {rightTab === 'trace' && (
              <StepTracerPanel
                trace={runResult?.trace || []}
                stdout={runResult?.stdout || []}
                onJumpToLine={(line) =>
                  setJumpTarget({ line, col: 1, nonce: Date.now() })
                }
                onActiveLineChange={setActiveTraceLine}
                onRunProgram={() => execute(runResult?.mode === 'test' ? 'test' : 'run')}
              />
            )}

            {/* EFFECTS & AST */}
            {rightTab === 'symbols' && (
              <div className="space-y-6">
                <div className="space-y-2.5">
                  <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                    {t.playground.functionsHeading} ({analysis.functions.length})
                  </h3>
                  {analysis.functions.length === 0 ? (
                    <p className="text-[#686868]">{t.playground.noFunctions}</p>
                  ) : (
                    <div dir="ltr" className="space-y-2.5 blood-ltr">
                      {analysis.functions.map((fn) => (
                        <div key={`${fn.name}-${fn.line}`} className="bg-[#141414] rounded-[2px] px-3 py-2.5">
                          <div className="flex items-center justify-between gap-2 text-[12px]">
                            <span className="text-[#ffffff] truncate">
                              <span className="text-[#dc1f3a]">fn</span> {fn.name}({fn.params}) -&gt;{' '}
                              <span className="text-[#a8a195]">{fn.returnType}</span>
                            </span>
                            <span className="text-[#686868] tabular-nums shrink-0">:{fn.line}</span>
                          </div>
                          <div className="mt-1 flex flex-wrap gap-x-4 text-[11px]">
                            <span className={fn.needs.length ? 'text-[#dc1f3a]' : 'text-[#686868]'}>
                              needs: {fn.needs.length ? `{ ${fn.needs.join(', ')} }` : 'pure'}
                            </span>
                            <span className={fn.fails.length ? 'text-[#d1bc8c]' : 'text-[#686868]'}>
                              fails: {fn.fails.length ? `{ ${fn.fails.join(', ')} }` : 'infallible'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {analysis.enums.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                      {t.playground.enumsHeading} ({analysis.enums.length})
                    </h3>
                    <div dir="ltr" className="space-y-2 blood-ltr">
                      {analysis.enums.map((en) => (
                        <div key={en.name} className="bg-[#141414] rounded-[2px] px-3 py-2.5 text-[12px]">
                          <div className="flex justify-between">
                            <span className="text-[#a8a195]">enum {en.name}</span>
                            <span className="text-[#686868] tabular-nums">:{en.line}</span>
                          </div>
                          <p className="mt-1 text-[11px] text-[#8a8a8a]">
                            {en.variants.map((v) => `.${v}`).join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.structs.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                      {t.playground.structsHeading} ({analysis.structs.length})
                    </h3>
                    <div dir="ltr" className="space-y-2 blood-ltr">
                      {analysis.structs.map((st) => (
                        <div key={st.name} className="bg-[#141414] rounded-[2px] px-3 py-2.5 text-[12px]">
                          <div className="flex justify-between">
                            <span className="text-[#a8a195]">struct {st.name}</span>
                            <span className="text-[#686868] tabular-nums">:{st.line}</span>
                          </div>
                          <p className="mt-1 text-[11px] text-[#8a8a8a]">{st.fields.join(', ')}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.tests.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                      {t.playground.testsHeading} ({analysis.tests.length})
                    </h3>
                    <div dir="ltr" className="space-y-2 blood-ltr">
                      {analysis.tests.map((testItem) => (
                        <div key={testItem.name} className="bg-[#141414] rounded-[2px] px-3 py-2.5 text-[12px]">
                          <div className="flex justify-between gap-2">
                            <span className="text-[#ffffff] truncate">test &quot;{testItem.name}&quot;</span>
                            <span className="text-[#686868] tabular-nums shrink-0">:{testItem.line}</span>
                          </div>
                          <p className="mt-1 text-[11px] text-[#d1bc8c]">
                            {testItem.provides.length
                              ? `provide { ${testItem.provides.join(', ')} }`
                              : t.playground.noProviders}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quiet bottom helper line */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#686868]">
        <span>{lang === 'fa' ? t.playground.footerHint : t.playground.footerHint.toLowerCase()}</span>
        {activePresetId !== 'diagnostics-demo' && (
          <button
            type="button"
            onClick={() => onSelectPreset('diagnostics-demo')}
            className="text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
          >
            {lang === 'fa' ? t.playground.loadErrorDemo : 'load real-time error demo'} →
          </button>
        )}
      </div>
    </section>
  );
}
