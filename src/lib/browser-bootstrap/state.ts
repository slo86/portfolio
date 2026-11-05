import type {
  HeaderScrollController,
  HeaderScrollState,
} from './header-scroll';

interface BrowserBootstrapState {
  header?: HeaderScrollController;
  cancelHeaderBoot?: () => void;
  revealCleanup?: () => void;
  restoredHeader?: HeaderScrollState;
  restoredHash?: string;
  restoringScroll?: boolean;
}

/** The only handoff between the early browser script and hydrated components. */
export function getBrowserBootstrapState(): BrowserBootstrapState {
  const browserWindow = window as Window & {
    __portfolioBootstrap?: BrowserBootstrapState;
  };
  return (browserWindow.__portfolioBootstrap ??= {});
}
