'use client';

import { useEffect } from 'react';

const sectionSelector = '[data-hash-section]';

export function SectionHashSync() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(sectionSelector),
    );

    if (sections.length === 0) return;

    let frameId = 0;

    const updateHash = () => {
      if (window.scrollY <= 0 && window.location.hash === '') {
        frameId = 0;
        return;
      }

      const marker = window.innerHeight * 0.35;
      let activeSection = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top > marker) break;
        activeSection = section;
      }

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        activeSection = sections[sections.length - 1];
      }

      const nextHash = `#${activeSection.id}`;

      if (window.location.hash !== nextHash) {
        const url = new URL(window.location.href);
        url.hash = nextHash;
        window.history.replaceState(window.history.state, '', url);
      }

      frameId = 0;
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateHash);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
}
