'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { siteConfig } from '@/content/site';
import { ArrowRight, CloseIcon, MenuIcon } from './Icons';
import { Container } from './Container';

const navigationItems = [
  { href: '/#work', label: 'Work' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#about', label: 'About' },
] as const;

type HeaderBootstrapWindow = Window & {
  __portfolioHeaderScrollCleanup?: () => void;
};

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isProject = pathname.startsWith('/projects/');
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const directionAnchorYRef = useRef(0);
  const lastObservedScrollYRef = useRef(0);
  const scrollDirectionRef = useRef(0);
  const isInitialDepartureRef = useRef(true);
  const menuOpenRef = useRef(false);

  useLayoutEffect(() => {
    menuOpenRef.current = isMenuOpen;
  }, [isMenuOpen]);

  useLayoutEffect(() => {
    const bootstrapWindow = window as HeaderBootstrapWindow;
    bootstrapWindow.__portfolioHeaderScrollCleanup?.();

    let frameId = 0;

    const setHeaderOffset = (offset: number, immediate: boolean) => {
      const header = headerRef.current;
      if (!header) return;

      header.style.setProperty(
        '--header-translate-y',
        `${-Math.max(0, offset)}px`,
      );
      header.style.setProperty(
        '--header-transition-duration',
        immediate ? '0ms' : '320ms',
      );
    };

    const updateHeader = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const directionDelta = currentScrollY - directionAnchorYRef.current;

      if (currentScrollY <= 0) {
        isInitialDepartureRef.current = true;
        setHeaderOffset(0, true);
        setIsVisible(true);
        setIsScrolled(false);
        directionAnchorYRef.current = 0;
      } else if (
        isInitialDepartureRef.current &&
        currentScrollY < headerHeight
      ) {
        setHeaderOffset(currentScrollY, true);
        setIsVisible(true);
        setIsScrolled(false);
      } else if (isInitialDepartureRef.current) {
        isInitialDepartureRef.current = false;
        setHeaderOffset(headerHeight, true);
        setIsVisible(false);
        setIsScrolled(true);
        directionAnchorYRef.current = currentScrollY;
      } else if (!menuOpenRef.current && Math.abs(directionDelta) >= 8) {
        const shouldShow = directionDelta < 0;

        setHeaderOffset(shouldShow ? 0 : headerHeight, false);
        setIsVisible(shouldShow);
        setIsScrolled(true);
        directionAnchorYRef.current = currentScrollY;
      }

      frameId = 0;
    };

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const eventDelta = currentScrollY - lastObservedScrollYRef.current;

      if (eventDelta !== 0) {
        const nextDirection = Math.sign(eventDelta);

        if (nextDirection !== scrollDirectionRef.current) {
          directionAnchorYRef.current = lastObservedScrollYRef.current;
          scrollDirectionRef.current = nextDirection;
        }
        lastObservedScrollYRef.current = currentScrollY;
      }

      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateHeader);
      }
    };

    const initialScrollY = Math.max(0, window.scrollY);
    const headerHeight = headerRef.current?.offsetHeight ?? 0;

    directionAnchorYRef.current = initialScrollY;
    lastObservedScrollYRef.current = initialScrollY;
    scrollDirectionRef.current = 0;
    isInitialDepartureRef.current = initialScrollY <= headerHeight;

    if (!isInitialDepartureRef.current) {
      setHeaderOffset(headerHeight, true);
      setIsVisible(false);
      setIsScrolled(true);
    }

    updateHeader();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const drawer = drawerRef.current;
    const focusableElements = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );

    document.body.style.overflow = 'hidden';
    focusableElements?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const closeMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    desktopQuery.addEventListener('change', closeMenuOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeMenuOnDesktop);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const closeMenuAndRestoreFocus = () => {
    closeMenu();
    menuButtonRef.current?.focus();
  };
  const openMenu = () => {
    const currentScrollY = Math.max(0, window.scrollY);

    isInitialDepartureRef.current = currentScrollY <= 0;
    directionAnchorYRef.current = currentScrollY;
    lastObservedScrollYRef.current = currentScrollY;
    scrollDirectionRef.current = 0;
    headerRef.current?.style.setProperty('--header-translate-y', '0px');
    headerRef.current?.style.setProperty(
      '--header-transition-duration',
      '320ms',
    );
    setIsVisible(true);
    setIsScrolled(currentScrollY > 0);
    setIsMenuOpen(true);
  };

  return (
    <header
      ref={headerRef}
      suppressHydrationWarning
      className={[
        'site-header',
        !isVisible && 'site-header--hidden',
        isScrolled &&
          'site-header--scrolled backdrop-blur-xl backdrop-saturate-125',
        isHome && 'site-header--home',
        isProject && 'site-header--project',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Container className="header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label={`${siteConfig.name}, home`}
        >
          <span className="wordmark-symbol" aria-hidden="true">
            O.
          </span>
          <span className="wordmark-text">
            <strong>{siteConfig.name}</strong>
            <span>{siteConfig.role}</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="header-cta" href="/#contact">
          Let&apos;s talk <ArrowRight width="17" height="17" />
        </Link>
        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          onClick={openMenu}
        >
          <MenuIcon />
          <span>Menu</span>
        </button>
      </Container>
      <div
        className="mobile-menu-layer"
        data-open={isMenuOpen}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <button
          type="button"
          className="mobile-menu-backdrop backdrop-blur-sm"
          aria-label="Close menu"
          onClick={closeMenuAndRestoreFocus}
        />
        <div
          ref={drawerRef}
          id="mobile-menu"
          className="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="mobile-menu-top">
            <span>Navigation</span>
            <button
              type="button"
              className="mobile-menu-close"
              aria-label="Close menu"
              onClick={closeMenuAndRestoreFocus}
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-nav">
            {navigationItems.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={closeMenu}>
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            className="mobile-menu-cta"
            href="/#contact"
            onClick={closeMenu}
          >
            Let&apos;s talk <ArrowRight width="22" height="22" />
          </Link>
        </div>
      </div>
    </header>
  );
}
