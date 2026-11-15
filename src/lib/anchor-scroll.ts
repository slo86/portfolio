// Only browser event handlers create a scroll session; SSR never mutates it.
let activeScroll: symbol | undefined;

export const anchorScrollEndEvent = 'portfolio:anchor-scroll-end';

export function isAnchorScrollActive(): boolean {
  return activeScroll !== undefined;
}

/** Keep scrollspy from replacing the chosen fragment during an anchor scroll. */
export function beginAnchorScroll(): () => void {
  const scroll = Symbol();
  activeScroll = scroll;

  return () => {
    if (activeScroll !== scroll) return;
    activeScroll = undefined;
    window.dispatchEvent(new Event(anchorScrollEndEvent));
  };
}
