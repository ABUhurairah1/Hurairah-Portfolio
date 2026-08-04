import { Icon } from '@/components/ui/Icon';

interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

/** Builds a compact page list: first, last, current +/- 1, with gaps. */
function pageItems(page: number, pageCount: number): (number | 'gap')[] {
  if (pageCount <= 5) return Array.from({ length: pageCount }, (_, i) => i + 1);

  const items: (number | 'gap')[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);

  if (start > 2) items.push('gap');
  for (let i = start; i <= end; i += 1) items.push(i);
  if (end < pageCount - 1) items.push('gap');
  items.push(pageCount);

  return items;
}

/** The template's pagination was static `<li>` links to `#`. This one works. */
export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav className="wd-full effectFade fadeUp no-div" aria-label="Project pages">
      <ul className="wg-pagination">
        {pageItems(page, pageCount).map((item, index) =>
          item === 'gap' ? (
            <li key={`gap-${index}`}>
              <span className="pagination-item" aria-hidden="true">
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                className={`pagination-item${item === page ? ' active' : ''}`}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Page ${item}`}
                onClick={() => onChange(item)}
              >
                {item}
              </button>
            </li>
          )
        )}
        <li>
          <button
            type="button"
            className="pagination-item"
            onClick={() => onChange(Math.min(pageCount, page + 1))}
            disabled={page === pageCount}
            aria-label="Next page"
          >
            <Icon name="angle-right-solid" />
          </button>
        </li>
      </ul>
    </nav>
  );
}
