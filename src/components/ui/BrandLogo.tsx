import './BrandLogo.css';

export type BrandLogoSize = 'sm' | 'md' | 'lg';

interface BrandLogoProps {
  size?: BrandLogoSize;
  className?: string;
}

/**
 * Unified borderless brand monogram in Bricolage Grotesque 800 ExtraBold.
 * Used across Header, MobileMenu, and PageTransition (and mirrored in index.html preloader & favicons).
 */
export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  return (
    <span className={`brand-logo brand-logo--${size} ${className}`.trim()} aria-hidden="true">
      <span className="brand-logo__letters">AH</span>
      <span className="brand-logo__dot" />
    </span>
  );
}
