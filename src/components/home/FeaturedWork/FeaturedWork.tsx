import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '@/data/projects';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import '../EditorialSections.css';

const FLAGSHIP_SLUGS = ['gioconda-ai', 'microxpay', 'wrapmyride', 'ai-powered-erp'];

export function FeaturedWork() {
  const flagship = FLAGSHIP_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const current = flagship[activeIdx] ?? flagship[0];
  const isDev = current.slug === 'gioconda-ai';

  useGSAP(
    () => {
      if (reduceMotion || !stageRef.current) return;
      gsap.fromTo(
        stageRef.current,
        { opacity: 0.35, y: 12, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out' }
      );
    },
    { dependencies: [activeIdx, reduceMotion] }
  );

  return (
    <section className="ed-section ed-section--tinted" id="workScroll" aria-labelledby="work-heading">
      <div className="container">
        <div className="wk-top">
          <div>
            <p className="ed-kicker">Selected Work</p>
            <h2 className="ed-display" id="work-heading">
              Products shipped &amp; running
            </h2>
            <p className="ed-sub">
              Hover or select any project to preview it. Every build solves a real business workflow
              — from AI phone calls to real-time payments.
            </p>
          </div>
          <Link to="/projects" className="wk-archive-link">
            View full archive ({projects.length}) →
          </Link>
        </div>

        <div className="wk-layout">
          <div className="wk-list" role="tablist" aria-label="Featured projects">
            {flagship.map((project, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`wk-row ${active ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="wk-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="wk-row-main">
                    <span className="wk-row-title">{project.title}</span>
                    <span className="wk-row-excerpt">{project.excerpt}</span>
                  </span>
                  <span className="wk-row-meta">
                    <span className="wk-row-year">{project.year}</span>
                    <span className="wk-row-cat">{project.category}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="wk-stage-wrap">
            <div className="wk-stage" ref={stageRef}>
              <div className="wk-stage-media">
                <Media
                  src={current.cover}
                  alt={`${current.title} preview`}
                  width={720}
                  height={495}
                />
                <div className="wk-stage-scrim" aria-hidden="true" />
                <span className={`wk-stage-status ${isDev ? 'is-dev' : ''}`}>
                  {isDev ? 'In Development' : 'Live Product'}
                </span>
              </div>

              <div className="wk-stage-foot">
                <h3 className="wk-stage-title">{current.title}</h3>
                <p className="wk-stage-desc">{current.excerpt}</p>
                <div className="wk-stage-actions">
                  <Button href={`/projects/${current.slug}`} variant="primary" magnetic>
                    Read Case Study
                  </Button>
                  {current.liveUrl && (
                    <Button href={current.liveUrl} variant="secondary">
                      Visit Live ↗
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
