import { useEffect, useRef, useState } from 'react';
import { techStack } from '@/data/techStack';
import { TechIcon } from '@/components/ui/TechIcon';
import { gsap, useGSAP } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  ...techStack.map((g) => ({ id: g.index, label: g.label.split(' ')[0] })),
];

/**
 * GSAP-powered interactive editorial tech stack:
 * - ScrollTrigger choreographed hairline draw + spring-staggered pill cascade
 * - GSAP sliding indicator behind the active category filter tab
 * - GSAP magnetic cursor pull + elastic spring-back on every tech pill
 * - Subtle GSAP wave across a category's pills when entering a row
 */
export function TechStack() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const hasFilteredRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState<string>('all');
  const reduceMotion = usePrefersReducedMotion();

  const visibleGroups =
    activeIndex === 'all' ? techStack : techStack.filter((g) => g.index === activeIndex);

  // Slide the GSAP active tab indicator smoothly (including wrapped mobile rows)
  useEffect(() => {
    const container = tabsRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    const syncIndicator = (instant: boolean) => {
      const activeBtn = container.querySelector<HTMLButtonElement>(
        `[data-filter-id="${activeIndex}"]`
      );
      if (!activeBtn) return;

      const props = {
        x: activeBtn.offsetLeft,
        y: activeBtn.offsetTop,
        width: activeBtn.offsetWidth,
        height: activeBtn.offsetHeight,
        opacity: 1,
      };

      if (instant) {
        gsap.set(indicator, props);
      } else {
        gsap.to(indicator, {
          ...props,
          duration: 0.42,
          ease: 'power3.out',
        });
      }
    };

    syncIndicator(reduceMotion);

    const onResize = () => syncIndicator(true);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, reduceMotion]);

  // GSAP ScrollTrigger entrance & filter-switch cascade
  useGSAP(
    () => {
      if (reduceMotion || !wrapRef.current) return;

      const rows = wrapRef.current.querySelectorAll<HTMLElement>('.ts-row');
      const rules = wrapRef.current.querySelectorAll<HTMLElement>('.ts-row-rule');
      const cats = wrapRef.current.querySelectorAll<HTMLElement>('.ts-cat');
      const items = wrapRef.current.querySelectorAll<HTMLElement>('.ts-item');

      if (!rows.length) return;

      const isFilterSwitch = hasFilteredRef.current;

      const tl = gsap.timeline(
        isFilterSwitch
          ? {}
          : {
              // Brief delay on initial route mount so the animation plays after
              // the 5-panel PageTransition curtain finishes revealing the page.
              delay: 0.25,
              scrollTrigger: {
                trigger: wrapRef.current,
                start: 'top 86%',
                once: true,
              },
            }
      );

      tl.fromTo(
        rules,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: isFilterSwitch ? 0.45 : 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        },
        0
      )
        .fromTo(
          cats,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.05
        )
        .fromTo(
          items,
          { opacity: 0, y: 18, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: isFilterSwitch ? 0.03 : 0.032,
            ease: 'back.out(1.4)',
            clearProps: 'transform',
          },
          0.08
        );
      // Bind magnetic pull, elastic release, and row ripple via DOM listeners
      const cleanups: (() => void)[] = [];

      items.forEach((el) => {
        const onMove = (e: globalThis.PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - rect.left;
          const relY = e.clientY - rect.top;
          el.style.setProperty('--mx', `${relX}px`);
          el.style.setProperty('--my', `${relY}px`);

          const dx = (relX / rect.width - 0.5) * 8;
          const dy = (relY / rect.height - 0.5) * 6;
          gsap.to(el, {
            x: dx,
            y: dy - 2,
            duration: 0.28,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        };

        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.65,
            ease: 'elastic.out(1, 0.42)',
            overwrite: 'auto',
          });
        };

        el.addEventListener('pointermove', onMove, { passive: true });
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });

      rows.forEach((row) => {
        const onEnter = () => {
          const pills = row.querySelectorAll<HTMLElement>('.ts-item');
          if (!pills.length) return;
          gsap.fromTo(
            pills,
            { y: 0 },
            {
              y: -3,
              duration: 0.18,
              stagger: 0.022,
              yoyo: true,
              repeat: 1,
              ease: 'power2.inOut',
              overwrite: 'auto',
            }
          );
        };
        row.addEventListener('mouseenter', onEnter);
        cleanups.push(() => row.removeEventListener('mouseenter', onEnter));
      });

      return () => cleanups.forEach((fn) => fn());
    },
    { scope: wrapRef, dependencies: [activeIndex, reduceMotion], revertOnUpdate: true }
  );

  const handleSelectFilter = (next: string) => {
    if (next === activeIndex) return;
    hasFilteredRef.current = true;
    setActiveIndex(next);
  };

  return (
    <div className="ts-wrap" ref={wrapRef} aria-labelledby="tech-stack-heading">
      <div className="ts-head">
        <div>
          <p className="ed-kicker" id="tech-stack-heading">
            Technical Stack
          </p>
          <p className="ts-sub">
            Tools and platforms I ship production systems with across frontend, backend, data, and
            AI.
          </p>
        </div>

        <div
          className="ts-filters"
          ref={tabsRef}
          role="tablist"
          aria-label="Filter tech stack by category"
        >
          <span className="ts-filter-indicator" ref={indicatorRef} aria-hidden="true" />
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              data-filter-id={tab.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === tab.id}
              className={`ts-filter-btn ${activeIndex === tab.id ? 'is-active' : ''}`}
              onClick={() => handleSelectFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ts-rows">
        {visibleGroups.map((group) => (
          <div className="ts-row" key={group.index}>
            <span className="ts-row-rule" aria-hidden="true" />
            <div className="ts-cat">
              <span className="ts-cat-num">{group.index} /</span>
              <h3 className="ts-cat-label">{group.label}</h3>
            </div>

            <ul className="ts-list" aria-label={group.label}>
              {group.items.map((item) => (
                <li className="ts-item" key={item.name}>
                  <TechIcon name={item.icon} size={16} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
