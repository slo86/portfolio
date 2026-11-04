import type { Dictionary } from '@/content/i18n';
import { localeSwitchScrollStorageKey, type Locale } from '@/lib/locales';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import '@fontsource-variable/manrope';
import '@fontsource-variable/onest';
import 'lenis/dist/lenis.css';
import '@/styles/globals.css';
import '@/styles/hero.css';
import '@/styles/projects.css';
import '@/styles/case-study.css';

const localeScrollRestoreScript = `
  (() => {
    const storageKey = ${JSON.stringify(localeSwitchScrollStorageKey)};
    let savedPosition;

    try {
      savedPosition = JSON.parse(window.sessionStorage.getItem(storageKey) ?? 'null');
    } catch {
      return;
    }

    const isValidPosition =
      savedPosition &&
      savedPosition.pathname === window.location.pathname &&
      savedPosition.search === window.location.search &&
      Number.isFinite(savedPosition.scrollX) &&
      Number.isFinite(savedPosition.scrollY);

    if (!isValidPosition) return;

    window.sessionStorage.removeItem(storageKey);

    const pageVisibilityStyle = document.createElement('style');
    pageVisibilityStyle.textContent = 'body { visibility: hidden !important; }';
    document.head.appendChild(pageVisibilityStyle);

    const previousScrollRestoration = window.history.scrollRestoration;

    window.__portfolioLocaleSwitchRestoringScroll = true;
    window.history.scrollRestoration = 'manual';

    const savedHeader = savedPosition.header;
    if (
      savedHeader &&
      typeof savedHeader.hidden === 'boolean' &&
      typeof savedHeader.scrolled === 'boolean' &&
      Number.isFinite(savedHeader.offset)
    ) {
      window.__portfolioLocaleSwitchHeaderState = savedHeader;
    }

    const restorePosition = () => {
      const scrollY = Number.isFinite(savedPosition.scrollBottom)
        ? Math.max(
            0,
            document.documentElement.scrollHeight -
              window.innerHeight -
              savedPosition.scrollBottom,
          )
        : savedPosition.scrollY;

      window.scrollTo({
        left: savedPosition.scrollX,
        top: scrollY,
        behavior: 'instant',
      });
    };

    const suppressRestoredReveals = () => {
      if (!('animate' in Element.prototype)) return;

      const elements = document.querySelectorAll('[data-reveal]');

      for (const element of elements) {
        if (element.getBoundingClientRect().top >= window.innerHeight) continue;
        if (
          element
            .getAnimations()
            .some((animation) => animation.id === 'reveal-slide-up')
        ) continue;

        const animation = element.animate(
          [{ opacity: 1, translate: '0 0' }],
          { duration: 0, fill: 'forwards' },
        );
        animation.id = 'reveal-slide-up';
      }
    };

    const restoreBeforeReveal = () => {
      window.requestAnimationFrame(() => {
        restorePosition();
        suppressRestoredReveals();

        if (savedPosition.hash) {
          const url = new URL(window.location.href);
          url.hash = savedPosition.hash;
          window.history.replaceState(window.history.state, '', url);
        }

        pageVisibilityStyle.remove();
        window.history.scrollRestoration = previousScrollRestoration;
        window.requestAnimationFrame(() => {
          window.__portfolioLocaleSwitchRestoringScroll = false;
        });
      });
    };

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', restoreBeforeReveal, {
        once: true,
      });
    } else {
      restoreBeforeReveal();
    }
  })();
`;

