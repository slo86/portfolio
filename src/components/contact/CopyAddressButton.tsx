'use client';

import { useEffect, useRef, useState } from 'react';

interface CopyAddressButtonProps {
  value: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="8"
        y="8"
        width="11"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5 12.5 4.2 4.2L19 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyAddressButton({
  value,
  copyLabel,
  copiedLabel,
  failedLabel,
}: CopyAddressButtonProps) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const mounted = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function copyAddress() {
    setFailed(false);
    setCopied(false);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(value);
      if (!mounted.current) return;
      setCopied(true);

      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }

      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      if (!mounted.current) return;
      setCopied(false);
      setFailed(true);
    }
  }

  const label = copied ? copiedLabel : copyLabel;

  return (
    <button
      className="contact-copy-button"
      type="button"
      onClick={copyAddress}
      aria-label={`${label}: ${value}`}
      title={label}
      data-copied={copied || undefined}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span className={failed ? 'contact-copy-error' : 'sr-only'} role="status">
        {failed ? failedLabel : copied ? `${copiedLabel}: ${value}` : ''}
      </span>
    </button>
  );
}
