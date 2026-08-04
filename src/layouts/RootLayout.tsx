import { useCallback, useEffect, useId, useState } from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router-dom';
import { Header } from '@/components/chrome/Header';
import { MobileMenu } from '@/components/chrome/MobileMenu';
import { Footer } from '@/components/chrome/Footer';
import { ColorSettings } from '@/components/chrome/ColorSettings';
import { GoTop } from '@/components/chrome/GoTop';
import { CursorTrail } from '@/components/chrome/CursorTrail/CursorTrail';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { ScrollTrigger } from '@/hooks/useGsap';
import { scrollTo } from '@/utils/scroll';

export function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigation = useNavigation();
  const menuId = useId();

  useSmoothScroll();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll handling on navigation: honour a hash if present (including one
  // carried over from another route by useAnchorNav), otherwise go to top.
  useEffect(() => {
    if (location.hash) {
      // Wait a frame so the target section has mounted and laid out.
      const id = requestAnimationFrame(() => scrollTo(location.hash));
      return () => cancelAnimationFrame(id);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  // Section heights change with the route; without this, every ScrollTrigger
  // start/end computed on the previous page would be stale.
  useEffect(() => {
    if (navigation.state === 'idle') ScrollTrigger.refresh();
  }, [location.pathname, navigation.state]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <CursorTrail />
      <GoTop />

      <div id="wrapper">
        <ColorSettings />
        <Header onOpenMenu={() => setMenuOpen(true)} menuOpen={menuOpen} menuId={menuId} />

        <main id="main-content">
          <Outlet />
        </main>

        <Footer />
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} id={menuId} />
    </>
  );
}
