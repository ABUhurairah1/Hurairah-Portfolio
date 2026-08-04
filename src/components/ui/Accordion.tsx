import { useId, useRef, useState } from 'react';
import { Icon } from './Icon';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Index open on first render; -1 for all closed. */
  defaultOpen?: number;
  className?: string;
}

/**
 * Replaces Bootstrap's collapse plugin.
 *
 * The original markup was also internally inconsistent: `#faq-1` carried
 * `aria-expanded="true"` but no `.show` class, while `#faq-2` had `.show` with
 * `aria-expanded="false"` — so the visible panel and the announced state
 * disagreed. Here a single piece of state drives both.
 */
export function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);
  const baseId = useId();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    let next: number | null = null;

    if (event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;

    if (next !== null) {
      event.preventDefault();
      buttonRefs.current[next]?.focus();
    }
  };

  return (
    <div className={`accordion-faq_list${className ? ` ${className}` : ''}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${item.id}`;
        const buttonId = `${baseId}-button-${item.id}`;

        return (
          <div className="accordion-faq_item" key={item.id}>
            <button
              type="button"
              id={buttonId}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              className={`accordion-action text-body-1 letter-space--1 fw-medium${
                isOpen ? '' : ' collapsed'
              }`}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="accordion-order">{String(index + 1).padStart(2, '0')}</span>
              <span className="accordion-text">{item.question}</span>
              <span className="ic-wrap d-flex">
                <Icon name="arrow-caret-down" className="fs-10" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`collapse${isOpen ? ' show' : ''}`}
              hidden={!isOpen}
            >
              <p className="accordion-content">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
