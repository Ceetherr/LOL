export interface InkTabItem<T extends string> {
  id: T;
  label: string;
  badge?: string | number;
}

interface InkTabsProps<T extends string> {
  tabs: InkTabItem<T>[];
  active: T;
  onChange: (id: T) => void;
  className?: string;
}

export function InkTabs<T extends string>({ tabs, active, onChange, className = '' }: InkTabsProps<T>) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-6 overflow-x-auto border-b border-[#1c1c1c] pb-0.5 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-active={isActive ? 'true' : 'false'}
            onClick={() => onChange(tab.id)}
            className="ink-tab-btn flex items-center gap-2 shrink-0"
          >
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge !== '' && (
              <span className="font-code text-[10px] text-[#5ea4b8] tabular-nums">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
