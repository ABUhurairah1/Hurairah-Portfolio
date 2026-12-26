import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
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
const PERSPECTIVE = 1850;
const TARGET_Z = 240;
const TARGET_Y = -6;
const LEAVE_GRACE_MS = 140;

/** Wrap any degree angle cleanly into (-180, 180]. */
function wrapDeg(deg: number): number {
  let d = (((deg + 180) % 360) + 360) % 360 - 180;
  if (d <= -180) d += 360;
  return d;
}

/** 3D rotation helper matching EXACT CSS transform order: rotateX(tx) rotateZ(tz) rotateY(w). */
function ringPointAndNormal(tx: number, tz: number, w: number, radius: number) {
  const rx = (tx * Math.PI) / 180;
  const rz = (tz * Math.PI) / 180;
  const ry = (w * Math.PI) / 180;

  const cx = Math.cos(rx),
    sx = Math.sin(rx);
  const cz = Math.cos(rz),
    sz = Math.sin(rz);
  const cy = Math.cos(ry),
    sy = Math.sin(ry);

  const nx = sy * cz;
  const ny = sy * sz * cx - cy * sx;
  const nz = sy * sz * sx + cy * cx;

  return {
    px: nx * radius,
    py: ny * radius,
    pz: nz * radius,
    frontNormalZ: nz,
  };
}

/** Read resolved translateZ radius in pixels directly from the card's computed transform. */
function readLiveRadius(cardEl: HTMLElement | null, fallback = 390): number {
  if (!cardEl || typeof DOMMatrix === 'undefined') return fallback;
  const raw = getComputedStyle(cardEl).transform;
  if (!raw || raw === 'none') return fallback;
  try {
    const m = new DOMMatrix(raw);
    const r = Math.hypot(m.m41, m.m43);
    return Number.isFinite(r) && r > 50 ? r : fallback;
  } catch {
    return fallback;
  }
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
        width={960}
        height={640}
        priority
      />
      <div className="orb-card-overlay">
        {/* Resting compact label (balanced for scaled-down ring size) */}
        <div className="orb-card-rest-meta">
          <span className="orb-card-rest-title">{project.title}</span>
          <span className="orb-card-rest-year">{project.year}</span>
        </div>

        {/* Full native-resolution showcase layout revealed when maximized */}
        <div className="orb-card-max-top">
          <span className="orb-card-cat">{project.category}</span>
          <span className="orb-card-year">{project.year}</span>
        </div>

        <div className="orb-card-max-bottom">
          <span className="orb-card-title">{project.title}</span>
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
  );
}

/**
 * 3D tilted circular orbital ring of real projects from `src/data/projects.ts`.
 * - Cards are authored at native 480x320px and scaled DOWN in the ring, then
 *   animated to true 1:1 native resolution on hover (zero GPU upscaling blur).
 * - Explicit `rotateX() rotateZ()` CSS transform matches our 4x4 matrix inverse
 *   exactly so maximized cards sit at 0.00deg tilt with zero mirroring.
 * - Strict `preserve-3d` chain keeps front & back faces razor sharp on all arcs.
 */
