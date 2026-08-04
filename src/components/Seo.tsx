import { site } from '@/data/site';

interface SeoProps {
  title: string;
  description: string;
  /** Path only, e.g. "/projects/future". */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  /** Serialised JSON-LD, injected as a script tag. */
  jsonLd?: Record<string, unknown>;
}

/**
 * React 19 hoists `<title>`, `<meta>` and `<link>` rendered anywhere in the
 * tree into `<head>`, so no `react-helmet` dependency is needed.
 */
export function Seo({ title, description, path, image, type = 'website', jsonLd }: SeoProps) {
  const url = `${site.url}${path}`;
  const ogImage = image ? `${site.url}${image}` : `${site.url}/favicon.svg`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={site.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLd && (
        // The payload is our own data serialised by JSON.stringify, never
        // user input, so there is nothing here to inject.
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </>
  );
}
