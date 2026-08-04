import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAnchorNav } from '@/hooks/useAnchorNav';

type Variant = 'default' | 'style-2' | 'style-troke' | 'style-fill' | 'style-fill-white';

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps | 'href'> & {
    /** Route path, `#anchor`, `mailto:`, or an absolute URL. */
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function classes(variant: Variant, className?: string) {
  return ['tf-btn', variant === 'default' ? '' : variant, className].filter(Boolean).join(' ');
}

/** Replaces the ~40 hand-duplicated `.tf-btn` anchor/button blocks.
 *  Renders a `<button>`, a router `<Link>`, or a plain `<a>` depending on
 *  `href`, so anchors and external links stay real links. */
export const Button = forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  function Button({ variant = 'default', className, children, ...rest }, ref) {
    const navigateToAnchor = useAnchorNav();

    if (!('href' in rest) || rest.href === undefined) {
      const buttonProps = rest as ComponentPropsWithoutRef<'button'>;
      return (
        <button ref={ref} type="button" {...buttonProps} className={classes(variant, className)}>
          {children}
        </button>
      );
    }

    const { href, ...anchorProps } = rest as ButtonAsLink;

    if (href.startsWith('#')) {
      return (
        <a
          ref={ref}
          {...anchorProps}
          href={href}
          className={classes(variant, className)}
          onClick={(event) => {
            event.preventDefault();
            navigateToAnchor(href);
          }}
        >
          {children}
        </a>
      );
    }

    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          ref={ref}
          {...anchorProps}
          href={href}
          className={classes(variant, className)}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link ref={ref} {...anchorProps} to={href} className={classes(variant, className)}>
        {children}
      </Link>
    );
  }
);
