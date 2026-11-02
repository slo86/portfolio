import Image from 'next/image';
import { ArrowRight } from '@/components/layout/Icons';
import type { Dictionary } from '@/content/i18n';
import '../skills/skills.css';

export function Skills({ messages }: { messages: Dictionary['skills'] }) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-block skills-section"
      data-hash-section
    >
      <div className="skills-shell">
        <div className="skills-feature">
          <div className="skills-intro">
            <p className="skills-kicker" data-reveal>
              <span aria-hidden="true" />
              {messages.kicker}
            </p>
            <h2 id="skills-title" data-reveal data-reveal-delay="1">
              {messages.title} <em>{messages.accent}</em>
            </h2>
            <p className="skills-lede" data-reveal data-reveal-delay="2">
              {messages.description}
            </p>
            <a
              className="skills-cta"
              href="#contact"
              data-reveal
              data-reveal-delay="3"
            >
              {messages.cta} <ArrowRight width="25" height="25" />
            </a>
          </div>

          <div className="skills-art">
            <div
              className="skills-note"
              aria-hidden="true"
              data-reveal
              data-reveal-delay="3"
            >
              <span>{messages.note}</span>
              <svg viewBox="0 0 70 70" fill="none">
                <path
                  d="M10 5c4 26 16 39 44 41m0 0-13-10m13 10-11 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <Image
              src="/images/skills-mosaic-reference-v3.png"
              alt={messages.imageAlt}
              width={1446}
              height={1088}
              sizes="(max-width: 680px) 120vw, (max-width: 1100px) 54vw, 58vw"
              loading="eager"
              className="skill-mosaic-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
