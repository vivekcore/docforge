"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { tools, matchesTool } from "../tools-data";

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const results = tools.filter((t) => matchesTool(t, query));

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  useEffect(() => {
    dialog.current?.querySelector("[aria-current=true]")?.scrollIntoView({ block: "nearest" });
  }, [index, query]);

  return (
    <dialog
      ref={dialog}
      aria-label="Quick search"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="mx-auto mt-[12vh] w-[92%] max-w-lg rounded-2xl bg-raised text-text-primary shadow-xl backdrop:bg-black/50"
    >
      <div className="p-4">
        <div className="flex gap-3 border-b border-border-light pb-4">
          <input
            autoFocus
            aria-label="Search all tools"
            value={query}
            placeholder="Search all tools…"
            className="min-w-0 flex-1 px-2"
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (!results.length) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
              } else if (e.key === "Enter") {
                router.push("/tools/" + results[index].slug);
                onClose();
              }
            }}
          />
          <button onClick={onClose} className="rounded border border-border p-2 text-xs">
            Esc
          </button>
        </div>
        <div className="mt-2 max-h-[50dvh] overflow-auto">
          {results.map((t, i) => (
            <Link
              key={t.slug}
              href={"/tools/" + t.slug}
              onClick={onClose}
              aria-current={i === index}
              className="flex justify-between gap-2 rounded-lg p-3 text-sm hover:bg-hover aria-[current=true]:bg-accent-subtle"
            >
              {t.name}
              <span className="text-xs text-text-muted">{t.category}</span>
            </Link>
          ))}
          {!results.length && <p className="p-3">No matching tools.</p>}
        </div>
      </div>
    </dialog>
  );
}
