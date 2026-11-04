'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

const mobileInputQuery = '(max-width: 767px), (pointer: coarse), (hover: none)';

export function SmoothScroll() {
  useEffect(() => {
    let isDisposed = false;
    let isLoading = false;
    let lenis: Lenis | undefined;
    const mobileInput = window.matchMedia(mobileInputQuery);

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

    return () => {
      isDisposed = true;
      mobileInput.removeEventListener('change', syncLenis);
      lenis?.destroy();
    };
  }, []);

  return null;
}
