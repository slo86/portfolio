import { Container } from '@/components/layout/Container';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Approach } from '@/components/sections/Approach';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <Hero />
      <Projects />
      <Skills />
      <Approach />
      <Container>
        <About />
        <Contact />
      </Container>
    </main>
  );
}
