import type { Metadata } from 'next';
import { getDictionary } from '@/content/i18n';
import { PortfolioDocument } from '@/components/layout/PortfolioDocument';
import { createSiteMetadata } from '@/lib/metadata';

export const metadata: Metadata = createSiteMetadata('ru');

export default function RussianLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortfolioDocument locale="ru" dictionary={getDictionary('ru')}>
      {children}
    </PortfolioDocument>
  );
}
