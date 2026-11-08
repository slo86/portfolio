'use client';

import { useParams } from 'next/navigation';
import { NotFoundPage } from '@/components/pages/NotFoundPage';
import { defaultLocale } from '@/lib/locales';

export default function LocalizedNotFound() {
  const { locale } = useParams<{ locale: string }>();
  return <NotFoundPage locale={locale === 'en' ? 'en' : defaultLocale} />;
}
