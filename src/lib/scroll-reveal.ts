/**
 * Shared by the pre-hydration script and client-side navigation.
 * Bundled separately for the initial document, so it also works when React's
 * chunks fail to load. Normal imports and TypeScript checks apply here.
 */
export function initializeScrollReveal(): () => void {
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]'),
  );
  let observer: IntersectionObserver | undefined;
  let disposed = false;

  const revealImmediately = () => {
    root.classList.remove('reveal-ready');
    observer?.disconnect();
    for (const element of elements) {
      for (const animation of element.getAnimations?.() ?? []) {
        if (animation.id === 'reveal-slide-up') animation.finish();
      }
    }
  };

  if (
    !('IntersectionObserver' in window) ||
    !('animate' in Element.prototype) ||
    motion.matches
  ) {
    revealImmediately();
    return () => {};
  }

  root.classList.add('reveal-ready');
  const isRevealed = (element: Element) =>
    element
      .getAnimations()
      .some((animation) => animation.id === 'reveal-slide-up');

  const observePending = () => {
    if (document.visibilityState !== 'visible') return;
    for (const element of elements) {
      if (isRevealed(element)) continue;
      observer?.unobserve(element);
      observer?.observe(element);
    }
  };
  const start = () => {
    if (disposed || motion.matches) return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target;
          if (!isRevealed(element)) {
            const delay = Number(
              element.getAttribute('data-reveal-delay') ?? 0,
            );
            const animation = element.animate(
              [
                { opacity: 0, translate: '0 30px' },
                { opacity: 1, translate: '0 0' },
              ],
              {
                duration: 800,
                delay: (Number.isFinite(delay) ? delay + 1 : 1) * 80,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards',
              },
            );
            animation.id = 'reveal-slide-up';
          }
          observer?.unobserve(element);
        }
      },
      { threshold: 0.01 },
    );
    observePending();
  };
  const handleMotionChange = () => {
    if (motion.matches) revealImmediately();
  };

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  document.addEventListener('visibilitychange', observePending);
  motion.addEventListener('change', handleMotionChange);

  return () => {
    disposed = true;
    observer?.disconnect();
    window.removeEventListener('load', start);
    document.removeEventListener('visibilitychange', observePending);
    motion.removeEventListener('change', handleMotionChange);
  };
}
