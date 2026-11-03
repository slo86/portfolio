import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Approach } from '@/components/sections/Approach';
import { Contact } from '@/components/sections/Contact';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionHashSync } from '@/components/layout/SectionHashSync';
import { getDictionary } from '@/content/i18n';
import { siteConfig } from '@/content/site';
import type { Locale } from '@/lib/locales';

export function HomePage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <SectionHashSync />
      <ScrollReveal />
      <Hero
        messages={dictionary.hero}
        role={dictionary.metadata.role}
        showCvButton={siteConfig.showCvButton}
        cvUrl={siteConfig.cvUrls?.[locale]}
      />
      <Projects locale={locale} messages={dictionary.projects} />
      <Skills messages={dictionary.skills} />
      <Approach messages={dictionary.approach} />
      <Contact messages={dictionary.contact} />
    </main>
  );
}
