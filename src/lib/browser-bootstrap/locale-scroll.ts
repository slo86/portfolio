import { localeSwitchScrollStorageKey } from '../locales';
import {
  restoreDocumentScroll,
  type DocumentScrollPosition,
} from './document-scroll';
import { getBrowserBootstrapState } from './state';

export interface LocaleScrollPosition extends DocumentScrollPosition {
  pathname: string;
  search: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;
const isPosition = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

export function parseLocaleScrollPosition(
  raw: string | null,
  pathname: string,
  search: string,
): LocaleScrollPosition | null {
  if (!raw) return null;
  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch {
    return null;
  }
  if (
    !isRecord(saved) ||
    saved.pathname !== pathname ||
    saved.search !== search ||
    !isPosition(saved.scrollX) ||
    !isPosition(saved.scrollY) ||
    (saved.scrollBottom !== null && !isPosition(saved.scrollBottom)) ||
    typeof saved.hash !== 'string' ||
    (saved.hash !== '' && !saved.hash.startsWith('#'))
  ) {
    return null;
  }
  const header = saved.header;
  return {
    pathname,
    search,
    hash: saved.hash,
    scrollX: saved.scrollX,
    scrollY: saved.scrollY,
    scrollBottom: saved.scrollBottom,
    header:
      isRecord(header) &&
      typeof header.hidden === 'boolean' &&
      typeof header.scrolled === 'boolean' &&
      isPosition(header.offset)
        ? {
            hidden: header.hidden,
            scrolled: header.scrolled,
            offset: header.offset,
          }
        : null,
  };
}

/** Runs during the new route's layout effect, before the browser paints it. */
export function restorePendingLocaleScroll(): boolean {
  const bootstrap = getBrowserBootstrapState();
  const position = bootstrap.pendingLocaleScroll;
  if (!position) return false;
  delete bootstrap.pendingLocaleScroll;
  if (
    position.pathname !== location.pathname ||
    position.search !== location.search
  )
    return false;

  bootstrap.restoringScroll = true;
  if (position.header) bootstrap.restoredHeader = position.header;
  const top =
    position.scrollBottom === null
      ? position.scrollY
      : Math.max(
          0,
          document.documentElement.scrollHeight -
            innerHeight -
            position.scrollBottom,
        );
  window.scrollTo({ left: position.scrollX, top, behavior: 'instant' });
  try {
    sessionStorage.removeItem(localeSwitchScrollStorageKey);
  } catch {
    // Soft navigation does not depend on storage being available.
  }
  window.requestAnimationFrame(() => {
    bootstrap.restoringScroll = false;
  });
  return true;
}

export function restoreLocaleScroll(): void {
  let saved: LocaleScrollPosition | null;
  try {
    saved = parseLocaleScrollPosition(
      sessionStorage.getItem(localeSwitchScrollStorageKey),
      location.pathname,
      location.search,
    );
    if (!saved) return;
    sessionStorage.removeItem(localeSwitchScrollStorageKey);
  } catch {
    return;
  }

  restoreDocumentScroll(saved);
  if (!saved.hash || document.readyState === 'complete') return;
  const target = new URL(location.href);
  target.hash = saved.hash;

  // Chromium can jump to the fragment after DOMContentLoaded, even after the
  // saved scroll offset was painted. Restore the URL after that native step.
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      if (location.href !== target.href) return;
      const withoutHash = new URL(target);
      withoutHash.hash = '';
      history.replaceState(history.state, '', withoutHash);
      window.requestAnimationFrame(() => {
        if (location.href === withoutHash.href) {
          history.replaceState(history.state, '', target);
        }
      });
    },
    { once: true },
  );
}
