import { siteConfig } from '@/content/site';
import { ArrowUpRight, Sparkle } from '@/components/layout/Icons';

export function Contact() {
  return <section id="contact" aria-labelledby="contact-title" className="contact-section"><div className="contact-decoration" aria-hidden="true"><Sparkle width="100" height="100" /></div><div><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><h2 id="contact-title">Something in mind?<br /><span>Let’s build it well.</span></h2><p>{siteConfig.email ? 'Ideas, opportunities, or just a hello — my inbox is open.' : 'A place for new ideas and good conversations. Contact details coming soon.'}</p></div><div className="contact-actions">{siteConfig.email ? <a className="button button-dark" href={`mailto:${siteConfig.email}`}>Say hello<ArrowUpRight width="18" height="18" /></a> : <a className="button button-dark" href="#work">Explore the work<ArrowUpRight width="18" height="18" /></a>}{siteConfig.socialLinks.length ? <div className="social-links">{siteConfig.socialLinks.map((link) => <a href={link.href} key={link.href}>{link.label}<ArrowUpRight width="14" height="14" /></a>)}</div> : null}</div></section>;
}
