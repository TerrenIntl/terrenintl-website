"use client";

import { useState } from "react";

/** Copies the scope-of-work outline so it can be pasted into a tender or enquiry. */
export default function CopyScope({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access can be blocked; the text stays on screen to select by hand.
    }
  }

  return (
    <button type="button" className="button button-ink" onClick={copy}>
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
