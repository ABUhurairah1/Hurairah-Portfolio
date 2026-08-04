import { useRef, type ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: ReactNode;
}

interface TabsProps {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
  /** Shared id prefix so `aria-controls` resolves to the matching TabPanel.
   *  Pass the same value to both; without it each component would mint its own
   *  `useId` and the reference would dangle. */
  idBase: string;
}

/**
 * Replaces Bootstrap's tab plugin for the pricing monthly/annual switch.
 * Adds roving-tabindex keyboard support (arrows, Home, End) that the original
 * anchor-based markup had no way to provide.
 */
export function Tabs({ items, active, onChange, className, idBase }: TabsProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = items.findIndex((item) => item.id === active);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const last = items.length - 1;
    let next: number | null = null;

    if (event.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    else if (event.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;

    if (next !== null) {
      event.preventDefault();
      onChange(items[next].id);
      refs.current[next]?.focus();
    }
  };

  return (
    <ul className={`pricing-tab_btn${className ? ` ${className}` : ''}`} role="tablist">
      {items.map((item, index) => {
        const isActive = item.id === active;
        return (
          <li className="nav-tab-item" key={item.id} role="presentation">
            <button
              type="button"
              role="tab"
              id={`${idBase}-tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`${idBase}-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              ref={(el) => {
                refs.current[index] = el;
              }}
              className={`tf-btn-tab fw-medium letter-space--1${isActive ? ' active' : ''}`}
              onClick={() => onChange(item.id)}
              onKeyDown={handleKeyDown}
            >
              <span className="dot-active" />
              {item.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

interface TabPanelProps {
  id: string;
  active: boolean;
  labelledBy: string;
  children: ReactNode;
}

export function TabPanel({ id, active, labelledBy, children }: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      hidden={!active}
      className={`tab-pane${active ? ' active show' : ''}`}
    >
      {children}
    </div>
  );
}
