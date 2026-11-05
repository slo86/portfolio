import { initializeScrollReveal } from '../scroll-reveal';
import { initializeHeaderScroll } from './header-scroll';
import { restoreLocaleScroll } from './locale-scroll';
import { getBrowserBootstrapState } from './state';

restoreLocaleScroll();
const bootstrap = getBrowserBootstrapState();

const startHeader = () => {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header && !bootstrap.header)
    bootstrap.header = initializeHeaderScroll(header);
};
bootstrap.cancelHeaderBoot = () =>
  document.removeEventListener('DOMContentLoaded', startHeader);

// Content is visible by default if this optional bundle fails to load.
if (
  'IntersectionObserver' in window &&
  'animate' in Element.prototype &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  document.documentElement.classList.add('reveal-ready');
}
const startReveals = () => {
  bootstrap.revealCleanup = initializeScrollReveal();
};
document.addEventListener('DOMContentLoaded', startHeader, { once: true });
document.addEventListener('DOMContentLoaded', startReveals, { once: true });
bootstrap.revealCleanup = () =>
  document.removeEventListener('DOMContentLoaded', startReveals);
