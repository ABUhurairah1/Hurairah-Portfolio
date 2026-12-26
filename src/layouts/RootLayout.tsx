import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import { useOutlet } from 'react-router-dom';
import { Header } from '@/components/chrome/Header';
import { MobileMenu } from '@/components/chrome/MobileMenu';
import { Footer } from '@/components/chrome/Footer';
import { CommandPalette } from '@/components/chrome/CommandPalette';
import { ScrollProgress } from '@/components/chrome/ScrollProgress';
import { PageTransition } from '@/components/chrome/PageTransition';
import { CustomCursor } from '@/components/chrome/CustomCursor';
import { GoTop } from '@/components/chrome/GoTop';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

export interface LayoutOutletContext {
  openCommand: () => void;
}

export function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const menuId = useId();

  useSmoothScroll();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openCommand = useCallback(() => setCmdOpen(true), []);
  const closeCommand = useCallback(() => setCmdOpen(false), []);

  const outletContext = useMemo<LayoutOutletContext>(() => ({ openCommand }), [openCommand]);
  const outlet = useOutlet(outletContext);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <GoTop />

      <div id="wrapper">
        <Header onOpenMenu={() => setMenuOpen(true)} menuOpen={menuOpen} menuId={menuId} />

        <main id="main-content">
          <PageTransition outlet={outlet} />
        </main>

        <Footer />
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} id={menuId} />
      <CommandPalette open={cmdOpen} onClose={closeCommand} />
    </>
  );
}
