import type { ReactNode } from 'react';

interface SectionLayoutProps {
  rail?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function SectionLayout({ rail, children, className = '' }: SectionLayoutProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-[clamp(16px,4vw,48px)] ${className}`}
    >
      {rail ? (
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <aside className="w-full shrink-0 lg:sticky lg:top-16 lg:w-[260px]">
            {rail}
          </aside>
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      ) : (
        <main className="min-w-0 w-full">{children}</main>
      )}
    </div>
  );
}
