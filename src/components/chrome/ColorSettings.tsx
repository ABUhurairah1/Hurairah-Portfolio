import { useId, useRef, useState } from 'react';
import { useAccentColor } from '@/hooks/useAccentColor';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Icon } from '@/components/ui/Icon';

/**
 * The eight-swatch accent panel.
 *
 * The template identified swatches positionally with `:nth-child` and no data
 * attribute, so the mapping between a button and its colour lived only in CSS.
 * Here each button comes from `ACCENTS`, carries a real name, and reports
 * `aria-pressed` — previously it was an unlabelled empty `<button>`.
 *
 * `.tf-left-bar` (the gear trigger) was commented out on every blog page in
 * the original; it is enabled site-wide here.
 *
 * The close control is `.btn-close-popup`, not the template's
 * `.icon-close-popup`: any class starting with `icon-` picks up the icomoon
 * `:before` glyph, so the button drew a cross of its own on top of the `<Icon>`
 * it wraps — two overlapping ✕ marks.
 */
export function ColorSettings() {
  const [open, setOpen] = useState(false);
  const { accent, setAccent, accents } = useAccentColor();
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useFocusTrap(panelRef, open, () => setOpen(false));

  return (
    <>
      <div className="tf-left-bar">
        <button
          type="button"
          className="btn-setting-color"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Open colour settings"
        >
          <Icon name="gear" />
        </button>
      </div>

      {open && (
        <div
          className="offcanvas-backdrop show"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id={panelId}
        className={`offcanvas offcanvas-end offcanvas-color${open ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Colour settings"
        hidden={!open}
      >
        <div className="offcanvas-content" ref={panelRef}>
          <button
            type="button"
            className="btn-close-popup"
            onClick={() => setOpen(false)}
            aria-label="Close colour settings"
          >
            <Icon name="close" />
          </button>

          <div className="canvas-header">
            <h2 className="fw-semibold">Configuration</h2>
          </div>

          <div className="canvas-body">
            <h3 className="title fw-semibold" id={`${panelId}-colors`}>
              COLORS
            </h3>
            <div
              className="settings-color list-choose"
              role="group"
              aria-labelledby={`${panelId}-colors`}
            >
              {accents.map((swatch) => (
                <button
                  key={swatch.id}
                  type="button"
                  className={`choose-item link-no-action${accent === swatch.id ? ' active' : ''}`}
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={`${swatch.label} accent`}
                  aria-pressed={accent === swatch.id}
                  onClick={() => setAccent(swatch.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