export function HeroOrbitRing({ onActiveChange }: HeroOrbitRingProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const orbitStateRef = useRef({
    angle: 0,
    speed: BASE_SPEED,
    velocity: 0,
    dragging: false,
    stepping: false,
  });
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    moved: false,
  });
  const suppressClickRef = useRef(false);
  const tiltStateRef = useRef({ tx: BASE_TILT_X, tz: BASE_TILT_Z });
  const activeIdxRef = useRef<number | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const stepTweenRef = useRef<gsap.core.Tween | null>(null);
  const speedTweenRef = useRef<gsap.core.Tween | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  const cards = Array.from({ length: RING_SLOTS }, (_, i) => {
    const project = sortedProjects[i % sortedProjects.length];
    return { project, key: `${project.slug}-${i}`, angle: STEP_DEG * i };
  });

  // Update each card's fluid focus & depth-based shading directly on DOM
  const syncCardFocus = useCallback((ringAngle: number) => {
    const { tx, tz } = tiltStateRef.current;
    for (let i = 0; i < RING_SLOTS; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const worldDeg = STEP_DEG * i + ringAngle;
      const worldRad = (worldDeg * Math.PI) / 180;
      const raw = Math.max(0, -Math.cos(worldRad));
      const focus = Math.pow(raw, 2.4);
      const { frontNormalZ } = ringPointAndNormal(tx, tz, worldDeg, 1);
      const bright = 0.72 + focus * 0.28 + Math.abs(frontNormalZ) * 0.14;
      el.style.setProperty('--focus', focus.toFixed(3));
      el.style.setProperty('--card-bright', Math.min(1.06, bright).toFixed(3));
      el.dataset.focused = focus > 0.72 ? 'true' : 'false';
    }
  }, []);

  // Continuous 60fps GSAP ticker for seamless orbit + drag inertia + fluid spotlight
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const state = orbitStateRef.current;
    state.speed = reduceMotion ? 0 : BASE_SPEED;
    syncCardFocus(state.angle);

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 1000;
      if (!state.dragging && !state.stepping) {
        if (Math.abs(state.velocity) > 0.4) {
          state.angle += state.velocity * dt;
          state.velocity *= Math.pow(0.08, dt);
        } else {
          state.velocity = 0;
          if (state.speed !== 0) {
            state.angle += state.speed * dt;
          }
        }
      }
      ring.style.transform = `rotateY(${state.angle.toFixed(3)}deg)`;
      syncCardFocus(state.angle);
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
      stepTweenRef.current?.kill();
      speedTweenRef.current?.kill();
    };
  }, [reduceMotion, syncCardFocus]);

  // Smooth diagonal pointer parallax using EXPLICIT rotateX -> rotateZ transform order
  // (GSAP's shorthand uses rotateZ -> rotateX which caused a -4.91deg slant).
  useGSAP(
    () => {
      const tiltEl = tiltRef.current;
      if (!tiltEl) return;

      const applyTilt = () => {
        tiltEl.style.transform = `rotateX(${tiltStateRef.current.tx.toFixed(3)}deg) rotateZ(${tiltStateRef.current.tz.toFixed(3)}deg)`;
      };
      applyTilt();
      if (reduceMotion) return;

      const onMove = (e: PointerEvent) => {
        if (activeIdxRef.current !== null || orbitStateRef.current.dragging) return;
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
          onUpdate: applyTilt,
        });
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      return () => {
        window.removeEventListener('pointermove', onMove);
      };
    },
    { scope: stageRef, dependencies: [reduceMotion] }
  );

  // Horizontal drag-to-spin on the Hero background (mouse + touch)
  useEffect(() => {
    const stage = stageRef.current;
    const hero = stage?.closest('.orb-hero');
    if (!hero) return;

    const onDown = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType === 'mouse' && pe.button !== 0) return;
      const target = pe.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('.orb-center button, .orb-center a, .orb-controls')) return;

      dragRef.current = {
        pointerId: pe.pointerId,
        startX: pe.clientX,
        lastX: pe.clientX,
        lastTime: performance.now(),
        moved: false,
      };
      suppressClickRef.current = false;
    };

    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const d = dragRef.current;
      if (d.pointerId !== pe.pointerId) return;

      const totalDx = pe.clientX - d.startX;
      if (!d.moved && Math.abs(totalDx) > 7) {
        d.moved = true;
        suppressClickRef.current = true;
        orbitStateRef.current.dragging = true;
        orbitStateRef.current.velocity = 0;
        stepTweenRef.current?.kill();
        orbitStateRef.current.stepping = false;
        setIsDragging(true);
        if (activeIdxRef.current !== null) {
          activeIdxRef.current = null;
          setActiveIdx(null);
          onActiveChange?.(false);
        }
      }

      if (!d.moved) return;

      const now = performance.now();
      const dt = Math.max(8, now - d.lastTime) / 1000;
      const dx = pe.clientX - d.lastX;
      const degDelta = dx * 0.28;
      orbitStateRef.current.angle += degDelta;
      orbitStateRef.current.velocity = Math.max(-180, Math.min(180, degDelta / dt));
      d.lastX = pe.clientX;
      d.lastTime = now;
    };

    const onUp = (e: Event) => {
      const pe = e as PointerEvent;
      if (dragRef.current.pointerId !== pe.pointerId) return;
      dragRef.current.pointerId = -1;
      if (orbitStateRef.current.dragging) {
        orbitStateRef.current.dragging = false;
        setIsDragging(false);
        if (!reduceMotion) {
          speedTweenRef.current?.kill();
          orbitStateRef.current.speed = BASE_SPEED;
        }
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
    };

    hero.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    return () => {
      hero.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [onActiveChange, reduceMotion]);

  const cancelLeave = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  // Compute exact 4x4 inverse transform so the hovered card glides dead-center
  // at 0.00deg tilt and TRUE ~1:1 native pixel resolution (zero upscaling blur).
  const handleCardEnter = (idx: number, cardAngle: number) => {
    if (orbitStateRef.current.dragging) return;
    cancelLeave();

    const el = cardRefs.current[idx];
    if (!el) return;

    gsap.killTweensOf(tiltStateRef.current);
    const { tx, tz } = tiltStateRef.current;
    const ringAngle = orbitStateRef.current.angle;
    const worldNorm = wrapDeg(cardAngle + ringAngle);
    const radius = readLiveRadius(el);

    const { px, py, pz, frontNormalZ } = ringPointAndNormal(tx, tz, worldNorm, radius);

    const targetY = window.innerHeight <= 720 ? -4 : TARGET_Y;
    const dx = -px;
    const dy = targetY - py;
    const dz = TARGET_Z - pz;

    // Native 1:1 rendered scale (compensating for perspective factor 1850 / (1850 - 240))
    const cardW = el.offsetWidth || 480;
    const cardH = el.offsetHeight || 320;
    const perspScale = PERSPECTIVE / (PERSPECTIVE - TARGET_Z);
    const nativeOneToOne = 1 / perspScale;
    const fitW = (window.innerWidth * 0.86) / (cardW * perspScale);
    const fitH = (window.innerHeight * 0.62) / (cardH * perspScale);
    const maxScale = Math.min(nativeOneToOne, fitW, fitH);

    let maxTransform: string;
    if (frontNormalZ >= 0) {
      const ry = -worldNorm;
      maxTransform = `rotateY(${ry.toFixed(2)}deg) rotateZ(${(-tz).toFixed(2)}deg) rotateX(${(-tx).toFixed(2)}deg) translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, ${dz.toFixed(1)}px) scale(${maxScale.toFixed(4)})`;
    } else {
      const delta = worldNorm > 0 ? 180 - worldNorm : -180 - worldNorm;
      maxTransform = `rotateY(${delta.toFixed(2)}deg) rotateZ(${tz.toFixed(2)}deg) rotateX(${tx.toFixed(2)}deg) translate3d(${(-dx).toFixed(1)}px, ${dy.toFixed(1)}px, ${(-dz).toFixed(1)}px) scale(${maxScale.toFixed(4)})`;
    }

    el.style.setProperty('--max-transform', maxTransform);

    activeIdxRef.current = idx;
    setActiveIdx(idx);
    onActiveChange?.(true);

    if (!reduceMotion) {
      speedTweenRef.current?.kill();
      orbitStateRef.current.velocity = 0;
      speedTweenRef.current = gsap.to(orbitStateRef.current, {
        speed: 0,
        duration: 0.35,
        ease: 'power2.out',
      });
    }
  };

  const handleCardLeave = (idx: number) => {
    cancelLeave();
    leaveTimerRef.current = window.setTimeout(() => {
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
    }, LEAVE_GRACE_MS);
  };

  const handleCardClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const stepOrbit = useCallback(
    (direction: 1 | -1) => {
      const state = orbitStateRef.current;
      stepTweenRef.current?.kill();
      state.velocity = 0;
      state.stepping = true;

      const targetAngle = state.angle + direction * STEP_DEG;

      if (reduceMotion) {
        state.angle = targetAngle;
        state.stepping = false;
        if (ringRef.current) {
          ringRef.current.style.transform = `rotateY(${targetAngle.toFixed(3)}deg)`;
        }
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
        className={`orb-stage ${activeIdx !== null ? 'has-active' : ''} ${isDragging ? 'is-dragging' : ''}`}
        ref={stageRef}
        aria-label="3D orbiting project showcase — drag or use arrows to rotate"
      >
        <div className="orb-tilt" ref={tiltRef}>
          {/* Architectural 3D track groove positioned cleanly inside the card radius */}
          <div className="orb-track" aria-hidden="true" />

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
                  draggable={false}
                  onClick={handleCardClick}
                  onMouseEnter={() => handleCardEnter(idx, angle)}
                  onMouseLeave={() => handleCardLeave(idx)}
                  onFocus={() => handleCardEnter(idx, angle)}
                  onBlur={() => handleCardLeave(idx)}
                  aria-label={`View ${project.title} case study`}
                >
                  {/* Stationary hit target matching exact scaled visual card bounds */}
                  <span className="orb-card-hit" aria-hidden="true" />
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

      <div
        className={`orb-controls ${activeIdx !== null ? 'is-hidden' : ''}`}
        role="group"
        aria-label="Rotate project showcase"
      >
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
