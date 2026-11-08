'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  initializeHeaderScroll,
  type HeaderScrollController,
} from '@/lib/browser-bootstrap/header-scroll';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';
import type { Dictionary } from '@/content/i18n';
import { localizePath, switchLocalePath, type Locale } from '@/lib/locales';
import { ArrowRight, CloseIcon, MenuIcon } from './Icons';
import { Container } from './Container';
import { LanguageSwitcher } from './LanguageSwitcher';

type HeaderMessages = Dictionary['header'];

const scrollLockKeys = new Set([
  'ArrowDown',
  'ArrowUp',
  'End',
  'Home',
  'PageDown',
  'PageUp',
  ' ',
]);

export function Header({
  name,
  locale,
  messages,
  languageSwitcherLabel,
}: {
  name: string;
  locale: Locale;
  messages: HeaderMessages;
  languageSwitcherLabel: string;
}) {
  const pathname = switchLocalePath(usePathname(), locale);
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const controllerRef = useRef<HeaderScrollController | null>(null);
  const previousPathnameRef = useRef<string | null>(null);
  const restoreMenuFocusRef = useRef(false);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const bootstrap = getBrowserBootstrapState();
    const changedPage =
      previousPathnameRef.current !== null &&
      previousPathnameRef.current !== window.location.pathname;
    previousPathnameRef.current = window.location.pathname;
    const controller = bootstrap.header ?? initializeHeaderScroll(header);
    controllerRef.current = controller;
    bootstrap.header = controller;
    // Next scrolls to the destination after replacing the route content. A
    // shorter page must not look like a visitor scrolling the old page upward.
    // Locale restoration deliberately preserves the previous header state.
    const navigationFrame =
      changedPage && !bootstrap.restoringScroll
        ? window.requestAnimationFrame(controller.resetForNavigation)
        : 0;
    return () => {
      window.cancelAnimationFrame(navigationFrame);
      controller.destroy();
      controllerRef.current = null;
      if (bootstrap.header === controller) delete bootstrap.header;
    };
  }, [pathname]);

  useLayoutEffect(() => {
    controllerRef.current?.setMenuOpen(isMenuOpen);
  }, [isMenuOpen]);

  useLayoutEffect(() => {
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
    const menuButton = menuButtonRef.current;
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.site-header, #main-content, .site-footer, .skip-link',
      ),
    ).map((element) => ({ element, inert: element.inert }));
    for (const { element } of background) element.inert = true;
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

    const preventScroll = (event: Event) => {
      if (!(event.target instanceof Node) || !drawer?.contains(event.target)) {
        event.preventDefault();
      }
    };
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
        restoreMenuFocusRef.current = true;
        setIsMenuOpen(false);
        return;
      }

      if (event.key === 'Tab' && focusableElements?.length) {
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!drawer?.contains(document.activeElement)) {
          event.preventDefault();
          firstElement.focus();
        } else if (event.shiftKey && document.activeElement === firstElement) {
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
        !(target instanceof Node && drawer?.contains(target)) &&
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
      for (const { element, inert } of background) element.inert = inert;
      if (restoreMenuFocusRef.current) {
        restoreMenuFocusRef.current = false;
        menuButton?.focus({ preventScroll: true });
      }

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
    restoreMenuFocusRef.current = true;
    closeMenu();
  };
  const openMenu = () => {
    controllerRef.current?.show();
    setIsMenuOpen(true);
  };

  return (
    <>
      <header
        ref={headerRef}
        suppressHydrationWarning
        className={[
          'site-header',
          isHome && 'site-header--home',
          isProject && 'site-header--project',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Container className="header-inner">
          <Link
            href={`${homeHref}#home`}
            className="wordmark"
            aria-label={messages.homeAriaLabel}
          >
            <span className="wordmark-symbol" aria-hidden="true">
              O.
            </span>
            <span className="wordmark-text">
              <strong>{name}</strong>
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
