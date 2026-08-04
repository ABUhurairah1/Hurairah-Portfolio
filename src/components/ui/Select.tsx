import { useEffect, useId, useRef, useState } from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  name: string;
  label: string;
  placeholder: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  className?: string;
}

/**
 * Replaces the template's two `.nice-select` widgets.
 *
 * In the original these were pre-rendered `<div>`s with no `<select>`, no
 * `name` and no value — clicking an option did nothing and the form could
 * never submit either field. This is a real listbox: keyboard operable,
 * announced correctly, and bound to form state via a hidden native input so it
 * participates in normal form submission.
 */
export function Select({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  required,
  error,
  className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;
  const errorId = `${baseId}-error`;

  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.querySelectorAll('li')[activeIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex]);

  const commit = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    setOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!open) {
          setOpen(true);
          setActiveIndex(
            Math.max(
              0,
              options.findIndex((o) => o.value === value)
            )
          );
        } else {
          setActiveIndex((i) => (i + 1) % options.length);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (open) setActiveIndex((i) => (i - 1 + options.length) % options.length);
        break;
      case 'Home':
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case 'End':
        if (open) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (open) commit(activeIndex);
        else setOpen(true);
        break;
      case 'Escape':
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <div className={`nc-wrap${className ? ` ${className}` : ''}`} ref={wrapperRef}>
      <p className="select-label fs-14 text-white-64 d-sm-none" id={`${baseId}-label`}>
        {label} {required && <span className="text-primary">*</span>}
      </p>

      {/* Carries the value into native form submission and validation. */}
      <input type="hidden" name={name} value={value} />

      <div
        role="combobox"
        tabIndex={0}
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-labelledby={`${baseId}-label`}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`nice-select${open ? ' open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={handleKeyDown}
      >
        <span className="current letter-space--1">{selected?.label ?? placeholder}</span>
        <ul className="list" role="listbox" id={listboxId} ref={listRef} aria-label={label}>
          {options.map((option, index) => (
            // Keyboard selection is handled on the combobox itself (arrows +
            // Enter), which is the pattern the listbox role expects; options
            // are pointer targets only.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={option.value}
              role="option"
              aria-selected={option.value === value}
              className={[
                'option',
                option.value === value ? 'selected' : '',
                index === activeIndex && open ? 'focus' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={(event) => {
                event.stopPropagation();
                commit(index);
              }}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>

      {error && (
        <p className="field-error text-body-3" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
