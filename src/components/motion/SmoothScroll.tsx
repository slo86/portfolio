'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import type Lenis from 'lenis';
import { beginAnchorScroll } from '@/lib/anchor-scroll';
import {
  restoreLocaleScroll,
  restorePendingLocaleScroll,
} from '@/lib/browser-bootstrap/locale-scroll';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';
import {
  initializeReloadScroll,
  readHistoryScrollPosition,
  saveHistoryScrollPosition,
} from '@/lib/browser-bootstrap/reload-scroll';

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
    let cancelHashScroll: (() => void) | undefined;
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

      cancelHashScroll?.();
      const endAnchorScroll = beginAnchorScroll();
      let isActive = true;

      const finishScroll = () => {
        if (!isActive) return false;
        isActive = false;
        window.clearTimeout(hashScrollTimer);
        window.cancelAnimationFrame(hashScrollFrame);
        hashScrollFrame = 0;
        window.removeEventListener('wheel', interruptScroll, true);
        window.removeEventListener('pointerdown', interruptScroll, true);
        window.removeEventListener('keydown', handleScrollKey, true);
        window.removeEventListener('popstate', interruptScroll, true);
        cancelHashScroll = undefined;
        endAnchorScroll();
        return true;
      };

      const interruptScroll = (event?: Event) => {
        if (!isActive) return;
        const restoredPosition =
          event?.type === 'popstate' ? readHistoryScrollPosition() : null;
        if (restoredPosition && !isDisposed) {
          window.clearTimeout(hashScrollTimer);
          window.cancelAnimationFrame(hashScrollFrame);
          const restorePosition = () => {
            lenis?.scrollTo(restoredPosition.y, { immediate: true });
            window.scrollTo({
              left: restoredPosition.x,
              top: restoredPosition.y,
              behavior: 'instant',
            });
          };
          restorePosition();
          // Native smooth scrolling can paint one more frame after Back.
          // Keep scrollspy paused until that frame and restore the exact entry.
          hashScrollFrame = window.requestAnimationFrame(() => {
            restorePosition();
            finishScroll();
          });
          return;
        }
        if (!finishScroll() || isDisposed) return;
        // Stop at the current position before the user's next scroll input.
        lenis?.scrollTo(window.scrollY, { immediate: true });
        window.scrollTo({
          left: window.scrollX,
          top: window.scrollY,
          behavior: 'instant',
        });
      };
      const handleScrollKey = (event: KeyboardEvent) => {
        if (
          event.target instanceof Element &&
          event.target.closest('input, textarea, select, [contenteditable]')
        )
          return;
        if (
          [
            'ArrowUp',
            'ArrowDown',
            'PageUp',
            'PageDown',
            'Home',
            'End',
            ' ',
            'Tab',
            'Escape',
          ].includes(event.key)
        ) {
          interruptScroll();
        }
      };
      cancelHashScroll = interruptScroll;
      window.addEventListener('wheel', interruptScroll, {
        passive: true,
        capture: true,
      });
      window.addEventListener('pointerdown', interruptScroll, {
        passive: true,
        capture: true,
      });
      window.addEventListener('keydown', handleScrollKey, true);
      window.addEventListener('popstate', interruptScroll, true);

      const completeScroll = () => {
        if (
          !finishScroll() ||
          isDisposed ||
          window.location.pathname !== destination.pathname
        )
          return;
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

      hashScrollTimer = window.setTimeout(
        () => {
          if (window.location.hash !== destination.hash) {
            // Wait until the mobile drawer has restored the viewport before
            // saving the source entry for Back, then publish only the target.
            saveHistoryScrollPosition();
            const state = { ...window.history.state };
            delete state.portfolioScroll;
            window.history.pushState(state, '', destination);
          }

          if (lenis && !mobileInput.matches && !reducedMotion.matches) {
            lenis.scrollTo(target, { onComplete: completeScroll });
            return;
          }

          target.scrollIntoView({
            behavior: reducedMotion.matches ? 'auto' : 'smooth',
            block: 'start',
          });

          if (reducedMotion.matches) {
            completeScroll();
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
            if (Math.abs(window.scrollY - destinationY) <= 1) {
              hashScrollFrame = 0;
              completeScroll();
              return;
            }
            if (window.performance.now() - startedAt >= 2000) {
              interruptScroll();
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
        cancelHashScroll?.();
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
      cancelHashScroll?.();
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
