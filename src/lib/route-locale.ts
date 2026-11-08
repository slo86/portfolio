import 'server-only';

import { notFound } from 'next/navigation';
import { type Locale } from './locales';

export async function getRouteLocale(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (locale !== 'en' && locale !== 'ru') notFound();
  return locale;
}
