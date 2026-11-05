'use client';

import { useEffect } from 'react';

const sectionSelector = '[data-hash-section]';
const mobileInputQuery = '(max-width: 767px), (pointer: coarse), (hover: none)';

export function SectionHashSync() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(sectionSelector),
    );

    if (sections.length === 0) return;

    let frameId = 0;
    let scrollEndTimer = 0;
    let pageHeight = 0;
    let restoreFrame = 0;
    let sectionOffsets: Array<{ section: HTMLElement; top: number }> = [];
    const shouldDeferHashSync = window.matchMedia(mobileInputQuery).matches;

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

    const queueUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateHash);
      }
    };

    const scheduleUpdate = () => {
      if (!shouldDeferHashSync) {
        queueUpdate();
        return;
      }

      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(queueUpdate, 160);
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

    // A scrollspy hash points to the section start, while Back should return to
    // the exact card the visitor left. Save that position on the history entry.
    const saveCurrentPosition = () => {
      window.history.replaceState(
        {
          ...window.history.state,
          portfolioScroll: {
            pathname: window.location.pathname,
            x: window.scrollX,
            y: window.scrollY,
          },
        },
        '',
        window.location.href,
      );
    };
    const savePosition = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const anchor = event.target.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
      const destination = new URL(anchor.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname
      )
        return;
      saveCurrentPosition();
    };
    const savedPosition = window.history.state?.portfolioScroll;
    if (
      savedPosition?.pathname === window.location.pathname &&
      Number.isFinite(savedPosition.x) &&
      Number.isFinite(savedPosition.y)
    ) {
      restoreFrame = window.requestAnimationFrame(() => {
        window.scrollTo({
          left: savedPosition.x,
          top: savedPosition.y,
          behavior: 'instant',
        });
        refreshMetrics();
      });
    }

    refreshMetrics();
    resizeObserver.observe(document.documentElement);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', refreshMetrics);
    document.addEventListener('click', savePosition, true);
    window.addEventListener('pagehide', saveCurrentPosition);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', refreshMetrics);
      document.removeEventListener('click', savePosition, true);
      window.removeEventListener('pagehide', saveCurrentPosition);
      resizeObserver.disconnect();
      window.clearTimeout(scrollEndTimer);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      if (restoreFrame !== 0) window.cancelAnimationFrame(restoreFrame);
    };
  }, []);

  return null;
}
