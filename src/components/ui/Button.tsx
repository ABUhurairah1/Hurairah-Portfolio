import {
  forwardRef,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { useAnchorNav } from '@/hooks/useAnchorNav';
import { gsap } from '@/hooks/useGsap';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import './Button.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'obsidian'
  | 'outline-crimson'
  | 'ghost'
  // Backward-compatible legacy aliases
  | 'default'
  | 'style-2'
  | 'style-troke'
  | 'style-fill'
  | 'style-fill-white';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Subtle GSAP magnetic pull toward the pointer on desktop. */
  magnetic?: boolean;
  /** Compact square/icon-only horizontal padding while keeping identical height. */
  iconOnly?: boolean;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps | 'href'> & {
    /** Route path, `#anchor`, `mailto:`, `tel:`, or an absolute URL. */
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function normalizeVariant(variant: ButtonVariant): string {
  switch (variant) {
    case 'primary':
    case 'style-fill':
      return 'ui-btn--primary';
    case 'obsidian':
    case 'style-fill-white':
      return 'ui-btn--obsidian';
    case 'outline-crimson':
    case 'style-troke':
      return 'ui-btn--outline-crimson';
    case 'ghost':
      return 'ui-btn--ghost';
    case 'secondary':
    case 'style-2':
    case 'default':
    default:
      return 'ui-btn--secondary';
  }
}

function buildClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  iconOnly?: boolean,
  className?: string
) {
  return [
    'ui-btn',
    normalizeVariant(variant),
    `ui-btn--${size}`,
    iconOnly ? 'ui-btn--icon-only' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

/**
 * Single reusable Button primitive across the entire website.
 * Guarantees uniform heights (`sm` 38px / `md` 46px / `lg` 54px), multiple
 * modern themes, cursor-tracking spotlight, sheen sweep, and optional GSAP
 * magnetic attraction while rendering semantic `<button>`, `<Link>`, or `<a>`.
 */
export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      variant = 'secondary',
      size = 'md',
      magnetic = false,
      iconOnly = false,
      loading = false,
      className,
      children,
      ...rest
    },
    forwardedRef
  ) {
    const navigateToAnchor = useAnchorNav();
    const reduceMotion = usePrefersReducedMotion();
    const localRef = useRef<HTMLElement | null>(null);

    const setRefs = (el: HTMLElement | null) => {
      localRef.current = el;
      if (typeof forwardedRef === 'function') {
        forwardedRef(el as (HTMLButtonElement & HTMLAnchorElement) | null);
      } else if (forwardedRef) {
        forwardedRef.current = el as (HTMLButtonElement & HTMLAnchorElement) | null;
      }
    };

    // Optional GSAP magnetic attraction
    useEffect(() => {
      if (!magnetic || reduceMotion || !localRef.current) return;
      const el = localRef.current;
      const moveX = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
      const moveY = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        moveX((e.clientX - (r.left + r.width / 2)) * 0.16);
        moveY((e.clientY - (r.top + r.height / 2)) * 0.22);
      };
      const onLeave = () => {
        moveX(0);
        moveY(0);
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      return () => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
        gsap.set(el, { x: 0, y: 0 });
      };
    }, [magnetic, reduceMotion]);

    const updateSpot = (e: ReactPointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--bx', `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty('--by', `${e.clientY - r.top}px`);
    };

    const cls = buildClasses(variant, size, iconOnly, className);

    const inner = (
      <span className="ui-btn__content">
        {loading && <span className="ui-btn__spinner" aria-hidden="true" />}
        {children}
      </span>
    );

    if (!('href' in rest) || rest.href === undefined) {
      const { onPointerMove, disabled, ...buttonProps } =
        rest as ComponentPropsWithoutRef<'button'>;
      return (
        <button
          ref={setRefs}
          type="button"
          {...buttonProps}
          disabled={disabled || loading}
          className={cls}
          onPointerMove={(e) => {
            updateSpot(e);
            onPointerMove?.(e);
          }}
        >
          {inner}
        </button>
      );
    }

    const { href, onPointerMove, onClick, ...anchorProps } = rest as ButtonAsLink;

    if (href.startsWith('#')) {
      return (
        <a
          ref={setRefs}
          {...anchorProps}
          href={href}
          className={cls}
          onPointerMove={(e) => {
            updateSpot(e);
            onPointerMove?.(e);
          }}
          onClick={(event) => {
            event.preventDefault();
            onClick?.(event);
            navigateToAnchor(href);
          }}
        >
          {inner}
        </a>
      );
    }

    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          ref={setRefs}
          {...anchorProps}
          href={href}
          className={cls}
          onPointerMove={(e) => {
            updateSpot(e);
            onPointerMove?.(e);
          }}
          onClick={onClick}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link
        ref={setRefs}
        {...anchorProps}
        to={href}
        className={cls}
        onPointerMove={(e) => {
          updateSpot(e);
          onPointerMove?.(e);
        }}
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }
);
