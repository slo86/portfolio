import type { Metadata } from 'next';
import { Google_Sans_Flex } from 'next/font/google';
import localFont from 'next/font/local';
import { siteConfig } from '@/content/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import 'lenis/dist/lenis.css';
import '@/styles/globals.css';
import '@/styles/hero.css';
import '@/styles/projects.css';
import '@/styles/case-study.css';

const manrope = localFont({
  src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '200 800',
});

const googleSansFlex = Google_Sans_Flex({
  subsets: ['latin'],
  variable: '--font-google-sans-flex',
  display: 'swap',
  adjustFontFallback: false,
});

const headerBootScript = `
  (() => {
    let frameId = 0;
    let directionAnchorY = Math.max(0, window.scrollY);
    let lastObservedScrollY = directionAnchorY;
    let scrollDirection = 0;
    let isInitialDeparture = true;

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
      const headerHeight = header.getBoundingClientRect().height;
      directionAnchorY = currentScrollY;
      lastObservedScrollY = currentScrollY;
      scrollDirection = 0;
      isInitialDeparture = currentScrollY <= headerHeight;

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
      const headerHeight = header.getBoundingClientRect().height;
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', initialize, { once: true });
    } else {
      initialize();
    }

    window.__portfolioHeaderScrollCleanup = () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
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
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    siteName: `${siteConfig.name} / Portfolio`,
    locale: 'en_US',
    url: '/',
    images: [
      {
        url: '/images/og.svg',
        width: 1200,
        height: 630,
        alt: 'Thoughtful code. Useful products.',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={siteConfig.language}
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${googleSansFlex.variable} reveal-ready`}
    >
      <head>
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
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
