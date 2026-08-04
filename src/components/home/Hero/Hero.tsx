import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { Button } from '@/components/ui/Button';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Hero.css';

/**
 * The hero. One change of substance from the template: the wordmark was a
 * `<div>`, which left the home page with no `<h1>` at all. It is a heading
 * here, styled identically.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [loadVideo, setLoadVideo] = useState(false);

  // The background loop is ~1.4 MB and purely decorative. Fetching it during
  // the initial load pushed out both FCP and LCP, so the poster carries the
  // first paint and the video is attached once the browser is idle.
  useEffect(() => {
    if (reduceMotion) return;

    const start = () => setLoadVideo(true);
    const idle = window.requestIdleCallback?.(start, { timeout: 2500 });
    const timer = idle === undefined ? window.setTimeout(start, 900) : undefined;

    return () => {
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (loadVideo) videoRef.current?.load();
  }, [loadVideo]);

  return (
    <div className="section-hero-v1">
      <div className="overlay" />
      <div className="bg-video">
        <video
          ref={videoRef}
          muted
          autoPlay
          loop
          playsInline
          poster="/videos/corridor-poster.jpg"
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        >
          {loadVideo && (
            <>
              <source src="/videos/corridor.webm" type="video/webm" />
              <source src="/videos/corridor.mp4" type="video/mp4" />
            </>
          )}
        </video>
        <div className="video-overlay" />
        <div className="video-overlay-2" />
        <div className="video-overlay-2" />
      </div>

      <div className="content-wrap">
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <div className="col-left">
                <ul className="tf-list vertical text-caption fw-medium">
                  {site.roles.map((role) => (
                    <li key={role}>
                      <span className="link effectFade fadeUp">{role}</span>
                    </li>
                  ))}
                </ul>
                <h1 className="davies-large">
                  <div className="effectFade fadeRotateX">
                    {site.wordmark}
                    <span className="text-primary">_</span>
                  </div>
                </h1>
              </div>
            </div>

            <div className="col-md-4">
              <div className="col-right">
                <div className="top text-caption fw-medium d-flex justify-content-between align-items-center effectFade">
                  <p className="title text-has-dot">
                    <span className="br-dot" />
                    {site.availability}
                  </p>
                  <span>© {site.year}</span>
                </div>
                <div className="bot">
                  <p className="desc text-white-64 effectFade fadeRight view-visible">
                    {site.intro}
                  </p>
                  <div className="effectFade fadeRight view-visible">
                    <Button href="#contactScroll">START A PROJECT</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
