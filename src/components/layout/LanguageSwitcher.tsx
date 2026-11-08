'use client';

import type { MouseEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { LocaleScrollPosition } from '@/lib/browser-bootstrap/locale-scroll';
import { getBrowserBootstrapState } from '@/lib/browser-bootstrap/state';
import {
  locales,
  localeSwitchScrollStorageKey,
  switchLocalePath,
  type Locale,
} from '@/lib/locales';

export function LanguageSwitcher({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLocaleChange = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    nextLocale: Locale,
  ) => {
    const destination = new URL(href, window.location.origin);

    destination.search = window.location.search;
    destination.hash = window.location.hash;
    event.currentTarget.href = destination.href;

    const isModifiedClick =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (event.currentTarget.target !== '' &&
        event.currentTarget.target !== '_self');

    if (isModifiedClick) return;

    if (nextLocale === locale) {
      event.preventDefault();
      return;
    }

    const hash = destination.hash;
    const header = document.querySelector<HTMLElement>('.site-header');
    const switchedFromHeader =
      event.currentTarget.closest('.site-header') !== null;
    const switchedFromFooter =
      event.currentTarget.closest('.site-footer') !== null;
    const scrollBottom = Math.max(
      0,
      document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY,
    );
    const headerOffset = Math.max(
      0,
      -(
        Number.parseFloat(
          header?.style.getPropertyValue('--header-translate-y') ?? '0',
        ) || 0
      ),
    );
    const position = {
      pathname: destination.pathname,
      search: destination.search,
      hash,
      scrollX: window.scrollX,
      scrollY: window.scrollY,
      scrollBottom: switchedFromFooter ? scrollBottom : null,
      header: header
        ? {
            hidden: switchedFromHeader
              ? false
              : header.classList.contains('site-header--hidden'),
            scrolled: switchedFromHeader
              ? window.scrollY > 0
              : header.classList.contains('site-header--scrolled'),
            offset: switchedFromHeader ? 0 : headerOffset,
          }
        : null,
    } satisfies LocaleScrollPosition;
    getBrowserBootstrapState().pendingLocaleScroll = position;
    try {
      window.sessionStorage.setItem(
        localeSwitchScrollStorageKey,
        JSON.stringify(position),
      );
    } catch {
      // In-memory restoration also works when session storage is unavailable.
    }
    event.preventDefault();
    router.push(
      `${destination.pathname}${destination.search}${destination.hash}`,
      { scroll: false },
    );
  };

  return (
    <nav
      className={['language-switcher', className].filter(Boolean).join(' ')}
      aria-label={label}
    >
      {locales.map((item) => {
        const href = switchLocalePath(pathname, item);

        return (
          <a
            key={item}
            href={href}
            hrefLang={item}
            lang={item}
            aria-current={item === locale ? 'page' : undefined}
            onClick={(event) => handleLocaleChange(event, href, item)}
          >
            {item.toUpperCase()}
          </a>
        );
      })}
    </nav>
  );
}
