import { useMemo, useRef, useState } from 'react';
import { BLOOD_DOCS, type DocSection } from '../data/docs';
import { BLOOD_PRESETS } from '../data/presets';
import { useI18n } from '../lib/i18n';
import { RunnableDocSnippet } from './RunnableDocSnippet';
import { SectionLayout, Stamp } from './InkPrimitives';

interface TerminalEntry {
  id: string;
  cmd: string;
  lines: string[];
  tone?: 'normal' | 'error' | 'accent';
}

interface TerminalDocsViewProps {
  activeDocId: string;
  onSelectDoc: (docId: string) => void;
  onOpenPreset: (presetId: string) => void;
  onOpenCustomCode: (code: string, label: string) => void;
  onOpenCheatSheet: () => void;
}

const GROUPS: Array<DocSection['group']> = ['Language', 'Effects', 'Toolchain', 'Reference'];

export function TerminalDocsView({
  activeDocId,
  onSelectDoc,
  onOpenPreset,
  onOpenCustomCode,
  onOpenCheatSheet,
}: TerminalDocsViewProps) {
  const { t, lang, isRtl } = useI18n();
  const [filter, setFilter] = useState('');
  const [cmdInput, setCmdInput] = useState('');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 'init',
      cmd: 'help',
      lines: [
        'available commands:',
        '  ls                     list documentation topics',
        '  cat <topic>            open a doc page (overview, syntax, match, effects, provide, cli, errors)',
        '  search <term>          search docs & error codes',
        '  open <preset-id>       open example in playground (hello-blood, fs-memfs-test, diagnostics-demo)',
        '  cheat                  open the syntax quick-reference drawer',
        '  clear                  clear terminal output',
      ],
    },
  ]);
  const promptRef = useRef<HTMLInputElement>(null);

  const activeDoc = BLOOD_DOCS.find((d) => d.id === activeDocId) || BLOOD_DOCS[0];

  const filteredDocs = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return BLOOD_DOCS;
    return BLOOD_DOCS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
        (d.table && d.table.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q))))
    );
  }, [filter]);

  const copyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd(null), 1500);
    } catch {
      setCopiedCmd(null);
    }
  };

  const runTerminalCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [verb, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(' ').toLowerCase();
    const id = `${Date.now()}-${Math.random()}`;

    if (verb === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }

    if (verb === 'help') {
      setHistory((h) => [
        ...h,
        { id, cmd: trimmed, lines: ['ls | cat <topic> | search <term> | open <preset> | man blood-check | clear'] },
      ]);
      setCmdInput('');
      return;
    }

    if (verb === 'ls') {
      setHistory((h) => [
        ...h,
        { id, cmd: trimmed, lines: BLOOD_DOCS.map((d) => `${d.id.padEnd(12)} ${d.path}`) },
      ]);
      setCmdInput('');
      return;
    }

    if (verb === 'cat') {
      const target = BLOOD_DOCS.find(
        (d) => d.id === arg || d.path.toLowerCase().includes(arg) || d.title.toLowerCase().includes(arg)
      );
      if (target) {
        onSelectDoc(target.id);
        setHistory((h) => [
          ...h,
          { id, cmd: trimmed, lines: [`opened ${target.path} — ${target.title}`], tone: 'accent' },
        ]);
      } else {
        setHistory((h) => [
          ...h,
          {
            id,
            cmd: trimmed,
            lines: [`cat: '${arg}' not found. try: ${BLOOD_DOCS.map((d) => d.id).join(', ')}`],
            tone: 'error',
          },
        ]);
      }
      setCmdInput('');
      return;
    }

    if (verb === 'search') {
      if (!arg) {
        setHistory((h) => [...h, { id, cmd: trimmed, lines: ['usage: search <term>'], tone: 'error' }]);
      } else {
        const hits = BLOOD_DOCS.filter(
          (d) =>
            d.title.toLowerCase().includes(arg) ||
            d.summary.toLowerCase().includes(arg) ||
            d.paragraphs.some((p) => p.toLowerCase().includes(arg)) ||
            (d.table && d.table.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(arg))))
        );
        if (hits.length === 0) {
          setHistory((h) => [...h, { id, cmd: trimmed, lines: [`no matches for "${arg}"`] }]);
        } else {
          onSelectDoc(hits[0].id);
          setHistory((h) => [
            ...h,
            { id, cmd: trimmed, lines: hits.map((d) => `${d.id.padEnd(10)} ${d.title}`), tone: 'accent' },
          ]);
        }
      }
      setCmdInput('');
      return;
    }

    if (verb === 'open') {
      const preset = BLOOD_PRESETS.find((p) => p.id === arg || p.title.toLowerCase().includes(arg));
      if (preset) {
        onOpenPreset(preset.id);
      } else {
        setHistory((h) => [
          ...h,
          {
            id,
            cmd: trimmed,
            lines: [`unknown preset '${arg}'. available: ${BLOOD_PRESETS.map((p) => p.id).join(', ')}`],
            tone: 'error',
          },
        ]);
      }
      setCmdInput('');
      return;
    }

    if (verb === 'man') {
      onSelectDoc('cli');
      setHistory((h) => [
        ...h,
        {
          id,
          cmd: trimmed,
          lines: [
            'blood-check(1) — incremental type, capability, and exhaustiveness checker',
            'usage: blood check [--json] [path]',
            'emits diagnostics with stable codes (E0101–E0602, W0104) and repair hints.',
          ],
          tone: 'accent',
        },
      ]);
      setCmdInput('');
      return;
    }

    if (verb === 'cheat' || verb === 'cheatsheet') {
      onOpenCheatSheet();
      setHistory((h) => [
        ...h,
        { id, cmd: trimmed, lines: ['opened Blood syntax quick-reference drawer.'], tone: 'accent' },
      ]);
      setCmdInput('');
      return;
    }

    setHistory((h) => [
      ...h,
      { id, cmd: trimmed, lines: [`command not found: ${verb}. type 'help' for available commands.`], tone: 'error' },
    ]);
    setCmdInput('');
  };

  return (
    <SectionLayout
      title={lang === 'fa' ? t.docs.title : 'DOCS'}
      description={
        <div className="space-y-6">
          <p>
            {BLOOD_DOCS.length} {lang === 'fa' ? t.docs.manualsSuffix : 'manuals'} ·{' '}
            {lang === 'fa' ? t.docs.keyboardSearchable : 'keyboard searchable'}
          </p>

          {/* Flat borderless filter input */}
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={lang === 'fa' ? t.docs.filterPlaceholder : 'filter manuals...'}
            aria-label="Filter documentation"
            className="w-full bg-[#141414] rounded-[2px] px-3 py-2 text-[13px] text-[#ffffff] placeholder:text-[#686868] focus:outline-none"
          />

          {/* Quiet typographic directory index in the 260px rail */}
          <nav className="space-y-5" aria-label="Documentation topics">
            {GROUPS.map((group) => {
              const items = filteredDocs.filter((d) => d.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                    {group}
                  </p>
                  <ul className="space-y-1">
                    {items.map((doc) => {
                      const active = doc.id === activeDoc.id;
                      return (
                        <li key={doc.id}>
                          <button
                            type="button"
                            onClick={() => onSelectDoc(doc.id)}
                            className={`w-full text-start py-1 text-[13px] transition-colors cursor-pointer ${
                              active
                                ? 'text-[#dc1f3a] font-medium'
                                : 'text-[#8a8a8a] hover:text-[#ffffff]'
                            }`}
                          >
                            {active ? '▸ ' : ''}
                            {lang === 'fa' ? doc.title : doc.title.toLowerCase()}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
            {filteredDocs.length === 0 && (
              <p className="text-[12px] text-[#686868]">
                {t.docs.noMatches} &quot;{filter}&quot;.
              </p>
            )}
          </nav>
        </div>
      }
      railLink={
        <button
          type="button"
          onClick={onOpenCheatSheet}
          className="text-[#dc1f3a] hover:text-[#f23652] transition-colors cursor-pointer text-[13px]"
        >
          {lang === 'fa' ? t.docs.cheatSheet : 'syntax cheat sheet'} ↗
        </button>
      }
      className="animate-panel-in"
    >
      <article dir="ltr" className="space-y-10 text-left">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-[12px]">
            <Stamp seed={1}>{activeDoc.group}</Stamp>
            <span className="text-[#686868]">blood doc ~/{activeDoc.path}</span>
          </div>
          <h2 className="ink-section-title">{activeDoc.title}</h2>
          <p className="text-[#8a8a8a] max-w-[66ch]">{activeDoc.summary.toLowerCase()}</p>
        </div>

        <div className="space-y-4 max-w-[68ch]">
          {activeDoc.paragraphs.map((p, idx) => (
            <p key={idx} className="text-[#ffffff]/90 leading-[1.75]">
              {p}
            </p>
          ))}
        </div>

        {activeDoc.commands && (
          <div className="space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
              {t.docs.commandRef}
            </h3>
            <div className="space-y-3">
              {activeDoc.commands.map((item) => (
                <div
                  key={item.cmd}
                  className="bg-[#141414] rounded-[2px] px-4 py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="min-w-0 space-y-1">
                    <code className="text-[13px] text-[#ffffff] break-all">
                      <span className="text-[#dc1f3a] mr-2">$</span>
                      {item.cmd}
                    </code>
                    <p className="text-[12.5px] text-[#8a8a8a]">{item.desc.toLowerCase()}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCommand(item.cmd)}
                    className="text-[12px] text-[#8a8a8a] hover:text-[#ffffff] shrink-0 self-start sm:self-center cursor-pointer"
                  >
                    {copiedCmd === item.cmd
                      ? lang === 'fa'
                        ? t.docs.copied
                        : 'copied'
                      : lang === 'fa'
                        ? t.docs.copy
                        : 'copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gridless table: key figures white, comparisons grey, codes crimson */}
        {activeDoc.table && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.05em] text-[#686868]">
                  {activeDoc.table.headers.map((h) => (
                    <th key={h} className="py-2 pr-6 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {activeDoc.table.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2.5 pr-6 align-top ${
                          cIdx === 0
                            ? 'text-[#dc1f3a] font-medium whitespace-nowrap'
                            : cIdx === 1
                              ? 'text-[#ffffff]'
                              : 'text-[#8a8a8a]'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeDoc.examples.length > 0 && (
          <div className="space-y-8">
            {activeDoc.examples.map((ex) => (
              <RunnableDocSnippet
                key={`${activeDoc.id}-${ex.label}`}
                label={ex.label}
                initialCode={ex.code}
                onOpenInPlayground={(editedCode) =>
                  ex.presetId && editedCode === ex.code
                    ? onOpenPreset(ex.presetId)
                    : onOpenCustomCode(editedCode, `${activeDoc.id}.blood`)
                }
              />
            ))}
          </div>
        )}

        {/* Flat interactive terminal prompt (embedded demo window) */}
        <div className="space-y-3 pt-4">
          <p
            className={`text-[12px] text-[#686868] ${isRtl ? 'text-right' : 'text-left'}`}
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {t.docs.terminalHintPrefix}{' '}
            <code className="text-[#d1bc8c]">ls</code>,{' '}
            <code className="text-[#d1bc8c]">cat provide</code>,{' '}
            <code className="text-[#d1bc8c]">search E0204</code>{' '}
            {t.docs.terminalHintOr}{' '}
            <code className="text-[#d1bc8c]">open diagnostics-demo</code>
          </p>

          <div
            dir="ltr"
            onClick={() => promptRef.current?.focus()}
            className="bg-[#141414] rounded-[2px] px-4 py-4 font-mono text-[13px] cursor-text blood-ltr"
          >
            {history.length > 0 && (
              <div className="space-y-3 mb-4 max-h-56 overflow-y-auto">
                {history.map((entry) => (
                  <div key={entry.id}>
                    <div>
                      <span className="text-[#dc1f3a] mr-2">$</span>
                      <span className="text-[#ffffff]">{entry.cmd}</span>
                    </div>
                    <div
                      className={`mt-1 pl-4 space-y-0.5 whitespace-pre-wrap ${
                        entry.tone === 'error'
                          ? 'text-[#dc1f3a]'
                          : entry.tone === 'accent'
                            ? 'text-[#d1bc8c]'
                            : 'text-[#8a8a8a]'
                      }`}
                    >
                      {entry.lines.map((l, idx) => (
                        <div key={idx}>{l}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runTerminalCommand(cmdInput);
              }}
              className="flex items-center gap-2"
            >
              <span className="text-[#dc1f3a] shrink-0">$</span>
              <input
                ref={promptRef}
                type="text"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder={t.docs.terminalPlaceholder.toLowerCase()}
                aria-label="Documentation terminal command input"
                className="w-full bg-transparent text-[#ffffff] placeholder:text-[#686868] focus:outline-none blood-ltr"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="text-[#dc1f3a] hover:text-[#f23652] shrink-0 cursor-pointer text-[12px]"
              >
                run
              </button>
            </form>
          </div>
        </div>
      </article>
    </SectionLayout>
  );
}
