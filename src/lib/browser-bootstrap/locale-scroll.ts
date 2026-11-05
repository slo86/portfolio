import { localeSwitchScrollStorageKey } from '../locales';
import type { HeaderScrollState } from './header-scroll';
import { getBrowserBootstrapState } from './state';

export interface LocaleScrollPosition {
  pathname: string;
  search: string;
  hash: string;
  scrollX: number;
  scrollY: number;
  scrollBottom: number | null;
  header: HeaderScrollState | null;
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

  const position = saved;
  const bootstrap = getBrowserBootstrapState();
  const previousRestoration = history.scrollRestoration;
  bootstrap.restoringScroll = true;
  bootstrap.restoredHash = position.hash;
  if (position.header) bootstrap.restoredHeader = position.header;
  history.scrollRestoration = 'manual';

  const visibility = document.createElement('style');
  visibility.textContent = 'body { visibility: hidden !important; }';
  document.head.append(visibility);
  const revealPage = () => {
    visibility.remove();
    history.scrollRestoration = previousRestoration;
    bootstrap.restoringScroll = false;
  };
  // A failed enhancement must never leave the page invisible.
  const fallback = window.setTimeout(revealPage, 1500);
  const restore = () =>
    window.requestAnimationFrame(() => {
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
        if ('animate' in Element.prototype) {
          for (const element of document.querySelectorAll('[data-reveal]')) {
            if (
              element.getBoundingClientRect().top >= window.innerHeight ||
              element.getAnimations().some(({ id }) => id === 'reveal-slide-up')
            )
              continue;
            element.animate([{ opacity: 1, translate: '0 0' }], {
              duration: 0,
              fill: 'forwards',
            }).id = 'reveal-slide-up';
          }
        }
        if (position.hash) {
          const url = new URL(location.href);
          url.hash = position.hash;
          history.replaceState(history.state, '', url);
        }
      } finally {
        window.clearTimeout(fallback);
        visibility.remove();
        history.scrollRestoration = previousRestoration;
        window.requestAnimationFrame(() => {
          bootstrap.restoringScroll = false;
        });
      }
    });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restore, { once: true });
  } else restore();
}
