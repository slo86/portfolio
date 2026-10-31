'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';

export function SmoothScroll() {
  useEffect(() => {
    let isDisposed = false;
    let lenis: Lenis | undefined;

    void import('lenis').then(({ default: Lenis }) => {
      if (isDisposed) return;

      lenis = new Lenis({
        anchors: true,
        autoRaf: true,
        lerp: 0.16,
        stopInertiaOnNavigate: true,
      });
    });

    return () => {
      isDisposed = true;
      lenis?.destroy();
    };
  }, []);

  return null;
}
