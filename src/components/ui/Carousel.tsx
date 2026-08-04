import type { ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Controller, EffectFade, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperClass } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export interface CarouselBreakpoints {
  /** `data-mobile` — the base, below 575px. */
  base?: number;
  /** `data-mobile-sm` — 575px and up. */
  sm?: number;
  /** `data-tablet` — 768px and up. */
  md?: number;
  /** `data-preview` — 1200px and up. */
  lg?: number;
  /** `data-laptop` — 1600px and up. */
  xl?: number;
}

export interface CarouselSpacing {
  base?: number;
  md?: number;
  lg?: number;
  xl?: number;
}

interface CarouselProps {
  children: ReactNode;
  className?: string;
  slidesPerView?: CarouselBreakpoints;
  spaceBetween?: CarouselSpacing;
  loop?: boolean;
  centered?: boolean;
  speed?: number;
  autoplay?: false | { delay: number };
  direction?: 'horizontal' | 'vertical';
  effect?: 'slide' | 'fade';
  initialSlide?: number;
  navigation?: { prevEl: string; nextEl: string };
  pagination?: string;
  onSwiper?: (swiper: SwiperClass) => void;
  onSlideChange?: (swiper: SwiperClass) => void;
  /** Receives the *real* index of the clicked slide (loop clones resolved). */
  onClickSlide?: (index: number) => void;
  slideToClickedSlide?: boolean;
  ariaLabel: string;
}

/**
 * Typed wrapper over `swiper/react`, mapping the template's `data-*` attribute
 * config (read at runtime by `carousel.js`) onto real props. Same breakpoint
 * thresholds — 575 / 768 / 1200 / 1600 — so behaviour is unchanged.
 *
 * Autoplay is suppressed under `prefers-reduced-motion`; the original ran it
 * unconditionally.
 */
export function Carousel({
  children,
  className,
  slidesPerView = { base: 1 },
  spaceBetween = { base: 0 },
  loop = false,
  centered = false,
  speed = 800,
  autoplay = false,
  direction = 'horizontal',
  effect = 'slide',
  initialSlide = 0,
  navigation,
  pagination,
  onSwiper,
  onSlideChange,
  onClickSlide,
  slideToClickedSlide = false,
  ariaLabel,
}: CarouselProps) {
  const reduceMotion = usePrefersReducedMotion();

  const spaceLg = spaceBetween.lg ?? spaceBetween.md ?? spaceBetween.base ?? 0;

  return (
    <Swiper
      className={['swiper', 'tf-swiper', className].filter(Boolean).join(' ')}
      modules={[Navigation, Pagination, Autoplay, EffectFade, Controller]}
      dir="ltr"
      direction={direction}
      speed={speed}
      loop={loop}
      centeredSlides={centered}
      initialSlide={initialSlide}
      effect={effect}
      slideToClickedSlide={slideToClickedSlide}
      slidesPerView={slidesPerView.base ?? 1}
      spaceBetween={spaceBetween.base ?? 0}
      autoplay={
        autoplay && !reduceMotion
          ? {
              delay: autoplay.delay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
          : false
      }
      navigation={navigation ? { prevEl: navigation.prevEl, nextEl: navigation.nextEl } : false}
      pagination={pagination ? { el: pagination, clickable: true } : false}
      observer
      observeParents
      onSwiper={onSwiper}
      onSlideChange={onSlideChange}
      onClick={onClickSlide ? (swiper) => onClickSlide(swiper.realIndex) : undefined}
      a11y={{ enabled: true, containerMessage: ariaLabel }}
      breakpoints={{
        575: {
          slidesPerView: slidesPerView.sm ?? slidesPerView.base ?? 1,
          spaceBetween: spaceBetween.base ?? 0,
        },
        768: {
          slidesPerView: slidesPerView.md ?? slidesPerView.base ?? 1,
          spaceBetween: spaceBetween.md ?? spaceBetween.base ?? 0,
        },
        1200: {
          slidesPerView: slidesPerView.lg ?? slidesPerView.md ?? 1,
          spaceBetween: spaceLg,
        },
        1600: {
          slidesPerView: slidesPerView.xl ?? slidesPerView.lg ?? slidesPerView.md ?? 1,
          spaceBetween: spaceBetween.xl ?? spaceLg,
        },
      }}
    >
      {children}
    </Swiper>
  );
}

export { SwiperSlide as CarouselSlide };
export type { SwiperClass };
