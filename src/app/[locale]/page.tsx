import { HomePage } from '@/components/pages/HomePage';
import { getRouteLocale } from '@/lib/route-locale';

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return <HomePage locale={await getRouteLocale(params)} />;
}
