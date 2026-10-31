import Image from 'next/image';
import { ArrowUpRight } from '@/components/layout/Icons';
import { siteConfig } from '@/content/site';
import type { ContactLinkKind } from '@/types/content';
import '../contact/contact.css';

function ContactIcon({ kind }: { kind: ContactLinkKind }) {
  if (kind === 'telegram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="m3.7 10.5 16.8-6.3-3 15.4-5.2-4-3 2.9.5-5.1 7.9-6.1-10 4.1Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'email') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="3.5"
          y="5.5"
          width="17"
          height="13"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="m4.5 7 7.5 6 7.5-6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (kind === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M20.1 11.6a8.1 8.1 0 0 1-11.9 7.2L4 20l1.2-4a8.1 8.1 0 1 1 14.9-4.4Z"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 7.9c.4 2.9 2.2 4.8 5.1 5.9l1.2-1.4 2.1 1c-.3 1.5-1.3 2.5-2.8 2.6-3.9-.5-7-3.5-7.6-7.4.1-1.1.8-1.8 2-2.1l1 2-1 1.4"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.1 7.3a14 14 0 0 1 9.8 0c1.6 2.4 2.5 5.1 2.6 8-1.3 1.5-2.9 2.4-4.6 3l-1.1-1.6a9 9 0 0 0 1.7-.8 8.2 8.2 0 0 1-7 0c.5.3 1.1.6 1.7.8l-1.1 1.6a11.7 11.7 0 0 1-4.6-3c.1-2.9 1-5.6 2.6-8Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="12.4" r="1" fill="currentColor" />
      <circle cx="14.8" cy="12.4" r="1" fill="currentColor" />
    </svg>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="contact-section"
      data-hash-section
    >
      <Image
        className="contact-image"
        src="/images/contact-coast.webp"
        alt=""
        fill
        sizes="100vw"
      />
      <div className="contact-shade" aria-hidden="true" />

      <div className="contact-inner">
        <header className="contact-copy">
          <p className="contact-kicker" data-reveal>
            <span aria-hidden="true" />
            Contact
          </p>
          <h2
            id="contact-title"
            aria-label="Let's build something great."
            data-reveal
            data-reveal-delay="1"
          >
            Let&apos;s build
            <em>something great.</em>
          </h2>
          <p className="contact-intro" data-reveal data-reveal-delay="2">
            Have an interesting project, opportunity, or just want to say hello?
            I&apos;d love to hear about it.
          </p>
        </header>

        <ul className="contact-list" aria-label="Contact options">
          {siteConfig.contactLinks.map((link, index) => (
            <li
              key={link.label}
              data-reveal
              data-reveal-delay={String(index + 1)}
            >
              <a className="contact-link" href={link.href}>
                <span className="contact-link-icon">
                  <ContactIcon kind={link.kind} />
                </span>
                <span className="contact-link-copy">
                  <strong>{link.label}</strong>
                  <span>{link.value}</span>
                </span>
                <ArrowUpRight className="contact-link-arrow" />
              </a>
            </li>
          ))}
        </ul>

        <p className="contact-note" data-reveal>
          Good things start
          <br /> with a conversation.
        </p>
      </div>
    </section>
  );
}
