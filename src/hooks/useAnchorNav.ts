import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollTo } from '@/utils/scroll';

/**
 * Handles the template's `#sectionScroll` links under client-side routing.
 *
 * On `/` it scrolls straight to the section. On any other route it navigates
 * home first, carrying the hash, and `RootLayout` performs the scroll once the
 * home page has mounted — which the original (a plain in-page anchor on five
 * static files) never had to solve.
 */
export function useAnchorNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (href: string) => {
      if (!href.startsWith('#')) {
        navigate(href);
        return;
      }

      if (location.pathname === '/') {
        scrollTo(href);
        // Keep the hash in the URL without triggering a router navigation.
        window.history.replaceState(null, '', href);
        return;
      }

      navigate({ pathname: '/', hash: href });
    },
    [navigate, location.pathname]
  );
}
