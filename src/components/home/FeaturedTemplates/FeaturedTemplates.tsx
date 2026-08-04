import { featuredTemplates } from '@/data/templates';
import { Carousel, CarouselSlide } from '@/components/ui/Carousel';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';
import { HoverCursor } from '@/components/ui/HoverCursor';
import './FeaturedTemplates.css';

export function FeaturedTemplates() {
  return (
    <section className="section-feature flat-spacing tf-btn-swiper-main">
      <div className="container">
        <div className="s-header">
          <h2 className="text-display-2 fw-semibold letter-space--3 effectFade fadeUp">
            Live products
          </h2>
          <Button href="/projects">BROWSE ALL</Button>
        </div>

        <div className="position-relative">
          <Carousel
            className="swiper-feature"
            ariaLabel="Live products"
            slidesPerView={{ base: 1, sm: 1, md: 2, lg: 2 }}
            spaceBetween={{ base: 15, md: 30, lg: 40 }}
            navigation={{
              prevEl: '.section-feature .nav-prev-swiper',
              nextEl: '.section-feature .nav-next-swiper',
            }}
          >
            {featuredTemplates.map((template) => (
              <CarouselSlide key={template.id}>
                <HoverCursor className="wg-feature-v01 hover-img">
                  <a
                    href={template.url}
                    className="feature-image img-style"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Media
                      src={template.image}
                      alt={`${template.name} — ${template.category}`}
                      width={628}
                      height={471}
                    />
                  </a>
                  <div className="feature-content">
                    <div className="info">
                      <p className="tag text-white-64 letter-space--1">{template.category}</p>
                      <h3 className="name letter-space--2">
                        <a
                          href={template.url}
                          className="link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {template.name}
                        </a>
                      </h3>
                    </div>
                    <p className="price letter-space--2 text-primary h5">{template.status}</p>
                  </div>
                  <div className="tf-mouse">
                    <a
                      href={template.url}
                      className="action tf-btn-2"
                      aria-label={`Visit ${template.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                    >
                      <Icon name="arrow-long-right" />
                    </a>
                  </div>
                </HoverCursor>
              </CarouselSlide>
            ))}
          </Carousel>

          <div className="group-btn-slider">
            <button
              type="button"
              className="btn-nav-swiper text-caption fw-medium link nav-prev-swiper"
              aria-label="Previous template"
            >
              <Icon name="arrow-long-left" />
              PREV
            </button>
            <button
              type="button"
              className="btn-nav-swiper text-caption fw-medium link nav-next-swiper"
              aria-label="Next template"
            >
              NEXT
              <Icon name="arrow-long-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
