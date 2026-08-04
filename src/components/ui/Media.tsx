import { imgSources } from '@/utils/assets';

interface MediaProps {
  /** Path relative to `src/assets/images`, e.g. "section/work-1.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** Below-the-fold images should stay lazy; hero images must not be. */
  priority?: boolean;
  sizes?: string;
}

/**
 * Image with AVIF/WebP sources and explicit intrinsic dimensions.
 *
 * The template omitted `width`/`height` on most images (so nothing reserved
 * space and every load shifted the layout) and left `alt` empty everywhere.
 * Both are required here — `alt=""` is still allowed, but it has to be a
 * deliberate choice rather than an omission.
 */
export function Media({ src, alt, width, height, className, priority = false, sizes }: MediaProps) {
  const sources = imgSources(src);

  const image = (
    <img
      src={sources.src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchPriority: 'high' as const } : {})}
    />
  );

  // SVGs have no generated variants; render them bare.
  if (!sources.avif && !sources.webp) return image;

  return (
    <picture>
      {sources.avif && <source srcSet={sources.avif} type="image/avif" />}
      {sources.webp && <source srcSet={sources.webp} type="image/webp" />}
      {image}
    </picture>
  );
}
