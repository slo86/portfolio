import type { ReactNode } from 'react';

export function Callout({ children, title }: { children: ReactNode; title?: string }) {
  return <aside className="mdx-callout">{title ? <strong>{title}</strong> : null}{children}</aside>;
}
