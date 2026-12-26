import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { sortedProjects } from '@/data/projects';
import type { Project } from '@/types';
import { Media } from '@/components/ui/Media';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const RING_SLOTS = 10;
const STEP_DEG = 360 / RING_SLOTS;
const BASE_SPEED = -6.8; // degrees per second
const BASE_TILT_X = -52;
const BASE_TILT_Z = -13;

/** Wrap any degree angle cleanly into (-180, 180]. */
function wrapDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d <= -180) d += 360;
  return d;
}

interface HeroOrbitRingProps {
  onActiveChange?: (active: boolean) => void;
}

function CardFace({ project, side }: { project: Project; side: 'front' | 'back' }) {
  return (
    <div className={`orb-card-face orb-card-face--${side}`}>
      <Media
        src={project.cover}
        alt={side === 'front' ? `${project.title} preview` : ''}
        width={480}
        height={320}
      />
      <div className="orb-card-overlay">
        <div className="orb-card-top">
          <span className="orb-card-cat">{project.category}</span>
          <span className="orb-card-year">{project.year}</span>
        </div>

        <div className="orb-card-bottom">
          <span className="orb-card-title">{project.title}</span>
          <div className="orb-card-details">
            <div className="orb-card-details-inner">
              <p className="orb-card-excerpt">{project.excerpt}</p>
              <div className="orb-card-foot">
                <div className="orb-card-tags">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span className="orb-card-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="orb-card-cta">View Case Study →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3D tilted circular orbital ring of real projects from `src/data/projects.ts`.
 * - Double-sided cards (`backface-visibility: hidden` front + back faces) so
 *   no text is ever mirrored anywhere on the ring.
 * - 60fps GSAP ticker computes each card's proximity to the top-center focal
 *   position (`--focus`) so the centered project swells smoothly as it passes.
 * - Hovering any card smoothly pauses the ring and unfolds THAT EXACT CARD flat
 *   toward the viewer via exact inverse 3D rotation, lifting & maximizing it in
 *   front of everything with full readable details (zero duplicate card).
 */
export function HeroOrbitRing({ onActiveChange }: HeroOrbitRingProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const orbitStateRef = useRef({ angle: 0, speed: BASE_SPEED, stepping: false });
  const tiltStateRef = useRef({ tx: BASE_TILT_X, tz: BASE_TILT_Z });
  const activeIdxRef = useRef<number | null>(null);
  const stepTweenRef = useRef<gsap.core.Tween | null>(null);
  const speedTweenRef = useRef<gsap.core.Tween | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  // Fill 10 symmetric slots around 360deg directly from real project data
  const cards = Array.from({ length: RING_SLOTS }, (_, i) => {
    const project = sortedProjects[i % sortedProjects.length];
    return { project, key: `${project.slug}-${i}`, angle: STEP_DEG * i };
  });

  // Update each card's fluid center-spotlight factor (--focus: 0..1) directly on DOM
  const syncCardFocus = useCallback((ringAngle: number) => {
    for (let i = 0; i < RING_SLOTS; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const worldRad = ((STEP_DEG * i + ringAngle) * Math.PI) / 180;
      const raw = Math.max(0, -Math.cos(worldRad));
      const focus = Math.pow(raw, 2.4);
      el.style.setProperty('--focus', focus.toFixed(3));
      el.dataset.focused = focus > 0.72 ? 'true' : 'false';
    }
  }, []);

  // Continuous 60fps GSAP ticker for seamless orbit + fluid center spotlight
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const state = orbitStateRef.current;
    state.speed = reduceMotion ? 0 : BASE_SPEED;
    syncCardFocus(state.angle);

    const tick = (_time: number, deltaTime: number) => {
      if (!state.stepping && state.speed !== 0) {
        const dt = Math.min(deltaTime, 50) / 1000;
        state.angle += state.speed * dt;
      }
      gsap.set(ring, { rotateY: state.angle });
      syncCardFocus(state.angle);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      stepTweenRef.current?.kill();
      speedTweenRef.current?.kill();
    };
  }, [reduceMotion, syncCardFocus]);

  // Smooth diagonal pointer parallax (frozen while a card is maximized)
  useGSAP(
    () => {
      const tiltEl = tiltRef.current;
      if (!tiltEl) return;

      gsap.set(tiltEl, { rotateX: BASE_TILT_X, rotateZ: BASE_TILT_Z });
      if (reduceMotion) return;

      const onMove = (e: PointerEvent) => {
        if (activeIdxRef.current !== null) return;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        const targetX = BASE_TILT_X + ny * -5;
        const targetZ = BASE_TILT_Z + nx * 4;

        gsap.to(tiltStateRef.current, {
          tx: targetX,
          tz: targetZ,
          duration: 0.9,
          ease: 'power3.out',
          overwrite: 'auto',
          onUpdate: () => {
            gsap.set(tiltEl, {
              rotateX: tiltStateRef.current.tx,
              rotateZ: tiltStateRef.current.tz,
            });
          },
        });
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      return () => {
        window.removeEventListener('pointermove', onMove);
      };
    },
    { scope: stageRef, dependencies: [reduceMotion] }
  );

  // Compute exact inverse 3D transform so the hovered card itself unfolds flat
  // toward the viewer (<= 90deg shortest path, zero mirroring, zero second card).
  const handleCardEnter = (idx: number, cardAngle: number) => {
    const el = cardRefs.current[idx];
    if (!el) return;

    // Immediately freeze tilt parallax at its current exact angles
    gsap.killTweensOf(tiltStateRef.current);
    const { tx, tz } = tiltStateRef.current;
    const ringAngle = orbitStateRef.current.angle;
    const worldNorm = wrapDeg(cardAngle + ringAngle);
    const worldRad = (worldNorm * Math.PI) / 180;

    // Gentle inward nudge so edge cards maximize comfortably inside the viewport
    const shiftX = -Math.sin(worldRad) * 44;

    let maxTransform: string;
    if (Math.abs(worldNorm) <= 90) {
      // Front/lower hemisphere: .orb-card-face--front faces viewer
      const ry = -worldNorm;
      maxTransform = `rotateY(${ry.toFixed(2)}deg) rotateZ(${(-tz).toFixed(2)}deg) rotateX(${(-tx).toFixed(2)}deg) translate3d(${shiftX.toFixed(1)}px, -48px, 150px) scale(1.88)`;
    } else {
      // Back/upper hemisphere: .orb-card-face--back (rotateY 180deg) faces viewer
      const delta = worldNorm > 0 ? 180 - worldNorm : -180 - worldNorm;
      // In the R_y(180deg) frame, local -X is screen +X and local -Z is screen +Z
      maxTransform = `rotateY(${delta.toFixed(2)}deg) rotateZ(${tz.toFixed(2)}deg) rotateX(${tx.toFixed(2)}deg) translate3d(${(-shiftX).toFixed(1)}px, 28px, -170px) scale(2.02)`;
    }

    el.style.setProperty('--max-transform', maxTransform);

    activeIdxRef.current = idx;
    setActiveIdx(idx);
    onActiveChange?.(true);

    if (!reduceMotion) {
      speedTweenRef.current?.kill();
      speedTweenRef.current = gsap.to(orbitStateRef.current, {
        speed: 0,
        duration: 0.35,
        ease: 'power2.out',
      });
    }
  };

  const handleCardLeave = (idx: number) => {
    if (activeIdxRef.current !== idx) return;

    activeIdxRef.current = null;
    setActiveIdx(null);
    onActiveChange?.(false);

    if (!reduceMotion) {
      speedTweenRef.current?.kill();
      speedTweenRef.current = gsap.to(orbitStateRef.current, {
        speed: BASE_SPEED,
        duration: 0.65,
        ease: 'power2.out',
      });
    }
  };

  // Step cleanly forward (-1) or backward (+1) by one card slot with zero jump
  const stepOrbit = useCallback(
    (direction: 1 | -1) => {
      const state = orbitStateRef.current;
      stepTweenRef.current?.kill();
      state.stepping = true;

      const targetAngle = state.angle + direction * STEP_DEG;

      if (reduceMotion) {
        state.angle = targetAngle;
        state.stepping = false;
        if (ringRef.current) gsap.set(ringRef.current, { rotateY: targetAngle });
        syncCardFocus(targetAngle);
        return;
      }

      stepTweenRef.current = gsap.to(state, {
        angle: targetAngle,
        duration: 0.78,
        ease: 'power3.out',
        onComplete: () => {
          state.stepping = false;
        },
      });
    },
    [reduceMotion, syncCardFocus]
  );

  return (
    <>
      <div
        className={`orb-stage ${activeIdx !== null ? 'has-active' : ''}`}
        ref={stageRef}
        aria-label="3D orbiting project showcase"
      >
        <div className="orb-tilt" ref={tiltRef}>
          <div className="orb-ring" ref={ringRef}>
            {cards.map(({ project, key, angle }, idx) => {
              const isMax = activeIdx === idx;
              const isDimmed = activeIdx !== null && !isMax;

              return (
                <Link
                  key={key}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  to={`/projects/${project.slug}`}
                  className={`orb-card ${isMax ? 'is-maximized' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(var(--orbit-radius))`,
                  }}
                  onMouseEnter={() => handleCardEnter(idx, angle)}
                  onMouseLeave={() => handleCardLeave(idx)}
                  onFocus={() => handleCardEnter(idx, angle)}
                  onBlur={() => handleCardLeave(idx)}
                  aria-label={`View ${project.title} case study`}
                >
                  <div className="orb-card-media">
                    <CardFace project={project} side="front" />
                    <CardFace project={project} side="back" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="orb-controls" role="group" aria-label="Rotate project showcase">
        <button
          type="button"
          className="orb-ctrl-btn"
          onClick={() => stepOrbit(1)}
          aria-label="Rotate projects backward"
          title="Previous project"
        >
          <ArrowLeft size={15} strokeWidth={1.9} aria-hidden="true" />
        </button>
        <span className="orb-ctrl-sep" aria-hidden="true" />
        <button
          type="button"
          className="orb-ctrl-btn"
          onClick={() => stepOrbit(-1)}
          aria-label="Rotate projects forward"
          title="Next project"
        >
          <ArrowRight size={15} strokeWidth={1.9} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
