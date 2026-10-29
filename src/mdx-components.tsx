import type { MDXComponents } from 'mdx/types';
import { Figure } from '@/components/mdx/Figure';
import { Callout } from '@/components/mdx/Callout';

const components: MDXComponents = { Figure, Callout };

export function useMDXComponents(): MDXComponents {
  return components;
}
