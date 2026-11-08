'use client';

import { useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';

/** Emit parser-executed scripts only in the initial server document. */
export function BrowserScripts() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return (
      <>
        {/* Restore scroll and the header before the body can paint. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/scripts/locale-scroll.js" />
        <script src="/scripts/portfolio-bootstrap.js" defer />
      </>
    );
  });
  return null;
}
