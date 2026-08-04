import type { ReactNode } from 'react';

interface GridProps {
  /** Column counts per breakpoint, mapping to the template's
   *  `.tf-grid-layout .{sm,md,lg,xl}-col-N` classes. */
  cols?: { base?: number; sm?: number; md?: number; lg?: number; xl?: number };
  className?: string;
  children: ReactNode;
}

/** Typed front-end for `.tf-grid-layout`, which the template drove with
 *  hand-written class strings. */
export function Grid({ cols = {}, className, children }: GridProps) {
  const classes = ['tf-grid-layout'];
  if (cols.base) classes.push(`col-${cols.base}`);
  if (cols.sm) classes.push(`sm-col-${cols.sm}`);
  if (cols.md) classes.push(`md-col-${cols.md}`);
  if (cols.lg) classes.push(`lg-col-${cols.lg}`);
  if (cols.xl) classes.push(`xl-col-${cols.xl}`);
  if (className) classes.push(className);

  return <div className={classes.join(' ')}>{children}</div>;
}
