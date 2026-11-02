import type { Metadata } from 'next';
import { getDictionary } from '@/content/i18n';
import { PortfolioDocument } from '@/components/layout/PortfolioDocument';
import { createSiteMetadata } from '@/lib/metadata';

export const metadata: Metadata = createSiteMetadata('en');

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PortfolioDocument locale="en" dictionary={getDictionary('en')}>
      {children}
    </PortfolioDocument>
  );
}
