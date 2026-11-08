'use client';

import { useParams } from 'next/navigation';
import { NotFoundPage } from '@/components/pages/NotFoundPage';

export default function LocalizedNotFound() {
  const { locale } = useParams<{ locale: string }>();
  return <NotFoundPage locale={locale === 'ru' ? 'ru' : 'en'} />;
}
