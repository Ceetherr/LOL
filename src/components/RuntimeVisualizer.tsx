import { useState } from 'react';
import { Clock, Dices, Globe, HardDrive, Play, Plus, SlidersHorizontal, Trash2 } from 'lucide-react';
import type { RuntimeEvent } from '../lib/bloodEngine';
import { useI18n } from '../lib/i18n';
import { Stamp } from './InkPrimitives';

interface RuntimeVisualizerProps {
  events: RuntimeEvent[];
  memFsSnapshot: Record<string, string>;
  seededMemFs: Record<string, string>;
  memEnvSnapshot?: Record<string, string>;
  seededMemEnv?: Record<string, string>;
  randSeed?: number;
  mockHttp: Record<string, string>;
  onSeededMemFsChange: (next: Record<string, string>) => void;
  onSeededMemEnvChange?: (next: Record<string, string>) => void;
  onRandSeedChange?: (seed: number) => void;
  onMockHttpChange: (next: Record<string, string>) => void;
  onRerun: () => void;
}

export function RuntimeVisualizer({
  events,
  memFsSnapshot,
  seededMemFs,
  memEnvSnapshot = {},
  seededMemEnv = {},
  randSeed = 42,
  mockHttp,
  onSeededMemFsChange,
  onSeededMemEnvChange,
  onRandSeedChange,
  onMockHttpChange,
  onRerun,
}: RuntimeVisualizerProps) {
  const { t, lang } = useI18n();
  const [newPath, setNewPath] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newEnvKey, setNewEnvKey] = useState('');
  const [newEnvVal, setNewEnvVal] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newBody, setNewBody] = useState('');

  const addSeedFile = () => {
    const path = newPath.trim();
    if (!path) return;
    onSeededMemFsChange({ ...seededMemFs, [path]: newContent });
    setNewPath('');
    setNewContent('');
  };

  const removeSeedFile = (path: string) => {
    const next = { ...seededMemFs };
    delete next[path];
    onSeededMemFsChange(next);
  };

  const addHttpRoute = () => {
    const url = newUrl.trim();
    if (!url) return;
    onMockHttpChange({ ...mockHttp, [url]: newBody || '{ "status": 200 }' });
    setNewUrl('');
    setNewBody('');
  };

  const removeHttpRoute = (url: string) => {
    const next = { ...mockHttp };
    delete next[url];
    onMockHttpChange(next);
  };

  const addSeedEnv = () => {
    const key = newEnvKey.trim();
    if (!key || !onSeededMemEnvChange) return;
    onSeededMemEnvChange({ ...seededMemEnv, [key]: newEnvVal });
    setNewEnvKey('');
    setNewEnvVal('');
  };

  const removeSeedEnv = (key: string) => {
    if (!onSeededMemEnvChange) return;
    const next = { ...seededMemEnv };
    delete next[key];
    onSeededMemEnvChange(next);
  };

  const allPaths = Array.from(new Set([...Object.keys(seededMemFs), ...Object.keys(memFsSnapshot)]));
  const allEnvKeys = Array.from(new Set([...Object.keys(seededMemEnv), ...Object.keys(memEnvSnapshot)]));

  return (
    <div className="space-y-6">
      {/* Header action */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1c1c1c]">
        <div>
          <p className="text-xs font-medium text-white">{t.visualizer.title}</p>
          <p className="text-[11px] text-[#8a8a8a]">{t.visualizer.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onRerun}
          className="ink-crimson-btn h-8 px-3 text-[11px] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>{t.visualizer.rerun}</span>
        </button>
      </div>

      {/* Capability Call Trace */}
      <div className="space-y-2">
        <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a]">
          {t.visualizer.traceHeading} ({events.length})
        </h3>
        {events.length === 0 ? (
          <p className="text-xs text-[#686868] bg-[#141414] rounded-[2px] p-3 leading-relaxed">
            {t.visualizer.traceEmpty}
          </p>
        ) : (
          <div dir="ltr" className="divide-y divide-[#1c1c1c] bg-[#141414] rounded-[2px] blood-ltr">
            {events.map((ev, idx) => (
              <div key={ev.id} className="px-3 py-2.5 font-mono text-[11px] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-white min-w-0">
                    {ev.kind === 'fs' && <HardDrive className="w-3 h-3 text-[#a8a195] shrink-0" />}
                    {ev.kind === 'http' && <Globe className="w-3 h-3 text-[#dc1f3a] shrink-0" />}
                    {ev.kind === 'clock' && <Clock className="w-3 h-3 text-[#d1bc8c] shrink-0" />}
                    {ev.kind === 'env' && <SlidersHorizontal className="w-3 h-3 text-[#ffffff] shrink-0" />}
                    {ev.kind === 'rand' && <Dices className="w-3 h-3 text-[#dc1f3a] shrink-0" />}
                    <span className="font-semibold">{ev.op}</span>
                    <span className="text-[#8a8a8a] truncate">{ev.target}</span>
                  </span>
                  <Stamp
                    seed={(((idx % 5) + 1) as 1 | 2 | 3 | 4 | 5)}
                    tone={ev.status === 'ok' ? 'white' : ev.status === 'miss' ? 'muted' : 'crimson'}
                    className="shrink-0"
                  >
                    {ev.status}
                  </Stamp>
                </div>
                <div className="flex items-center justify-between gap-2 text-[#686868]">
                  <span className="truncate">
                    {ev.provider} · {ev.scope}
                  </span>
                  <span className="truncate max-w-[55%] text-[#d1bc8c]">{ev.result}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive MemFs Editor */}
      <div className="space-y-2">
        <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a] flex items-center gap-1.5">
          <HardDrive className="w-3 h-3 text-[#a8a195]" />
          <span>
            {t.visualizer.memfsHeading} ({allPaths.length})
          </span>
        </h3>

        <div className="bg-[#141414] rounded-[2px] divide-y divide-[#1e1e1e]">
          {allPaths.length === 0 && (
            <p className="px-3 py-2.5 text-[11px] text-[#686868]">{t.visualizer.memfsEmpty}</p>
          )}
          {allPaths.map((path) => {
            const isSeeded = path in seededMemFs;
            const value = isSeeded ? seededMemFs[path] : memFsSnapshot[path];
            return (
              <div key={path} dir="ltr" className="px-3 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px]">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[#a8a195] truncate">{path}</span>
                    <span className="text-[10px] text-[#686868]">
                      {isSeeded ? t.visualizer.seeded : t.visualizer.written}
                    </span>
                  </div>
                  {isSeeded ? (
                    <input
                      type="text"
                      value={seededMemFs[path]}
                      onChange={(e) => onSeededMemFsChange({ ...seededMemFs, [path]: e.target.value })}
                      aria-label={`Edit ${path}`}
                      className="mt-1.5 w-full rounded-[2px] border-0 bg-[#0a0a0a] px-2 py-1 text-[11px] text-[#d1bc8c] focus:outline-none blood-ltr"
                    />
                  ) : (
                    <p className="mt-0.5 text-[#d1bc8c] truncate">{JSON.stringify(value)}</p>
                  )}
                </div>
                {isSeeded && (
                  <button
                    type="button"
                    onClick={() => removeSeedFile(path)}
                    aria-label={`Delete seeded ${path}`}
                    className="p-1 text-[#686868] hover:text-[#dc1f3a] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div dir="ltr" className="flex items-center gap-1.5">
          <input
            type="text"
            value={newPath}
            onChange={(e) => setNewPath(e.target.value)}
            placeholder="page_size.txt"
            aria-label="New MemFs file path"
            className="h-8 w-[42%] rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-white placeholder:text-[#686868] focus:outline-none blood-ltr"
          />
          <input
            type="text"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="8192"
            aria-label="New MemFs file content"
            className="h-8 flex-1 rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-[#d1bc8c] placeholder:text-[#686868] focus:outline-none blood-ltr"
          />
          <button
            type="button"
            onClick={addSeedFile}
            aria-label="Seed MemFs file"
            className="ink-fill-btn h-8 px-2.5 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive TestServer Mock Editor (simulator) */}
      <div className="space-y-2">
        <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a] flex items-center gap-1.5">
          <Globe className="w-3 h-3 text-[#dc1f3a]" />
          <span>
            {t.visualizer.httpHeading} ({Object.keys(mockHttp).length})
          </span>
        </h3>

        <div className="bg-[#141414] rounded-[2px] divide-y divide-[#1e1e1e]">
          {Object.keys(mockHttp).length === 0 && (
            <p className="px-3 py-2.5 text-[11px] text-[#686868]">{t.visualizer.httpEmpty}</p>
          )}
          {Object.entries(mockHttp).map(([url, body]) => (
            <div key={url} dir="ltr" className="px-3 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px]">
              <div className="min-w-0 flex-1">
                <p className="text-white truncate">
                  <span className="text-[#dc1f3a]">GET</span> {url}
                </p>
                <input
                  type="text"
                  value={body}
                  onChange={(e) => onMockHttpChange({ ...mockHttp, [url]: e.target.value })}
                  aria-label={`Mock body for ${url}`}
                  className="mt-1.5 w-full rounded-[2px] border-0 bg-[#0a0a0a] px-2 py-1 text-[11px] text-[#d1bc8c] focus:outline-none blood-ltr"
                />
              </div>
              <button
                type="button"
                onClick={() => removeHttpRoute(url)}
                aria-label={`Remove mock ${url}`}
                className="p-1 text-[#686868] hover:text-[#dc1f3a] transition-colors cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div dir="ltr" className="flex items-center gap-1.5">
          <input
            type="text"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="http://local/users/42"
            aria-label="Mock HTTP URL"
            className="h-8 w-[46%] rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-white placeholder:text-[#686868] focus:outline-none blood-ltr"
          />
          <input
            type="text"
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder='{"status":200,"name":"Ada"}'
            aria-label="Mock HTTP JSON response"
            className="h-8 flex-1 rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-[#d1bc8c] placeholder:text-[#686868] focus:outline-none blood-ltr"
          />
          <button
            type="button"
            onClick={addHttpRoute}
            aria-label="Add mock HTTP route"
            className="ink-fill-btn h-8 px-2.5 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Simulator Env Editor */}
      {onSeededMemEnvChange && (
        <div className="space-y-2">
          <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3 h-3 text-white" />
            <span>
              {lang === 'fa' ? 'متغیرهای محیطی (شبیه‌ساز)' : 'env variables (simulator)'} ({allEnvKeys.length})
            </span>
          </h3>

          <div className="bg-[#141414] rounded-[2px] divide-y divide-[#1e1e1e]">
            {allEnvKeys.length === 0 && (
              <p className="px-3 py-2.5 text-[11px] text-[#686868]">
                {lang === 'fa'
                  ? 'هنوز متغیر محیطی اولیه‌ای تعریف نشده.'
                  : 'no seeded env vars yet. add one below before running.'}
              </p>
            )}
            {allEnvKeys.map((key) => {
              const isSeeded = key in seededMemEnv;
              const value = isSeeded ? seededMemEnv[key] : memEnvSnapshot[key];
              return (
                <div key={key} dir="ltr" className="px-3 py-2.5 flex items-center justify-between gap-2 font-mono text-[11px]">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-white truncate">{key}</span>
                      <span className="text-[10px] text-[#686868]">
                        {isSeeded ? t.visualizer.seeded : t.visualizer.written}
                      </span>
                    </div>
                    {isSeeded ? (
                      <input
                        type="text"
                        value={seededMemEnv[key]}
                        onChange={(e) => onSeededMemEnvChange({ ...seededMemEnv, [key]: e.target.value })}
                        aria-label={`Edit env ${key}`}
                        className="mt-1.5 w-full rounded-[2px] border-0 bg-[#0a0a0a] px-2 py-1 text-[11px] text-[#d1bc8c] focus:outline-none blood-ltr"
                      />
                    ) : (
                      <p className="mt-0.5 text-[#d1bc8c] truncate">{JSON.stringify(value)}</p>
                    )}
                  </div>
                  {isSeeded && (
                    <button
                      type="button"
                      onClick={() => removeSeedEnv(key)}
                      aria-label={`Delete seeded env ${key}`}
                      className="p-1 text-[#686868] hover:text-[#dc1f3a] transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div dir="ltr" className="flex items-center gap-1.5">
            <input
              type="text"
              value={newEnvKey}
              onChange={(e) => setNewEnvKey(e.target.value)}
              placeholder="APP_MODE"
              aria-label="New simulator env key"
              className="h-8 w-[42%] rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-white placeholder:text-[#686868] focus:outline-none blood-ltr"
            />
            <input
              type="text"
              value={newEnvVal}
              onChange={(e) => setNewEnvVal(e.target.value)}
              placeholder="prod"
              aria-label="New simulator env value"
              className="h-8 flex-1 rounded-[2px] border-0 bg-[#141414] px-2.5 font-mono text-[11px] text-[#d1bc8c] placeholder:text-[#686868] focus:outline-none blood-ltr"
            />
            <button
              type="button"
              onClick={addSeedEnv}
              aria-label="Seed simulator env variable"
              className="ink-fill-btn h-8 px-2.5 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Deterministic Seeded RNG Control */}
      {onRandSeedChange && (
        <div className="space-y-2">
          <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#8a8a8a] flex items-center gap-1.5">
            <Dices className="w-3 h-3 text-[#dc1f3a]" />
            <span>{lang === 'fa' ? 'مقدار seed برای std.rand.Seeded' : 'seeded rng (std.rand)'}</span>
          </h3>
          <div dir="ltr" className="bg-[#141414] rounded-[2px] px-3 py-2.5 flex items-center justify-between gap-3 blood-ltr">
            <span className="text-[11px] text-[#8a8a8a]">
              {lang === 'fa' ? 'seed اولیه' : 'initial seed'}
            </span>
            <input
              type="number"
              min={1}
              value={randSeed}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                onRandSeedChange(Number.isFinite(parsed) && parsed > 0 ? parsed : 42);
              }}
              aria-label="Initial random seed"
              className="h-8 w-28 rounded-[2px] border-0 bg-[#0a0a0a] px-2.5 font-mono text-[11px] text-[#d1bc8c] tabular-nums focus:outline-none blood-ltr"
            />
          </div>
        </div>
      )}
    </div>
  );
}
