'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import {
  restoreLocaleScroll,
  restorePendingLocaleScroll,
} from '@/lib/browser-bootstrap/locale-scroll';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';
import { initializeReloadScroll } from '@/lib/browser-bootstrap/reload-scroll';

const mobileInputQuery = '(max-width: 767px), (pointer: coarse), (hover: none)';

export function SmoothScroll() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    // Soft navigation restores synchronously, without hiding the document.
    // Storage is the fallback for a full load when the early script failed.
    if (!restorePendingLocaleScroll()) restoreLocaleScroll();
    initializeReloadScroll();
  }, [pathname]);

  useEffect(() => {
    const bootstrap = getBrowserBootstrapState();
    // The App Router initializes history during hydration. Restore the fragment
    // afterwards as well, so it cannot overwrite the pre-hydration restoration.
    const restoreHashFrame = window.requestAnimationFrame(() => {
      const hash = bootstrap.restoredHash;
      if (hash) {
        const url = new URL(window.location.href);
        url.hash = hash;
        window.history.replaceState(window.history.state, '', url);
      }
      delete bootstrap.restoredHash;
    });
    let isDisposed = false;
    let isLoading = false;
    let hashScrollFrame = 0;
    let hashScrollTimer = 0;
    let lenis: Lenis | undefined;
    const mobileInput = window.matchMedia(mobileInputQuery);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleHashClick = (event: MouseEvent) => {
      if (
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
      if (
        !anchor ||
        anchor.matches('.skip-link') ||
        anchor.target ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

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

      const shouldUpdateHistory = window.location.hash !== destination.hash;
      if (shouldUpdateHistory) {
        const pendingUrl = new URL(window.location.href);
        pendingUrl.hash = '';
        window.history.pushState(window.history.state, '', pendingUrl);
      }

      const commitHash = () => {
        if (isDisposed || window.location.pathname !== destination.pathname)
          return;
        if (shouldUpdateHistory) {
          window.history.replaceState(window.history.state, '', destination);
        }
        // Custom scrolling must preserve the keyboard behavior of native anchors.
        const temporaryTabIndex = !target.hasAttribute('tabindex');
        if (temporaryTabIndex) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (temporaryTabIndex) {
          target.addEventListener(
            'blur',
            () => target.removeAttribute('tabindex'),
            { once: true },
          );
        }
      };

      window.clearTimeout(hashScrollTimer);
      if (hashScrollFrame !== 0) {
        window.cancelAnimationFrame(hashScrollFrame);
        hashScrollFrame = 0;
      }
      hashScrollTimer = window.setTimeout(
        () => {
          if (lenis && !mobileInput.matches && !reducedMotion.matches) {
            lenis.scrollTo(target, { onComplete: commitHash });
            return;
          }

          target.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            block: 'start',
          });

          if (reducedMotion.matches) {
            commitHash();
            return;
          }

          const destinationY = Math.max(
            0,
            Math.min(
              document.documentElement.scrollHeight - window.innerHeight,
              target.getBoundingClientRect().top + window.scrollY,
            ),
          );
          const startedAt = window.performance.now();
          const finishNativeScroll = () => {
            if (
              Math.abs(window.scrollY - destinationY) <= 1 ||
              window.performance.now() - startedAt >= 2000
            ) {
              hashScrollFrame = 0;
              commitHash();
              return;
            }

            hashScrollFrame = window.requestAnimationFrame(finishNativeScroll);
          };

          hashScrollFrame = window.requestAnimationFrame(finishNativeScroll);
        },
        anchor.closest('.mobile-menu-layer') ? 50 : 0,
      );
    };

    const syncLenis = () => {
      if (mobileInput.matches || reducedMotion.matches) {
        lenis?.destroy();
        lenis = undefined;
        return;
      }

      if (lenis || isLoading) return;

      isLoading = true;
      void import('lenis')
        .then(({ default: Lenis }) => {
          isLoading = false;
          if (isDisposed || mobileInput.matches || reducedMotion.matches)
            return;

          lenis = new Lenis({
            autoRaf: true,
            lerp: 0.16,
            stopInertiaOnNavigate: true,
          });
        })
        .catch(() => {
          // Native scrolling remains available if the optional enhancement fails.
          isLoading = false;
        });
    };

    syncLenis();
    mobileInput.addEventListener('change', syncLenis);
    reducedMotion.addEventListener('change', syncLenis);
    document.addEventListener('click', handleHashClick, true);

    return () => {
      window.cancelAnimationFrame(restoreHashFrame);
      isDisposed = true;
      mobileInput.removeEventListener('change', syncLenis);
      reducedMotion.removeEventListener('change', syncLenis);
      document.removeEventListener('click', handleHashClick, true);
      window.clearTimeout(hashScrollTimer);
      if (hashScrollFrame !== 0) {
        window.cancelAnimationFrame(hashScrollFrame);
      }
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
