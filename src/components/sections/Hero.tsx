import Image from 'next/image';
import { siteConfig } from '@/content/site';
import { ArrowRight, Sparkle } from '@/components/layout/Icons';

function BuilderCanvas() {
  return (
    <div className="builder-canvas" aria-hidden="true">
      <div className="canvas-orbit orbit-one" /><div className="canvas-orbit orbit-two" />
      <span className="canvas-caption">A LITTLE DESIGN. A LOT OF POSSIBILITY.</span>
      <div className="design-window">
        <div className="window-toolbar"><span className="window-dots"><i /><i /><i /></span><span>something-good.tsx</span><span>↗</span></div>
        <div className="window-content">
          <span className="code-comment">{'// Start with a good question.'}</span>
          <p><span className="code-purple">const</span> idea <span className="code-purple">=</span> {'{'}</p>
          <p className="code-indent">purpose: <span className="code-green">{"'make it useful'"}</span>,</p>
          <p className="code-indent">details: <span className="code-green">{"'make them count'"}</span>,</p>
          <p className="code-indent">possibilities: <span className="code-peach">Infinity</span></p>
          <p>{'};'}</p>
          <p className="code-last"><span className="code-purple">build</span>(idea)<span className="code-cursor" /></p>
        </div>
        <div className="window-status"><span><i />All systems curious</span><span>UTF-8</span></div>
      </div>
      <div className="canvas-note"><Sparkle width="22" height="22" /><span>Small details.<br /><strong>Big difference.</strong></span></div>
      <div className="canvas-glyph">{'{ }'}</div>
      <div className="canvas-bottom"><span className="canvas-cross">+</span><span>DESIGN × ENGINEERING</span><span className="canvas-cross">+</span></div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" />{siteConfig.role}</p>
        <h1 id="hero-title">Thoughtful code.<br /><span>Useful products.</span></h1>
        <p className="hero-description">Exploring the space between thoughtful design and reliable engineering. One useful product at a time.</p>
        <div className="hero-actions"><a href="#work" className="button button-dark">Explore my work<ArrowRight width="18" height="18" /></a><a href="#about" className="button button-light">A little about me</a></div>
        <p className="hero-footnote"><span>↓</span> Always curious. Always building.</p>
      </div>
      {siteConfig.portrait ? <div className="hero-portrait"><Image {...siteConfig.portrait} alt={siteConfig.portrait.alt} preload sizes="(max-width: 767px) calc(100vw - 32px), 440px" /></div> : <BuilderCanvas />}
    </section>
  );
}
