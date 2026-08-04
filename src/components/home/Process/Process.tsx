import { processSteps } from '@/data/process';
import { Carousel, CarouselSlide } from '@/components/ui/Carousel';
import { Media } from '@/components/ui/Media';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import './Process.css';

/** Splits a title at a word boundary so the layout keeps the template's
 *  two-line break without hard-coding `<br>` into the content. */
function splitTitle(title: string, breakAfter?: number) {
  if (!breakAfter) return [title];
  const words = title.split(' ');
  return [words.slice(0, breakAfter).join(' '), words.slice(breakAfter).join(' ')];
}

function ProcessCard({ step }: { step: (typeof processSteps)[number] }) {
  const [first, second] = splitTitle(step.title, step.titleBreakAfter);

  return (
    <div className="wg-process">
      <div className="bg-img">
        <Media src="item/bg-1.jpg" alt="" width={509} height={509} />
      </div>
      <div className="content position-relative z-5">
        <div className="img-icon">
          <Media src={step.icon} alt="" width={120} height={120} />
        </div>
        <div>
          <h3 className="title letter-space--2">
            {first}
            {second && (
              <>
                <br className="d-none d-sm-block" /> {second}
              </>
            )}
          </h3>
          <div className="br-line" />
          <div className="bot">
            <div className="img-item">
              <Media src={step.numeral} alt="" width={99} height={68} />
            </div>
            <p className="desc text-body-3 letter-space--1 text-white-64">{step.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Above 1200px the three cards fan out as a static overlapping stack (pure
 * CSS); below it they become a carousel. The template achieved this by
 * constructing and destroying a Swiper on every window resize; here the
 * breakpoint is a media query and only one tree is ever mounted.
 */
export function Process() {
  const isDesktop = useMediaQuery('(min-width: 1200px)');

  return (
    <section className="section-process flat-spacing" aria-labelledby="process-heading">
      <div className="container">
        <div className="s-header">
          <h2
            className="title text-display-2 letter-space--3 fw-semibold effectFade fadeUp"
            id="process-heading"
          >
            The Process
          </h2>
        </div>

        <div className="process-list">
          {isDesktop ? (
            <div className="swiper-process">
              <div className="swiper-wrapper">
                {processSteps.map((step) => (
                  <div className="swiper-slide effectFade fadeUp no-div" key={step.id}>
                    <ProcessCard step={step} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <Carousel
              className="swiper-process"
              ariaLabel="Process steps"
              slidesPerView={{ base: 1, sm: 2 }}
              spaceBetween={{ base: 16 }}
              speed={1000}
              autoplay={{ delay: 2000 }}
              pagination=".section-process .tf-pag-nav"
            >
              {processSteps.map((step) => (
                <CarouselSlide key={step.id}>
                  <ProcessCard step={step} />
                </CarouselSlide>
              ))}
            </Carousel>
          )}
          <div className="sw-dot-default tf-pag-nav justify-content-center d-xl-none" />
        </div>
      </div>
    </section>
  );
}
