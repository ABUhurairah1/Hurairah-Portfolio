import { stats, testimonials } from '@/data/testimonials';
import { Carousel, CarouselSlide } from '@/components/ui/Carousel';
import { Counter } from '@/components/ui/Counter';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';
import './Testimonials.css';

export function Testimonials() {
  // `slidesPerView: 2.59` with `centeredSlides` needs more slides than it
  // shows to loop cleanly; the testimonials are doubled rather than the
  // template's approach of pasting a fourth duplicate slide into the HTML.
  const slides = [...testimonials, ...testimonials];

  // No real quotes yet (see data/testimonials.ts) — the section still carries
  // the delivery stats, so the carousel and its heading simply drop out rather
  // than rendering an empty slider.
  const hasTestimonials = testimonials.length > 0;

  return (
    <section
      className="section-testimonial flat-spacing tf-btn-swiper-main"
      aria-labelledby={hasTestimonials ? 'testimonials-heading' : undefined}
      aria-label={hasTestimonials ? undefined : 'Delivery in numbers'}
    >
      {hasTestimonials && (
        <>
          <h2
            className="mini-title text-caption text-white-64 text-center"
            id="testimonials-heading"
          >
            WHAT CLIENTS SAY
          </h2>

          <Carousel
            className="swiper-testimonial"
            ariaLabel="Client testimonials"
            slidesPerView={{ base: 1.2, sm: 1.5, md: 2.2, lg: 2.59 }}
            spaceBetween={{ base: 15, md: 30, lg: 40 }}
            loop
            centered
            initialSlide={1}
            navigation={{
              prevEl: '.section-testimonial .nav-prev-swiper',
              nextEl: '.section-testimonial .nav-next-swiper',
            }}
            pagination=".section-testimonial .tf-sw-pagination"
          >
            {slides.map((item, index) => (
              <CarouselSlide key={`${item.id}-${index}`}>
                <figure className="testimonial-v01">
                  <div className="tes-author">
                    <div className="author_image">
                      <Media src={item.avatar} alt={item.name} width={437} height={328} />
                    </div>
                    <figcaption className="author_info">
                      <p className="info__name text-body-1 letter-space--1 h6">{item.name}</p>
                      <p className="info__duty">{item.role}</p>
                    </figcaption>
                  </div>
                  <div className="br-line" />
                  <blockquote className="tes-text text-body-1">“{item.quote}”</blockquote>
                </figure>
              </CarouselSlide>
            ))}
          </Carousel>

          <div className="group-btn-slider">
            <button
              type="button"
              className="nav-prev-swiper lh-1"
              aria-label="Previous testimonial"
            >
              <Icon name="arrow-caret-left" className="fs-8" />
            </button>
            <div className="sw-dot-default tf-sw-pagination" />
            <button type="button" className="nav-next-swiper lh-1" aria-label="Next testimonial">
              <Icon name="arrow-caret-right" className="fs-8" />
            </button>
          </div>
        </>
      )}

      <div className="indicator-wrap flat-spacing">
        <div className="container">
          <div className="row">
            {stats.map((stat, index) => (
              <div className="col-md-4" key={stat.label}>
                <div className={`wg-indicator${index === stats.length - 1 ? ' mb-0' : ' mb-md-0'}`}>
                  <p className="indicate-title text-body-1">
                    <span className="text-primary" aria-hidden="true">
                      //
                    </span>{' '}
                    {stat.label}
                  </p>
                  <p className="indicate-counter wg-counter text-display-1 fw-medium">
                    <Counter value={stat.value} className="odometer" />{' '}
                    <span className="text-primary">{stat.suffix}</span>
                  </p>
                  <p className="indicate-sub">
                    {stat.description.split('\n').map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-img-item" aria-hidden="true">
        <Media src="item/grid.png" alt="" width={1440} height={800} />
      </div>
    </section>
  );
}
