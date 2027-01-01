import type { ReactNode } from 'react';

/**
 * Hidden SVG filter definitions for rough screen-printed rubber stamps
 * and hand-inked crimson tab underlines. Mounted once at app root.
 */
export function InkFilterDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute', pointerEvents: 'none' }}>
      <defs>
        <filter id="stamp-1" x="-12%" y="-25%" width="124%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.055 0.085" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-2" x="-12%" y="-25%" width="124%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.062 0.09" numOctaves="2" seed="19" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-3" x="-12%" y="-25%" width="124%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.08" numOctaves="2" seed="31" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-4" x="-12%" y="-25%" width="124%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.068 0.095" numOctaves="2" seed="43" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-5" x="-12%" y="-25%" width="124%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.058 0.082" numOctaves="2" seed="61" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ink-stroke" x="-6%" y="-80%" width="112%" height="260%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045 0.22" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Solid crimson geometric Blood mark sized to match the Anton wordmark cap height.
 * An original stark angular droplet/cut silhouette evoking static precision.
 */
export function BloodMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 1L36.5 24.5C38.6 27.6 39 31.6 37.5 35.3C34.8 42.1 28 47 20 47C12 47 5.2 42.1 2.5 35.3C1 31.6 1.4 27.6 3.5 24.5L20 1Z"
        fill="#dc1f3a"
      />
    </svg>
  );
}

/**
 * Signature 1: Rubber-stamp highlight.
 * Bold uppercase #0a0a0a ink text on a rough displaced crimson ::before block.
 */
interface StampProps {
  children: ReactNode;
  seed?: 1 | 2 | 3 | 4 | 5;
  tone?: 'crimson' | 'white' | 'muted';
  hit?: boolean;
  className?: string;
}

export function Stamp({
  children,
  seed = 1,
  tone = 'crimson',
  hit = false,
  className = '',
}: StampProps) {
  const toneCls =
    tone === 'white'
      ? 'ink-stamp-white'
      : tone === 'muted'
        ? 'ink-stamp-muted'
        : '';
  return (
    <span
      data-seed={seed}
      className={`ink-stamp ${toneCls} ${hit ? 'ink-stamp-hit' : ''} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Editorial section layout:
 * - wide (>=1024px): 260px left rail + wide content column
 * - medium (768–1023px): title left, description right, content full width below
 * - phone (<768px): single column
 */
interface SectionLayoutProps {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  railLink?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionLayout({
  id,
  title,
  description,
  railLink,
  children,
  className = '',
}: SectionLayoutProps) {
  return (
    <section id={id} className={`ink-container py-16 md:py-24 ${className}`}>
      <div className="ink-section-grid">
        <div className="ink-section-rail space-y-4">
          <h2 className="ink-section-title">{title}</h2>
          <div className="space-y-4">
            {description && (
              <div className="text-[#8a8a8a] leading-[1.7] max-w-[34ch] lg:max-w-none">
                {description}
              </div>
            )}
            {railLink && <div className="pt-1">{railLink}</div>}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/**
 * Reusable tab row matching the printed-ink spec:
 * uppercase, grey idle, white active, thin grey baseline,
 * rough hand-inked crimson stroke under active tab, optional right-aligned crimson action.
 */
export interface InkTabItem<T extends string = string> {
  id: T;
  label: string;
}

interface InkTabsProps<T extends string> {
  tabs: InkTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  action?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function InkTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  action,
  ariaLabel = 'Section tabs',
  className = '',
}: InkTabsProps<T>) {
  return (
    <div className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 ${className}`}>
      <div role="tablist" aria-label={ariaLabel} className="ink-tab-list">
        {tabs.map((tab) => {
          const active = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-active={active ? 'true' : 'false'}
              onClick={() => onChange(tab.id)}
              className="ink-tab"
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {action && <div className="flex items-center gap-5 shrink-0">{action}</div>}
    </div>
  );
}
