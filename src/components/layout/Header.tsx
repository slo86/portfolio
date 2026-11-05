'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import { localizePath, type Locale } from '@/lib/locales';
import { ArrowRight, CloseIcon, MenuIcon } from './Icons';
import { Container } from './Container';
import { LanguageSwitcher } from './LanguageSwitcher';

type HeaderMessages = Dictionary['header'];

type RestoredHeaderState = {
  hidden: boolean;
  scrolled: boolean;
  offset: number;
};

const scrollLockKeys = new Set([
  'ArrowDown',
  'ArrowUp',
  'End',
  'Home',
  'PageDown',
  'PageUp',
  ' ',
]);

type HeaderBootstrapWindow = Window & {
  __portfolioHeaderScrollCleanup?: () => void;
  __portfolioLocaleSwitchHeaderState?: RestoredHeaderState;
  __portfolioLocaleSwitchRestoringScroll?: boolean;
};

export function Header({
  locale,
  messages,
  languageSwitcherLabel,
}: {
  locale: Locale;
  messages: HeaderMessages;
  languageSwitcherLabel: string;
}) {
  const pathname = usePathname();
  const homeHref = localizePath(locale);
  const projectHref = localizePath(locale, '/projects/');
  const isHome = pathname === homeHref;
  const isProject = pathname.startsWith(projectHref);
  const navigationItems = [
    { href: `${homeHref}#home`, label: messages.links.home },
    { href: `${homeHref}#work`, label: messages.links.work },
    { href: `${homeHref}#skills`, label: messages.links.about },
    { href: `${homeHref}#contact`, label: messages.links.contact },
  ] as const;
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
    let headerHeight = headerRef.current?.offsetHeight ?? 0;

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

      if (bootstrapWindow.__portfolioLocaleSwitchRestoringScroll) {
        directionAnchorYRef.current = currentScrollY;
        lastObservedScrollYRef.current = currentScrollY;
        scrollDirectionRef.current = 0;
        return;
      }

      delete bootstrapWindow.__portfolioLocaleSwitchHeaderState;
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

    const handleResize = () => {
      headerHeight = headerRef.current?.offsetHeight ?? 0;
      handleScroll();
    };

    const initialScrollY = Math.max(0, window.scrollY);
    const restoredState = bootstrapWindow.__portfolioLocaleSwitchHeaderState;

    directionAnchorYRef.current = initialScrollY;
    lastObservedScrollYRef.current = initialScrollY;
    scrollDirectionRef.current = 0;
    isInitialDepartureRef.current = restoredState
      ? initialScrollY <= headerHeight && !restoredState.scrolled
      : initialScrollY <= headerHeight;

    if (restoredState) {
      setHeaderOffset(restoredState.offset, true);
      /* eslint-disable react-hooks/set-state-in-effect -- Adopt the pre-hydration header state before the first paint. */
      setIsVisible(!restoredState.hidden);
      setIsScrolled(restoredState.scrolled);
      /* eslint-enable react-hooks/set-state-in-effect */
    } else if (!isInitialDepartureRef.current) {
      setHeaderOffset(headerHeight, true);
      setIsVisible(false);
      setIsScrolled(true);
    }

    if (!restoredState) updateHeader();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const lockedScrollX = window.scrollX;
    const lockedScrollY = window.scrollY;
    const root = document.documentElement;
    const body = document.body;
    const previousRootMinHeight = root.style.minHeight;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyRight = body.style.right;
    const previousBodyLeft = body.style.left;
    const previousBodyWidth = body.style.width;
    const previousScrollLock = document.body.dataset.scrollLocked;
    const lockedBodyWidth = body.getBoundingClientRect().width;
    const drawer = drawerRef.current;
    const focusableElements = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );

    root.style.minHeight = `${root.scrollHeight}px`;
    body.style.position = 'fixed';
    body.style.top = `${-lockedScrollY}px`;
    body.style.right = 'auto';
    body.style.left = `${-lockedScrollX}px`;
    body.style.width = `${lockedBodyWidth}px`;
    body.dataset.scrollLocked = 'true';
    focusableElements?.[0]?.focus();

    const preventScroll = (event: Event) => event.preventDefault();
    const restoreScrollPosition = () => {
      if (
        window.scrollX !== lockedScrollX ||
        window.scrollY !== lockedScrollY
      ) {
        window.scrollTo({
          left: lockedScrollX,
          top: lockedScrollY,
          behavior: 'instant',
        });
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusableElements?.length) {
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }

      const target = event.target;
      const isEditableTarget =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable);
      const isButtonActivation =
        event.key === ' ' && target instanceof HTMLButtonElement;

      if (
        scrollLockKeys.has(event.key) &&
        !isEditableTarget &&
        !isButtonActivation
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', restoreScrollPosition, { passive: true });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('wheel', preventScroll, { passive: false });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', restoreScrollPosition);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('wheel', preventScroll);

      root.style.minHeight = previousRootMinHeight;
      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.right = previousBodyRight;
      body.style.left = previousBodyLeft;
      body.style.width = previousBodyWidth;

      if (previousScrollLock === undefined) {
        delete body.dataset.scrollLocked;
      } else {
        body.dataset.scrollLocked = previousScrollLock;
      }

      window.scrollTo({
        left: lockedScrollX,
        top: lockedScrollY,
        behavior: 'instant',
      });
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1200px)');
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
    <>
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
            href={homeHref}
            className="wordmark"
            aria-label={messages.homeAriaLabel}
          >
            <span className="wordmark-symbol" aria-hidden="true">
              O.
            </span>
            <span className="wordmark-text">
              <strong>{siteConfig.name}</strong>
              <span>{messages.tagline}</span>
            </span>
          </Link>
          <nav aria-label={messages.mainNavigation} className="main-nav">
            {navigationItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher
            locale={locale}
            label={languageSwitcherLabel}
            className="header-language-switcher"
          />
          <Link className="header-cta" href={`${homeHref}#contact`}>
            {messages.letsTalk} <ArrowRight width="17" height="17" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={messages.openMenu}
            onClick={openMenu}
          >
            <MenuIcon />
            <span>{messages.menu}</span>
          </button>
        </Container>
      </header>
      <div
        className="mobile-menu-layer"
        data-open={isMenuOpen}
        data-lenis-prevent
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label={messages.closeMenu}
          onClick={closeMenuAndRestoreFocus}
        />
        <div
          ref={drawerRef}
          id="mobile-menu"
          className="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={messages.menu}
        >
          <div className="mobile-menu-top">
            <span>{messages.navigation}</span>
            <button
              type="button"
              className="mobile-menu-close"
              aria-label={messages.closeMenu}
              onClick={closeMenuAndRestoreFocus}
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label={messages.mobileNavigation} className="mobile-nav">
            {navigationItems.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={closeMenu}>
                <span aria-hidden="true">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher
            locale={locale}
            label={languageSwitcherLabel}
            className="mobile-language-switcher"
          />
          <Link
            className="mobile-menu-cta"
            href={`${homeHref}#contact`}
            onClick={closeMenu}
          >
            {messages.letsTalk} <ArrowRight width="22" height="22" />
          </Link>
        </div>
      </div>
    </>
  );
}
