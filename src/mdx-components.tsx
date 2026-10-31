import type { ComponentPropsWithoutRef } from 'react';
import type { MDXComponents } from 'mdx/types';
import { Figure } from '@/components/mdx/Figure';
import { Callout } from '@/components/mdx/Callout';

function RevealParagraph(props: ComponentPropsWithoutRef<'p'>) {
  return <p {...props} data-reveal data-reveal-delay="1" />;
}

function RevealHeading(props: ComponentPropsWithoutRef<'h3'>) {
  return <h3 {...props} data-reveal />;
}

function RevealList(props: ComponentPropsWithoutRef<'ul'>) {
  return <ul {...props} data-reveal data-reveal-delay="1" />;
}

const components: MDXComponents = {
  p: RevealParagraph,
  h3: RevealHeading,
  ul: RevealList,
  Figure,
  Callout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
