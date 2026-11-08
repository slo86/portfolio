import { getDictionary } from '@/content/i18n';
import { PortfolioDocument } from '@/components/layout/PortfolioDocument';
import { createSiteMetadata } from '@/lib/metadata';
import { locales } from '@/lib/locales';
import { getRouteLocale } from '@/lib/route-locale';

type Props = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  return createSiteMetadata(await getRouteLocale(params));
}

export default async function LocaleLayout({ children, params }: Props) {
  const locale = await getRouteLocale(params);
  return (
    <PortfolioDocument locale={locale} dictionary={getDictionary(locale)}>
      {children}
    </PortfolioDocument>
  );
}
