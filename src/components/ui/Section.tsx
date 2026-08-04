import type { ElementType, ReactNode } from 'react';

interface SectionProps {
  /** Template section class, e.g. "section-pricing". */
  name: string;
  /** Anchor target for the nav links (`workScroll`, `serviceScroll`, ...). */
  id?: string;
  className?: string;
  /** Applies the template's vertical rhythm class. */
  spacing?: boolean;
  as?: ElementType;
  children: ReactNode;
  'aria-labelledby'?: string;
}

/** Wrapper for `<section class="section-* flat-spacing">`, so the spacing and
 *  anchor conventions live in one place instead of 13 hand-written sections. */
export function Section({
  name,
  id,
  className,
  spacing = true,
  as: Tag = 'section',
  children,
  ...rest
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={[name, spacing ? 'flat-spacing' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
}
