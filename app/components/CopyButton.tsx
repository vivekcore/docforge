"use client";

import { useCopy } from "../tools/tool-client";

export default function CopyButton({ text }: { text: string }) {
  const { copied, copy } = useCopy();

  return (
    <button
      onClick={() => copy(text)}
      className="rounded-md border border-border-light bg-raised px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent-border hover:text-accent"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
