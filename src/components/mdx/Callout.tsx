import type { ReactNode } from 'react';

export function Callout({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <aside className="mdx-callout" data-reveal>
      {title ? <strong>{title}</strong> : null}
      {children}
    </aside>
  );
}
