import { awardImages, awardIntro, awards, totalAwards } from '@/data/awards';
import { Carousel, CarouselSlide } from '@/components/ui/Carousel';
import { Media } from '@/components/ui/Media';
import { useFlipImages } from './useFlipImages';
import './Awards.css';

export function Awards() {
  const stackRef = useFlipImages();

  // The vertical ticker loops, and Swiper needs more slides than it shows.
  const ticker = [...awards, ...awards];

  return (
    <section className="section-award flat-spacing" aria-labelledby="awards-heading">
      <div className="container">
        <div className="row">
          <div className="col-md-5 ms-auto">
            <div className="col-right">
              <h2 className="mini-title text-caption text-white-64" id="awards-heading">
                WHAT I SHIP
              </h2>
              <p className="fw-normal letter-space--2 text-color-change h5">{awardIntro}</p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-5">
            <div className="col-left">
              <p className="desc text-white-64 mini-title">
                {totalAwards} systems in production. <br />
                Built end to end. Still running.
              </p>

              <Carousel
                ariaLabel="Delivery tallies"
                direction="vertical"
                slidesPerView={{ base: 3 }}
                spaceBetween={{ base: 4 }}
                loop
                speed={1000}
                autoplay={{ delay: 1000 }}
              >
                {ticker.map((award, index) => (
                  <CarouselSlide key={`${award.platform}-${index}`}>
                    <p className="award-item h4 letter-space--2">
                      {award.platform}
                      <span className="text-body-1 letter-space--1">x{award.count}</span>
                    </p>
                  </CarouselSlide>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap-flip-image flat-spacing">
        <div className="container">
          <div className="flip-image-list gsap-anime-2" ref={stackRef} aria-hidden="true">
            {awardImages.map((image) => (
              <div className="flip-image" key={image}>
                <Media src={image} alt="" width={300} height={300} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
