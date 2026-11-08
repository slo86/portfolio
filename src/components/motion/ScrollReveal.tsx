'use client';

import { useEffect } from 'react';
import { initializeScrollReveal } from '@/lib/scroll-reveal';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';

export function ScrollReveal() {
  useEffect(() => {
    const bootstrap = getBrowserBootstrapState();
    const cleanup = bootstrap.revealCleanup ?? initializeScrollReveal();
    bootstrap.revealCleanup = cleanup;
    return () => {
      cleanup();
      if (bootstrap.revealCleanup === cleanup) delete bootstrap.revealCleanup;
    };
  }, []);

  return null;
}
