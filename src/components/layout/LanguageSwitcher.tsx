'use client';

import { usePathname } from 'next/navigation';
import { locales, switchLocalePath, type Locale } from '@/lib/locales';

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
            onClick={(event) => {
              event.currentTarget.href = `${window.location.origin}${href}${window.location.search}${window.location.hash}`;
            }}
          >
            {item.toUpperCase()}
          </a>
        );
      })}
    </nav>
  );
}
