import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Approach } from '@/components/sections/Approach';
import { Contact } from '@/components/sections/Contact';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionHashSync } from '@/components/layout/SectionHashSync';

export default function HomePage() {
  return (
    <main id="main-content" className="home-page" tabIndex={-1}>
      <SectionHashSync />
      <ScrollReveal />
      <Hero />
      <Projects />
      <Skills />
      <Approach />
      <Contact />
    </main>
  );
}
