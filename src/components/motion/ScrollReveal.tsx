'use client';

import { useEffect } from 'react';
import { initializeScrollReveal } from '@/lib/scroll-reveal';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';

export function ScrollReveal() {
  useEffect(() => {
    const bootstrap = getBrowserBootstrapState();
    bootstrap.revealCleanup?.();
    delete bootstrap.revealCleanup;
    return initializeScrollReveal();
  }, []);

  return null;
}
