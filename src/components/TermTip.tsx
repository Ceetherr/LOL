import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { lookupGlossaryTerm } from '../data/glossary';
import { useI18n } from '../lib/i18n';
import { Stamp } from './InkPrimitives';
import { BidiText } from './BidiText';

interface TermTipProps {
  /** Glossary term id or exact name, e.g. "llvm", "gc", "memfs" */
  term: string;
  /** Visible inline label (defaults to the glossary entry term) */
  label?: string;
  /** Optional custom inline trigger content (e.g. a Stamp) */
  children?: ReactNode;
  /** Optional callback to open the full glossary drawer */
  onOpenGlossary?: (term: string) => void;
  className?: string;
}

interface TooltipCoords {
  left: number;
  top: number;
  ready: boolean;
}

const VIEWPORT_MARGIN = 12;
const TRIGGER_GAP = 8;

export function TermTip({ term, label, children, onOpenGlossary, className = '' }: TermTipProps) {
  const { lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<TooltipCoords>({ left: 0, top: 0, ready: false });
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const entry = lookupGlossaryTerm(term);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 120);
  };

  const updatePosition = useCallback(() => {
    const triggerEl = wrapRef.current;
    const tipEl = tipRef.current;
    if (!triggerEl || !tipEl) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const triggerRect = triggerEl.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const tipWidth = tipRect.width || Math.min(320, vw - VIEWPORT_MARGIN * 2);
    const tipHeight = tipRect.height || 180;

    // Center over the word horizontally, clamped strictly inside the viewport
    const idealLeft = triggerRect.left + triggerRect.width / 2 - tipWidth / 2;
    const maxLeft = Math.max(VIEWPORT_MARGIN, vw - tipWidth - VIEWPORT_MARGIN);
    const left = Math.max(VIEWPORT_MARGIN, Math.min(idealLeft, maxLeft));

    // Prefer above the word; flip below if there is insufficient space above
    const spaceAbove = triggerRect.top - VIEWPORT_MARGIN;
    const spaceBelow = vh - triggerRect.bottom - VIEWPORT_MARGIN;
    let top: number;
    if (spaceAbove >= tipHeight + TRIGGER_GAP || spaceAbove >= spaceBelow) {
      top = triggerRect.top - tipHeight - TRIGGER_GAP;
    } else {
      top = triggerRect.bottom + TRIGGER_GAP;
    }

    const maxTop = Math.max(VIEWPORT_MARGIN, vh - tipHeight - VIEWPORT_MARGIN);
    top = Math.max(VIEWPORT_MARGIN, Math.min(top, maxTop));

    setCoords({ left: Math.round(left), top: Math.round(top), ready: true });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setCoords((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    updatePosition();
  }, [open, lang, entry?.id, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || tipRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onViewportChange = () => updatePosition();

    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, true);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
    };
  }, [open, updatePosition]);

  useEffect(() => clearCloseTimer, []);

  if (!entry) {
    return <span className={className}>{children ?? label ?? term}</span>;
  }

  const shortText = lang === 'fa' ? entry.shortFa : entry.shortEn;
  const detailText = lang === 'fa' ? entry.detailFa : entry.detailEn;
  const analogyText = lang === 'fa' ? entry.analogyFa : entry.analogyEn;

  return (
    <span
      ref={wrapRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => {
        clearCloseTimer();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          clearCloseTimer();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={`${entry.term}: ${shortText}`}
        className={
          children
            ? 'inline cursor-help transition-opacity hover:opacity-85'
            : 'inline border-b border-dotted border-[#dc1f3a]/80 text-[#ffffff] hover:text-[#dc1f3a] hover:border-[#dc1f3a] transition-colors cursor-help'
        }
      >
        {children ?? label ?? entry.term}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <span
            ref={tipRef}
            role="tooltip"
            dir={lang === 'fa' ? 'rtl' : 'ltr'}
            style={{ left: `${coords.left}px`, top: `${coords.top}px` }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className={`fixed z-50 w-[min(320px,calc(100vw-24px))] max-h-[calc(100vh-24px)] overflow-y-auto rounded-[2px] border border-[#2a2a2a] bg-[#141414] p-3.5 text-start font-normal normal-case tracking-normal leading-[1.6] block ${
              coords.ready ? 'animate-panel-in opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <span className="flex items-center justify-between gap-2 mb-2">
              <span dir="ltr" className="font-mono text-[12.5px] font-semibold text-white blood-ltr">
                {entry.term}
              </span>
              <Stamp seed={2} tone="crimson" className="text-[10px]">
                {entry.category}
              </Stamp>
            </span>

            <span className="block text-[12px] text-[#ffffff] mb-1.5">
              <BidiText text={shortText} />
            </span>

            <span className="block text-[11.5px] text-[#8a8a8a] mb-2">
              <BidiText text={detailText} />
            </span>

            <span className="block text-[11px] text-[#d1bc8c]">
              {lang === 'fa' ? 'مثال ساده: ' : 'think of it as: '}
              <BidiText text={analogyText} />
            </span>

            {onOpenGlossary && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                  onOpenGlossary(entry.term);
                }}
                className="mt-2.5 block text-[11px] text-[#dc1f3a] hover:text-[#f23652] cursor-pointer"
              >
                {lang === 'fa' ? 'دیدن در واژه‌نامه ↗' : 'view in glossary ↗'}
              </button>
            )}
          </span>,
          document.body
        )}
    </span>
  );
}
