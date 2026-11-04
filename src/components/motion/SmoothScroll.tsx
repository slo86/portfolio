'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

const mobileInputQuery = '(max-width: 767px), (pointer: coarse), (hover: none)';

export function SmoothScroll() {
  useEffect(() => {
    let isDisposed = false;
    let isLoading = false;
    let hashScrollTimer = 0;
    let lenis: Lenis | undefined;
    const mobileInput = window.matchMedia(mobileInputQuery);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleMobileHashClick = (event: MouseEvent) => {
      if (
        !mobileInput.matches ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;

      const destination = new URL(anchor.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.search !== window.location.search ||
        destination.hash.length <= 1
      ) {
        return;
      }

      let targetId: string;
      try {
        targetId = decodeURIComponent(destination.hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();

      if (window.location.hash !== destination.hash) {
        window.history.pushState(window.history.state, '', destination);
      }

      window.clearTimeout(hashScrollTimer);
      hashScrollTimer = window.setTimeout(
        () => {
          target.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            block: 'start',
          });
        },
        anchor.closest('.mobile-menu-layer') ? 50 : 0,
      );
    };

    const syncLenis = () => {
      if (mobileInput.matches) {
        lenis?.destroy();
        lenis = undefined;
        return;
      }

      if (lenis || isLoading) return;

      isLoading = true;
      void import('lenis').then(({ default: Lenis }) => {
        isLoading = false;
        if (isDisposed || mobileInput.matches) return;

        lenis = new Lenis({
          anchors: true,
          autoRaf: true,
          lerp: 0.16,
          stopInertiaOnNavigate: true,
        });
      });
    };

    syncLenis();
    mobileInput.addEventListener('change', syncLenis);
    document.addEventListener('click', handleMobileHashClick);

    return () => {
      isDisposed = true;
      mobileInput.removeEventListener('change', syncLenis);
      document.removeEventListener('click', handleMobileHashClick);
      window.clearTimeout(hashScrollTimer);
      lenis?.destroy();
    };
  }, []);

  return null;
}
