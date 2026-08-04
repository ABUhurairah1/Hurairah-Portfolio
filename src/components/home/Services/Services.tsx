import { services } from '@/data/services';
import { Media } from '@/components/ui/Media';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useServiceScroll } from './useServiceScroll';
import './Services.css';

/**
 * The pinned, step-through services section (`serviceScroll()` in
 * `gsapAnimation.js`). Above 1200px it pins and cross-fades between service
 * cards and their backgrounds as you scroll; below that it is a plain stack,
 * exactly as before.
 */
export function Services() {
  const sectionRef = useServiceScroll();

  return (
    <section
      className="section-service-2 overflow-hidden flat-spacing"
      id="serviceScroll"
      ref={sectionRef}
      aria-labelledby="services-heading"
    >
      <div className="bg-image-list" aria-hidden="true">
        {services.map((service) => (
          <div className="bg-image" key={service.id}>
            <Media src={service.background} alt="" width={1440} height={938} />
            <div className="img-item">
              <Media src="item/overlay.png" alt="" width={1440} height={938} />
            </div>
          </div>
        ))}
      </div>

      <div className="container">
        <div className="s-header s-header-scroll">
          <h2 className="text-display-2 fw-semibold effectFade fadeUp" id="services-heading">
            Services
          </h2>
        </div>
      </div>

      <div className="container">
        <div className="wrap-control position-relative">
          {services.map((service, index) => (
            <article className="wg-service-2" key={service.id}>
              <div className="main-image">
                <div className="image">
                  <Media
                    src={service.image}
                    alt={`${service.title} work sample`}
                    width={424}
                    height={530}
                  />
                </div>
                <div className="action tf-btn-2 cs-pointer" aria-hidden="true">
                  <Icon
                    name={index === services.length - 1 ? 'arrow-long-left' : 'arrow-long-right'}
                  />
                </div>
              </div>

              <div className="center">
                <h3 className="title">{service.title}</h3>
                <p className="desc">{service.description}</p>
                <div className="br-line d-flex" />
                <ul className="tf-list vertical">
                  {service.items.map((item) => (
                    <li className="letter-space--1" key={item}>
                      <span className="text-primary" aria-hidden="true">
                        //
                      </span>{' '}
                      {item}
                    </li>
                  ))}
                </ul>
                <Button href="#contactScroll">START A PROJECT</Button>
              </div>

              <div className="image-simu" />
              {service.miniImage && (
                <div className="image-2">
                  <Media src={service.miniImage} alt="" width={212} height={265} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
