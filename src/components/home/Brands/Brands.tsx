import { brands } from '@/data/brands';
import { Media } from '@/components/ui/Media';
import './Brands.css';

/** The `.brand-list` grid positions borders with `:nth-child` on `.img-brand`,
 *  so each logo must remain a *direct* child of the list — no `<li>` wrappers. */
export function Brands() {
  return (
    <section className="section-brand flat-spacing" aria-labelledby="brands-heading">
      <div className="container">
        <h2 className="mini-title text-caption text-white-64 text-center" id="brands-heading">
          BRANDS AND PARTNERS
        </h2>
        <div className="brand-list">
          {brands.map((brand) =>
            brand.url ? (
              <a
                key={brand.name}
                href={brand.url}
                className="img-brand"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Media
                  src={brand.logo}
                  alt={brand.name}
                  width={brand.width}
                  height={brand.height}
                />
              </a>
            ) : (
              <div className="img-brand" key={brand.name}>
                <Media
                  src={brand.logo}
                  alt={brand.name}
                  width={brand.width}
                  height={brand.height}
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
