'use client';

import { useEffect } from 'react';

const revealSelector = '[data-reveal]';
const mobileMotionQuery =
  '(max-width: 767px), (pointer: coarse), (hover: none)';

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );

    if (
      elements.length === 0 ||
      !('IntersectionObserver' in window) ||
      window.matchMedia(mobileMotionQuery).matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      root.classList.remove('reveal-ready');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          if (
            entry.target
              .getAnimations()
              .some((animation) => animation.id === 'reveal-slide-up')
          ) {
            observer.unobserve(entry.target);
            continue;
          }

          entry.target.setAttribute('data-reveal-state', 'visible');
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.01,
      },
    );

    root.classList.add('reveal-ready');
    let hasLoaded = false;

    const observePendingElements = () => {
      for (const element of elements) {
        if (
          element.hasAttribute('data-reveal-state') ||
          element
            .getAnimations()
            .some((animation) => animation.id === 'reveal-slide-up')
        ) {
          continue;
        }
        observer.observe(element);
      }
    };

    const startObserving = () => {
      if (hasLoaded) return;
      hasLoaded = true;
      observePendingElements();
    };

    const refreshVisibleTab = () => {
      if (!hasLoaded || document.visibilityState !== 'visible') return;

      for (const element of elements) {
        if (
          element.hasAttribute('data-reveal-state') ||
          element
            .getAnimations()
            .some((animation) => animation.id === 'reveal-slide-up')
        ) {
          continue;
        }
        observer.unobserve(element);
        observer.observe(element);
      }
    };

    if (document.readyState === 'complete') {
      startObserving();
    } else {
      window.addEventListener('load', startObserving, { once: true });
    }
    document.addEventListener('visibilitychange', refreshVisibleTab);

    return () => {
      window.removeEventListener('load', startObserving);
      document.removeEventListener('visibilitychange', refreshVisibleTab);
      observer.disconnect();
    };
  }, []);

  return null;
}
