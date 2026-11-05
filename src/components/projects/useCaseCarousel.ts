'use client';

import type { UseEmblaCarouselType } from 'embla-carousel-react';
import { useCallback, useEffect, useEffectEvent, useState } from 'react';

export function useCaseCarousel(
  api: UseEmblaCarouselType[1],
  onNavigate?: () => void,
) {
  const [state, setState] = useState({
    selectedIndex: 0,
    canScrollPrev: false,
    canScrollNext: false,
  });

  useEffect(() => {
    if (!api) return;

    const update = () => {
      const next = {
        selectedIndex: api.selectedScrollSnap(),
        canScrollPrev: api.canScrollPrev(),
        canScrollNext: api.canScrollNext(),
      };
      setState((current) =>
        current.selectedIndex === next.selectedIndex &&
        current.canScrollPrev === next.canScrollPrev &&
        current.canScrollNext === next.canScrollNext
          ? current
          : next,
      );
    };

    update();
    api.on('select', update).on('reInit', update);
    return () => {
      api.off('select', update).off('reInit', update);
    };
  }, [api]);

  const navigate = useCallback(
    (direction: 'previous' | 'next') => {
      if (!api) return;
      onNavigate?.();
      if (direction === 'previous') api.scrollPrev();
      else api.scrollNext();
    },
    [api, onNavigate],
  );

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (
      !api ||
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      !['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(event.key) ||
      Array.from(
        document.querySelectorAll<HTMLElement>(
          '[aria-modal="true"], dialog[open]',
        ),
      ).some(
        (modal) =>
          !modal.closest('[inert], [hidden], [aria-hidden="true"]') &&
          modal.checkVisibility(),
      )
    ) {
      return;
    }

    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.closest(
          'input, textarea, select, [role="slider"], [role="textbox"]',
        ))
    ) {
      return;
    }

    const bounds = api.rootNode().getBoundingClientRect();
    if (
      bounds.width === 0 ||
      bounds.height === 0 ||
      bounds.bottom <= 0 ||
      bounds.top >= window.innerHeight ||
      bounds.right <= 0 ||
      bounds.left >= window.innerWidth
    ) {
      return;
    }

    event.preventDefault();
    navigate(
      event.key === 'ArrowLeft' || event.key === 'PageUp' ? 'previous' : 'next',
    );
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKeyDown(event);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, []);

  return { ...state, navigate };
}

export function useShortSwipeSnap(api: UseEmblaCarouselType[1]) {
  useEffect(() => {
    if (!api) return;
    const root = api.rootNode();
    let gesture: {
      x: number;
      y: number;
      dx: number;
      dy: number;
      index: number;
    } | null = null;

    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      gesture = {
        x: event.clientX,
        y: event.clientY,
        dx: 0,
        dy: 0,
        index: api.selectedScrollSnap(),
      };
    };
    const move = (event: PointerEvent) => {
      if (!gesture || !event.isPrimary) return;
      gesture.dx = event.clientX - gesture.x;
      gesture.dy = event.clientY - gesture.y;
    };
    const cancel = () => {
      gesture = null;
    };
    const finish = () => {
      if (!gesture) return;
      const { dx, dy, index } = gesture;
      gesture = null;
      // Embla's velocity threshold grows with viewport width. Preserve short,
      // deliberate swipes even when its default physics would snap back.
      if (
        Math.abs(dx) >= 40 &&
        Math.abs(dx) > Math.abs(dy) &&
        api.selectedScrollSnap() === index
      ) {
        api.scrollTo(index + (dx < 0 ? 1 : -1));
      }
    };

    root.addEventListener('pointerdown', start);
    document.addEventListener('pointermove', move);
    document.addEventListener('pointercancel', cancel);
    api.on('pointerUp', finish).on('reInit', cancel);
    return () => {
      root.removeEventListener('pointerdown', start);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointercancel', cancel);
      api.off('pointerUp', finish).off('reInit', cancel);
    };
  }, [api]);
}
