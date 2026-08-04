/** The icomoon glyph set. Typed so a missing icon is a compile error rather
 *  than a tofu box at runtime — which is how three of these went unnoticed in
 *  the original template. */
export type IconName =
  | 'globe'
  | 'davies-logo'
  | 'gear'
  | 'twitter'
  | 'facebook'
  | 'dribbble'
  | 'dou-comments'
  | 'user'
  | 'clock'
  | 'instagram'
  | 'search'
  | 'close'
  | 'arrow-top-right'
  | 'plus'
  | 'menu'
  | 'arrow-long-left'
  | 'arrow-long-right'
  | 'arrow-caret-right'
  | 'arrow-caret-left'
  | 'arrow-caret-down'
  | 'angle-right-solid'
  | 'close-popup'
  | 'app';

interface IconProps {
  name: IconName;
  className?: string;
  /** Provide when the icon is the only content of its control. */
  label?: string;
}

export function Icon({ name, className = '', label }: IconProps) {
  return (
    <i
      className={`icon icon-${name}${className ? ` ${className}` : ''}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  );
}
