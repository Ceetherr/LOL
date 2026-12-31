import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { GlossaryTerm, Lang } from '../types';
import { BidiText } from './BidiText';

interface TermTipProps {
  term: GlossaryTerm;
  lang: Lang;
  children: ReactNode;
}

export function TermTip({ term, lang, children }: TermTipProps) {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const hideTimer = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; ready: boolean }>({
    top: -9999,
    left: -9999,
    ready: false,
  });

  const clearHide = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const scheduleHide = () => {
    if (pinned) return;
    clearHide();
    hideTimer.current = window.setTimeout(() => {
      setOpen(false);
    }, 120);
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !tipRef.current) return;

    const recalc = () => {
      if (!triggerRef.current || !tipRef.current) return;
      const trig = triggerRef.current.getBoundingClientRect();
      const tip = tipRef.current.getBoundingClientRect();
      const margin = 12;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let top = trig.top - tip.height - 8;
      if (top < margin) {
        top = trig.bottom + 8;
      }
      if (top + tip.height > vh - margin) {
        top = Math.max(margin, vh - tip.height - margin);
      }

      let left = trig.left + trig.width / 2 - tip.width / 2;
      left = Math.max(margin, Math.min(left, vw - tip.width - margin));

      setPos({ top, left, ready: true });
    };

    recalc();
    window.addEventListener('resize', recalc);
    window.addEventListener('scroll', recalc, true);
    return () => {
      window.removeEventListener('resize', recalc);
      window.removeEventListener('scroll', recalc, true);
    };
  }, [open, lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinned(false);
        setOpen(false);
      }
    };
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        tipRef.current?.contains(target)
      ) {
        return;
      }
      setPinned(false);
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  useEffect(() => () => clearHide(), []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-open={open ? 'true' : 'false'}
        aria-expanded={open}
        className="term-tip-trigger"
        onMouseEnter={() => {
          clearHide();
          setOpen(true);
        }}
        onMouseLeave={scheduleHide}
        onClick={(e) => {
          e.stopPropagation();
          clearHide();
          if (open && pinned) {
            setPinned(false);
            setOpen(false);
          } else {
            setPinned(true);
            setOpen(true);
          }
        }}
      >
        {children}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={tipRef}
            role="tooltip"
            dir={lang === 'fa' ? 'rtl' : 'ltr'}
            onMouseEnter={clearHide}
            onMouseLeave={scheduleHide}
            style={{
              position: 'fixed',
              top: pos.top,
              left: pos.left,
              zIndex: 100,
              maxWidth: 'min(320px, calc(100vw - 24px))',
              width: 'max-content',
              visibility: pos.ready ? 'visible' : 'hidden',
            }}
            className="rounded-[3px] border border-[#262626] bg-[#121212] p-3 text-xs text-white"
          >
            <div className="mb-1 flex items-center justify-between gap-3 border-b border-[#1f1f1f] pb-1.5">
              <bdi dir="ltr" className="font-code text-[11px] font-semibold text-[#5ea4b8]">
                {term.term}
              </bdi>
              <span className="font-code text-[10px] text-[#686868]">
                {lang === 'fa' ? 'واژه‌نامه' : 'glossary'}
              </span>
            </div>
            <p className="leading-relaxed text-[#d4d4d4]">
              <BidiText text={term.short[lang]} />
            </p>
            {term.example && (
              <pre
                dir="ltr"
                className="mt-2 overflow-x-auto rounded-[2px] bg-[#0a0a0a] px-2 py-1.5 font-code text-[11px] text-[#d1bc8c]"
              >
                {term.example}
              </pre>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
