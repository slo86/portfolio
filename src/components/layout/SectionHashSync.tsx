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
    let pageHeight = 0;
    let sectionOffsets: Array<{ section: HTMLElement; top: number }> = [];

    const updateHash = () => {
      if (window.scrollY <= 0 && window.location.hash === '') {
        frameId = 0;
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.35;
      let activeSection = sectionOffsets[0]?.section ?? sections[0];

      for (const entry of sectionOffsets) {
        if (entry.top > marker) break;
        activeSection = entry.section;
      }

      if (window.scrollY + window.innerHeight >= pageHeight - 2) {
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

    const refreshMetrics = () => {
      sectionOffsets = sections.map((section) => ({
        section,
        top: section.getBoundingClientRect().top + window.scrollY,
      }));
      pageHeight = document.documentElement.scrollHeight;
      scheduleUpdate();
    };

    const resizeObserver = new ResizeObserver(refreshMetrics);

    refreshMetrics();
    resizeObserver.observe(document.documentElement);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', refreshMetrics);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', refreshMetrics);
      resizeObserver.disconnect();
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return null;
}
