import { useEffect, useRef } from 'react';
import { aboutIntro, experience } from '@/data/experience';
import { site } from '@/data/site';
import { Media } from '@/components/ui/Media';
import './AboutMe.css';

export function AboutMe() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Pause the loop while it is off-screen — the original played it for the
  // whole session regardless of visibility.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section-about-me flat-spacing"
      id="aboutScroll"
      aria-labelledby="about-heading"
    >
      <div className="s-img-bg">
        <Media src="section/bg-about.jpg" alt="" width={1440} height={906} />
      </div>

      <div className="container position-relative z-5">
        <div className="row">
          <div className="col-lg-5">
            <div className="col-left mb-lg-0">
              <div className="davies-video">
                <video
                  className="video"
                  ref={videoRef}
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="/videos/davies-video-poster.jpg"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <source src="/videos/davies-video.mp4" type="video/mp4" />
                </video>
                <div className="overlay v1" />
                <div className="overlay mark-1" />
                <div className="overlay mark-2" />
              </div>
              {/* The template's signature was a hand-lettered "Davies" SVG. */}
              <div className="signature">
                <p className="signature-mark" aria-hidden="true">
                  {site.name}
                </p>
              </div>
              {/* The template's badge read "AWARD WINNING DESIGNER SINCE 2020",
                  which is not a claim this site can make. Removed rather than
                  restyled; `item/badge-design.png` is still in the repo if a
                  real credential ever replaces it. */}
            </div>
          </div>

          <div className="offset-lg-1 col-lg-6 offset-xl-2 col-xl-5">
            <div className="col-right">
              <h2 className="mini-title text-caption text-white-64" id="about-heading">
                ABOUT ME
              </h2>
              <div className="text-color-change">
                <p className="desc letter-space--2 fw-normal h5">{aboutIntro}</p>
              </div>
              <div className="br-line" />
              <ul className="experience-list overflow-hidden">
                <li>Work Experience</li>
                {experience.map((item) => (
                  <li className="effectFade fadeRight" key={item.role}>
                    <p className="exp_name">{item.role}</p>
                    <p className="exp_year">{item.years}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
