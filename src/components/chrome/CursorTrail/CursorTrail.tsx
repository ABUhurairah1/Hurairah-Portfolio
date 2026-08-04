import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './CursorTrail.css';

const MAX_POINTS = 10;

interface Point {
  x: number;
  y: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

/**
 * Port of `main.js` -> `cursorTrail()`: a line following the pointer plus a
 * ripple on click.
 *
 * Fixes three problems in the original: it called `getContext` unconditionally
 * and threw if `#trail` was absent; its rAF loop was never cancelled, so it
 * kept painting forever; and it ran on touch devices where there is no cursor
 * to trail. It is also skipped under `prefers-reduced-motion`.
 */
export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1200px)');
  const hasFinePointer = useMediaQuery('(pointer: fine)');

  const enabled = !reduceMotion && isDesktop && hasFinePointer;

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let points: Point[] = [];
    let ripples: Ripple[] = [];

    const onMouseMove = (event: MouseEvent) => {
      points.push({ x: event.clientX, y: event.clientY });
      if (points.length > MAX_POINTS) points.shift();
    };

    const onClick = (event: MouseEvent) => {
      ripples.push({ x: event.clientX, y: event.clientY, radius: 0, alpha: 1 });
    };

    let frame = requestAnimationFrame(function draw() {
      ctx.clearRect(0, 0, width, height);

      if (points.length > 1) {
        const first = points[0];
        const last = points[points.length - 1];
        ctx.beginPath();
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
        const gradient = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
        gradient.addColorStop(0, 'black');
        gradient.addColorStop(1, 'white');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      for (const ripple of ripples) {
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${ripple.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ripple.radius += 1;
        ripple.alpha -= 0.02;
      }
      ripples = ripples.filter((r) => r.alpha > 0);

      frame = requestAnimationFrame(draw);
    });

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      points = [];
      ripples = [];
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      className="cursor-trail d-none d-xl-block"
      id="trail"
      ref={canvasRef}
      aria-hidden="true"
    />
  );
}
