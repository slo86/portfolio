import { Container } from '@/components/layout/Container';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <main id="main-content" className="home-page">
      <Hero />
      <Container>
        <Projects />
        <Skills />
        <About />
        <Contact />
      </Container>
    </main>
  );
}
