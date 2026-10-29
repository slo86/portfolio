import { ArrowUpRight, Sparkle } from '@/components/layout/Icons';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-block about-section">
      <div className="about-copy"><p className="eyebrow section-index">03 / BEYOND THE EDITOR</p><h2 id="about-title">Good work starts<br />with good questions.</h2><p>I’m interested in the whole picture: what a product does, how it feels, and what makes it work. I like simple interfaces, considered details, and code that’s easy to build on.</p><p>This space brings those interests together — a place to explore ideas and share the thinking behind them.</p><a href="#contact" className="text-link">Let’s make something useful<ArrowUpRight width="17" height="17" /></a></div>
      <div className="principles-card"><div className="principles-top"><span>HOW I THINK</span><Sparkle /></div><ol><li><span>01</span><div><h3>Understand the why.</h3><p>Start with the problem, not the stack.</p></div></li><li><span>02</span><div><h3>Care about the details.</h3><p>The small things shape the experience.</p></div></li><li><span>03</span><div><h3>Leave it better.</h3><p>Make it useful. Make it maintainable.</p></div></li></ol><span className="principles-bottom">A WORK IN PROGRESS, BY DESIGN.</span></div>
    </section>
  );
}
