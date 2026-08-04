import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProjects } from '@/data/projects';
import { Carousel, CarouselSlide, type SwiperClass } from '@/components/ui/Carousel';
import { Media } from '@/components/ui/Media';
import { Icon } from '@/components/ui/Icon';
import './SelectedWork.css';

/**
 * The selected-works ticker.
 *
 * The original was a Slick `asNavFor` pair: `.slick-nav` (the vertical title
 * ticker with its `rotateX(45deg) translateZ(-120px)` styling) synced to
 * `.slick-for` (the image fader), with every slide hand-duplicated in the HTML
 * as "Clone 1 / Clone 2" so the loop had enough nodes.
 *
 * Here the images are the single driver: they autoplay, and the title ticker
 * follows via `slideToLoop`. (Swiper's two-way `controller` module drifts when
 * both sides loop, which is what an `asNavFor` pair effectively is.) The clones
 * are generated from the project list, so adding a project extends the ticker
 * with no markup changes.
 */
export function SelectedWork() {
  const projects = getFeaturedProjects();
  const [titleSwiper, setTitleSwiper] = useState<SwiperClass | null>(null);
  const [imageSwiper, setImageSwiper] = useState<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Slick needed >= 2x the visible slides to loop; Swiper's loop mode wants
  // the same headroom, so short project lists get doubled.
  const slides = projects.length >= 6 ? projects : [...projects, ...projects];

  const active = projects[activeIndex % projects.length];
  const showAward = (activeIndex + 1) % 3 === 0;

  // Keep the title ticker on the same project as the visible image.
  useEffect(() => {
    if (!titleSwiper || titleSwiper.destroyed) return;
    if (titleSwiper.realIndex % projects.length === activeIndex) return;
    titleSwiper.slideToLoop(activeIndex);
  }, [titleSwiper, activeIndex, projects.length]);

  return (
    <div className="section-selected-work flat-spacing pb-0" id="workScroll">
      <div className="bg-img effectFade fadeUp">
        <Media src="item/mountain.png" alt="" width={1440} height={720} />
      </div>

      <div className="content-wrap-1 wrap-list-btn">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className="col-left mb-md-0">
                <h2 className="mini-title text-caption text-white-64 effectFade fadeUp">
                  SELECTED WORKS
                </h2>
                <div className="position-relative effectFade fadeUp no-div">
                  <Carousel
                    className="slick-nav"
                    ariaLabel="Project titles"
                    direction="vertical"
                    slidesPerView={{ base: 3 }}
                    centered
                    loop
                    speed={600}
                    slideToClickedSlide
                    onSwiper={setTitleSwiper}
                    onClickSlide={(index) => imageSwiper?.slideToLoop(index % projects.length)}
                  >
                    {slides.map((project, index) => (
                      <CarouselSlide key={`${project.slug}-${index}`}>
                        <p className="text-slide text-display-2 fw-semibold">{project.title}</p>
                      </CarouselSlide>
                    ))}
                  </Carousel>

                  <div className={`image-award${showAward ? ' active' : ''}`}>
                    <Media src="item/award.svg" alt="" width={80} height={80} />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-8">
              <div className="col-right">
                <Carousel
                  className="slick-for"
                  ariaLabel="Project images"
                  effect="fade"
                  slidesPerView={{ base: 1 }}
                  loop
                  speed={600}
                  autoplay={{ delay: 2000 }}
                  onSwiper={setImageSwiper}
                  onSlideChange={(swiper) => setActiveIndex(swiper.realIndex % projects.length)}
                  navigation={{
                    prevEl: '.section-selected-work .nav-prev-swiper',
                    nextEl: '.section-selected-work .nav-next-swiper',
                  }}
                >
                  {slides.map((project, index) => (
                    <CarouselSlide key={`${project.slug}-image-${index}`}>
                      <Link to={`/projects/${project.slug}`} className="image">
                        <Media
                          src={project.cover}
                          alt={`${project.title} — ${project.excerpt}`}
                          width={880}
                          height={620}
                          priority={index === 0}
                        />
                      </Link>
                    </CarouselSlide>
                  ))}
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="content-wrap-2">
        <div className="container position-relative z-5">
          <div className="row">
            <div className="col-md-4">
              <ul className="work-tag">
                {projects.map((project, index) => (
                  <li key={project.slug} className={index === activeIndex ? 'active' : ''}>
                    <div className="group-btn">
                      {project.tags.map((tag) => (
                        <Link
                          key={tag}
                          to={`/projects?tag=${encodeURIComponent(tag)}`}
                          className="tf-btn style-2"
                          tabIndex={index === activeIndex ? 0 : -1}
                        >
                          {tag.toUpperCase()}
                        </Link>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-6 col-md-4">
              <div className="group-btn-slider">
                <button
                  type="button"
                  className="btn-nav-swiper cs-pointer text-caption fw-medium link nav-prev-swiper"
                  aria-label="Previous project"
                >
                  <Icon name="arrow-long-left" />
                  PREV
                </button>
                <button
                  type="button"
                  className="btn-nav-swiper cs-pointer text-caption fw-medium link nav-next-swiper"
                  aria-label="Next project"
                >
                  NEXT
                  <Icon name="arrow-long-right" />
                </button>
              </div>
            </div>

            <div className="col-6 col-md-4">
              <div className="col-right">
                <p className="text-display-2 letter-space--3 fw-semibold">
                  {active.year.slice(0, 2)}
                  <span className="text-primary">{active.year.slice(2)}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
