import Image from 'next/image';
import { ArrowRight } from '@/components/layout/Icons';
import '../skills/skills.css';

export function Skills() {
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
              About my work
            </p>
            <h2 id="skills-title" data-reveal data-reveal-delay="1">
              More than <em>code.</em>
            </h2>
            <p className="skills-lede" data-reveal data-reveal-delay="2">
              My approach focuses on clean architecture, scalable solutions, and
              attention to detail — building reliable, maintainable products
              that deliver real value, perform exceptionally, and evolve with
              changing needs.
            </p>
            <a
              className="skills-cta"
              href="#contact"
              data-reveal
              data-reveal-delay="3"
            >
              LET’S TALK <ArrowRight width="25" height="25" />
            </a>
          </div>

          <div className="skills-art">
            <div
              className="skills-note"
              aria-hidden="true"
              data-reveal
              data-reveal-delay="3"
            >
              <span>
                Tools,
                <br />
                technologies
                <br />I use
              </span>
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
              alt="Layered technology tiles featuring React, TypeScript, Node.js, Vue, PostgreSQL, GitHub, Docker, OpenAI, Vite, Tailwind CSS and Linux."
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
