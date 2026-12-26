import { site } from '@/data/site';

interface SeoProps {
  title: string;
  description: string;
  /** Path only, e.g. "/projects/microxpay". */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** Single JSON-LD schema or an array of schemas serialized as @graph. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * React 19 hoists `<title>`, `<meta>` and `<link>` rendered anywhere in the
 * tree into `<head>`, keeping route-level SEO, Open Graph, Twitter Cards,
 * canonical URLs, and structured JSON-LD in sync without extra dependencies.
 */
export function Seo({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  noindex = false,
  jsonLd,
}: SeoProps) {
  const url = `${site.url}${path}`;
  const ogImage = image ? `${site.url}${image}` : `${site.url}/og-image.jpg`;
  const alt = imageAlt ?? `${site.name} — Websites, Apps & AI Systems`;

  const structuredData = Array.isArray(jsonLd)
    ? { '@context': 'https://schema.org', '@graph': jsonLd }
    : jsonLd;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {!noindex && <link rel="canonical" href={url} />}

      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={alt} />

      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
    </>
  );
}
