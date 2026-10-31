import { ArrowRight } from '@/components/layout/Icons';
import '../approach/approach.css';

function UnderstandIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M17.5 31.5h13M19.5 37h9M18.5 27.5c-3.4-2-5.5-5.7-5.5-9.6C13 11.3 18.1 6 24.5 6S36 11.3 36 17.9c0 3.9-2.1 7.6-5.5 9.6-1.3.8-2 2.2-2 3.7h-8c0-1.5-.7-2.9-2-3.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="m24 5.5 15 8.7v17.4l-15 8.7-15-8.7V14.2l15-8.7Zm0 17.4 15-8.7M24 22.9 9 14.2M24 22.9v17.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ImproveIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="m7 34 11.5-12 8 7L41 13.5M32.5 13.5H41V22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CollaborateIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M16.5 23a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm15-2a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM5.5 39v-3.5c0-5 4.3-8.5 11-8.5s11 3.5 11 8.5V39h-22Zm22-10.5a15 15 0 0 1 4-.5c6 0 10 3.2 10 7.8V39h-10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const approachSteps = [
  {
    title: 'Understand',
    description: 'Start with the problem and find the right path forward.',
    Icon: UnderstandIcon,
  },
  {
    title: 'Build',
    description: 'Create clear, maintainable solutions with modern tools.',
    Icon: BuildIcon,
  },
  {
    title: 'Improve',
    description: 'Measure, refine and scale what works.',
    Icon: ImproveIcon,
  },
  {
    title: 'Collaborate',
    description:
      'Work openly, share context and make better decisions together.',
    Icon: CollaborateIcon,
  },
] as const;

export function Approach() {
  return (
    <section
      id="about"
      aria-labelledby="approach-title"
      className="approach-section"
      data-hash-section
    >
      <div className="approach-inner">
        <header className="approach-heading">
          <div className="approach-heading-main">
            <p className="approach-kicker" data-reveal>
              <span aria-hidden="true" />
              Approach
            </p>
            <h2 id="approach-title" data-reveal data-reveal-delay="1">
              From idea
              <br /> to <em>impact.</em>
            </h2>
          </div>
          <p className="approach-intro" data-reveal data-reveal-delay="2">
            I care about the full picture — product, performance, scalability
            and user experience. I enjoy turning complex problems into clear,
            dependable experiences.
          </p>
          <a
            className="approach-cta"
            href="#contact"
            data-reveal
            data-reveal-delay="3"
          >
            Let&apos;s talk <ArrowRight width="24" height="24" />
          </a>
        </header>

        <ol className="approach-steps">
          {approachSteps.map(({ title, description, Icon }, index) => (
            <li
              className="approach-step"
              key={title}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <div className="approach-step-top">
                <span className="approach-step-icon">
                  <Icon />
                </span>
                <span className="approach-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