const headerBootScript = `
  (() => {
    let frameId = 0;
    let directionAnchorY = Math.max(0, window.scrollY);
    let lastObservedScrollY = directionAnchorY;
    let scrollDirection = 0;
    let isInitialDeparture = true;
    let headerHeight = 0;

    const applyHeaderState = (header, offset, hidden, scrolled, immediate) => {
      header.style.setProperty('--header-translate-y', (-Math.max(0, offset)) + 'px');
      header.style.setProperty('--header-transition-duration', immediate ? '0ms' : '320ms');
      header.classList.toggle('site-header--hidden', hidden);
      header.classList.toggle('site-header--scrolled', scrolled);
      header.classList.toggle('backdrop-blur-xl', scrolled);
      header.classList.toggle('backdrop-saturate-125', scrolled);
    };

    const initialize = () => {
      const header = document.querySelector('.site-header');
      if (!header) return;

      const currentScrollY = Math.max(0, window.scrollY);
      headerHeight = header.getBoundingClientRect().height;
      const restoredState = window.__portfolioLocaleSwitchHeaderState;
      directionAnchorY = currentScrollY;
      lastObservedScrollY = currentScrollY;
      scrollDirection = 0;
      isInitialDeparture = currentScrollY <= headerHeight;

      if (restoredState) {
        applyHeaderState(
          header,
          restoredState.offset,
          restoredState.hidden,
          restoredState.scrolled,
          true,
        );
        return;
      }

      if (currentScrollY <= 0) {
        applyHeaderState(header, 0, false, false, true);
      } else if (isInitialDeparture) {
        applyHeaderState(header, currentScrollY, false, false, true);
      } else {
        applyHeaderState(header, headerHeight, true, true, true);
      }
    };

    const update = () => {
      const header = document.querySelector('.site-header');
      frameId = 0;
      if (!header) return;

      const currentScrollY = Math.max(0, window.scrollY);
      const directionDelta = currentScrollY - directionAnchorY;

      if (currentScrollY <= 0) {
        isInitialDeparture = true;
        directionAnchorY = 0;
        applyHeaderState(header, 0, false, false, true);
      } else if (isInitialDeparture && currentScrollY < headerHeight) {
        applyHeaderState(header, currentScrollY, false, false, true);
      } else if (isInitialDeparture) {
        isInitialDeparture = false;
        directionAnchorY = currentScrollY;
        applyHeaderState(header, headerHeight, true, true, true);
      } else if (Math.abs(directionDelta) >= 8) {
        const shouldShow = directionDelta < 0;
        directionAnchorY = currentScrollY;
        applyHeaderState(
          header,
          shouldShow ? 0 : headerHeight,
          !shouldShow,
          true,
          false,
        );
      }
    };

    const handleScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);

      if (window.__portfolioLocaleSwitchRestoringScroll) {
        directionAnchorY = currentScrollY;
        lastObservedScrollY = currentScrollY;
        scrollDirection = 0;
        return;
      }

      delete window.__portfolioLocaleSwitchHeaderState;
      const eventDelta = currentScrollY - lastObservedScrollY;

      if (eventDelta !== 0) {
        const nextDirection = Math.sign(eventDelta);
        if (nextDirection !== scrollDirection) {
          directionAnchorY = lastObservedScrollY;
          scrollDirection = nextDirection;
        }
        lastObservedScrollY = currentScrollY;
      }

      if (frameId === 0) frameId = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      const header = document.querySelector('.site-header');
      if (!header) return;

      headerHeight = header.getBoundingClientRect().height;
      handleScroll();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initialize, { once: true });
    } else {
      initialize();
    }

    window.__portfolioHeaderScrollCleanup = () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      delete window.__portfolioHeaderScrollCleanup;
    };
  })();
`;

const revealBootScript = `
  (() => {
    if (
      !('IntersectionObserver' in window) ||
      !('animate' in Element.prototype) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia(
        '(max-width: 767px), (pointer: coarse), (hover: none)',
      ).matches
    ) return;

    const startReveal = () => {
      const elements = Array.from(document.querySelectorAll('[data-reveal]'));
      if (elements.length === 0) return;

      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const element = entry.target;
          if (
            !element.hasAttribute('data-reveal-state') &&
            !element.getAnimations().some((animation) => animation.id === 'reveal-slide-up')
          ) {
            const delayIndex = Number.parseInt(
              element.getAttribute('data-reveal-delay') ?? '0',
              10,
            );
            const animation = element.animate(
              [
                { opacity: 0, translate: '0 30px' },
                { opacity: 1, translate: '0 0' },
              ],
              {
                duration: 800,
                delay: (delayIndex + 1) * 80,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards',
              },
            );
            animation.id = 'reveal-slide-up';
          }
          observer.unobserve(entry.target);
        }
      }, { rootMargin: '0px', threshold: 0.01 });

      const observePending = () => {
        for (const element of elements) {
          if (
            element.hasAttribute('data-reveal-state') ||
            element.getAnimations().some((animation) => animation.id === 'reveal-slide-up')
          ) continue;
          observer.unobserve(element);
          observer.observe(element);
        }
      };

      observePending();
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') observePending();
      });
    };

    if (document.readyState === 'complete') startReveal();
    else window.addEventListener('load', startReveal, { once: true });
  })();
`;

export function PortfolioDocument({
  children,
  locale,
  dictionary,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
  dictionary: Dictionary;
}>) {
  return (
    <html lang={locale} className="reveal-ready">
      {/* This shared component is the root document for both locale layouts. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: localeScrollRestoreScript }}
        />
        <script dangerouslySetInnerHTML={{ __html: headerBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
        <noscript>
          <style>{`
            [data-reveal] {
              opacity: 1 !important;
              translate: none !important;
              animation: none !important;
            }
          `}</style>
        </noscript>
      </head>
      <body id="top">
        <SmoothScroll />
        <a href="#main-content" className="skip-link">
          {dictionary.skipToContent}
        </a>
        <Header
          locale={locale}
          messages={dictionary.header}
          languageSwitcherLabel={dictionary.languageSwitcherLabel}
        />
        {children}
        <Footer
          locale={locale}
          messages={dictionary.footer}
          navigationMessages={dictionary.header}
          languageSwitcherLabel={dictionary.languageSwitcherLabel}
        />
      </body>
    </html>
  );
}
