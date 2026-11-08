import {
  initializeHeaderScroll,
  type HeaderScrollState,
} from './header-scroll';
import { getBrowserBootstrapState } from './state';

export interface DocumentScrollPosition {
  hash: string;
  scrollX: number;
  scrollY: number;
  scrollBottom: number | null;
  header: HeaderScrollState | null;
}

/** Restore a full document before exposing its contents to the first paint. */
export function restoreDocumentScroll(
  position: DocumentScrollPosition,
  { deferNativeRestoration = false }: { deferNativeRestoration?: boolean } = {},
): void {
  const bootstrap = getBrowserBootstrapState();
  const previousRestoration = history.scrollRestoration;
  bootstrap.restoringScroll = true;
  bootstrap.restoredHash = position.hash;
  if (position.header) bootstrap.restoredHeader = position.header;
  history.scrollRestoration = 'manual';

  const releaseNativeRestoration = () => {
    history.scrollRestoration = previousRestoration;
    window.removeEventListener('pagehide', releaseNativeRestoration);
  };
  const releaseAfterLoad = () =>
    window.requestAnimationFrame(releaseNativeRestoration);
  // Native restoration can run again when slow resources finish loading.
  // Keep it paused until then so it cannot undo a visitor's subsequent scroll.
  if (deferNativeRestoration) {
    if (document.readyState === 'complete') releaseAfterLoad();
    else window.addEventListener('load', releaseAfterLoad, { once: true });
    window.addEventListener('pagehide', releaseNativeRestoration, {
      once: true,
    });
  }

  const visibility = document.createElement('style');
  visibility.textContent = 'body { visibility: hidden !important; }';
  document.head.append(visibility);
  let restoreFrame = 0;
  const revealPage = () => {
    document.removeEventListener('readystatechange', restoreWhenParsed);
    window.cancelAnimationFrame(restoreFrame);
    visibility.remove();
    if (!deferNativeRestoration) releaseNativeRestoration();
    window.requestAnimationFrame(() => {
      bootstrap.restoringScroll = false;
    });
  };
  // A stalled document must remain readable, and must not jump later if the
  // visitor has already started scrolling after this deadline.
  const fallback = window.setTimeout(revealPage, 1500);
  const restore = () => {
    try {
      const top =
        position.scrollBottom === null
          ? position.scrollY
          : Math.max(
              0,
              document.documentElement.scrollHeight -
                window.innerHeight -
                position.scrollBottom,
            );
      window.scrollTo({ left: position.scrollX, top, behavior: 'instant' });
      const header = document.querySelector<HTMLElement>('.site-header');
      if (header && !bootstrap.header)
        bootstrap.header = initializeHeaderScroll(header);
      if (position.hash && location.hash !== position.hash) {
        const url = new URL(location.href);
        url.hash = position.hash;
        history.replaceState(history.state, '', url);
      }
    } finally {
      window.clearTimeout(fallback);
      revealPage();
    }
  };
  const restoreWhenParsed = () => {
    if (document.readyState === 'loading') return;
    document.removeEventListener('readystatechange', restoreWhenParsed);
    restoreFrame = window.requestAnimationFrame(restore);
  };

  if (document.readyState === 'loading') {
    // Wait for parsing and its native fragment jump, but not deferred scripts
    // or hydration. Both the viewport and header are ready before we reveal.
    document.addEventListener('readystatechange', restoreWhenParsed);
  } else restoreWhenParsed();
}
