"use client";

import { useRef, useState } from "react";
import { compile, readFile, type Sheet } from "./document";
import { filename, move, type Paper } from "./model";

const control =
  "rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-hover disabled:opacity-40";
const action =
  "flex min-h-10 flex-1 items-center justify-center rounded-md text-xl hover:bg-accent-subtle disabled:opacity-25";

export default function Studio() {
  const input = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const [pages, setPages] = useState<Sheet[]>([]);
  const [past, setPast] = useState<Sheet[][]>([]);
  const [future, setFuture] = useState<Sheet[][]>([]);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [paper, setPaper] = useState<Paper>("A4");
  const [name, setName] = useState("document");
  const [over, setOver] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  function edit(next: Sheet[]) {
    if (next === pages) return;
    setPast([...past.slice(-29), pages]);
    setFuture([]);
    setPages(next);
    setError("");
  }

  async function add(files: File[]) {
    if (!files.length || busy) return;
    const added: Sheet[] = [];
    const failed: string[] = [];
    for (const file of files) {
      setBusy("Adding " + file.name);
      try {
        const entries = await readFile(file, setBusy);
        for (const entry of entries) added.push({ ...entry, id: nextId.current++ });
      } catch {
        failed.push(file.name);
      }
    }
    if (added.length) edit([...pages, ...added]);
    setError(
      failed.length
        ? "Could not read " +
            failed.join(", ") +
            ". Use unlocked PDFs, JPG, PNG or WebP files. Review the pages before downloading."
        : "",
    );
    setBusy("");
  }

  async function download() {
    setBusy("Building your PDF…");
    setError("");
    try {
      const blob = await compile(pages, paper);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = filename(name);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      setError(
        "Could not build this PDF. Try removing locked documents or reducing the number of large images.",
      );
    } finally {
      setBusy("");
    }
  }

  function clear() {
    setPast([]);
    setFuture([]);
    setPages([]);
    setError("");
    setName("document");
    setPaper("A4");
  }

  return (
    <>
      <div inert={!!busy} className="space-y-5">
        <input
          type="file"
          multiple
          hidden
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          ref={input}
          onChange={(e) => {
            const files = Array.from(e.currentTarget.files ?? []);
            e.currentTarget.value = "";
            void add(files);
          }}
        />
        <button
          onClick={() => input.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void add(Array.from(e.dataTransfer.files));
          }}
          className={
            "flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed hover:border-accent " +
            (dragging ? "bg-accent-subtle border-accent" : "bg-base border-border") +
            (pages.length ? " p-4" : " px-4 py-12")
          }
        >
          {!pages.length && (
            <svg
              width="100"
              height="76"
              viewBox="0 0 100 76"
              aria-hidden="true"
              stroke="#173e32"
              strokeWidth="2"
              fill="none"
              strokeLinejoin="round"
            >
              <g transform="rotate(-12 38 42)">
                <rect x="12" y="12" width="46" height="55" rx="5" fill="#ffbf9f" />
                <path d="M20 24h28M20 32h19M20 40h24" />
              </g>
              <g transform="rotate(9 63 36)">
                <rect x="38" y="7" width="46" height="55" rx="5" fill="#e0d4ff" />
                <circle cx="68" cy="21" r="6" fill="white" />
                <path d="m44 51 12-22 9 14 6-7 8 15Z" fill="white" />
              </g>
              <circle cx="80" cy="56" r="14" fill="#def68f" />
              <path d="M73 56h14M80 49v14" />
            </svg>
          )}
          <span className="font-semibold text-accent">
            {pages.length ? "+ Add more files" : "Drop files here or choose files"}
          </span>
          {!pages.length && (
            <span className="text-sm text-text-secondary">
              PDF, JPG, PNG and WebP · Mix files in any order
            </span>
          )}
        </button>
        {(pages.length > 0 || past.length > 0 || future.length > 0) && (
          <div className="flex flex-wrap items-center gap-2">
            <strong className="mr-auto">
              {pages.length} {pages.length === 1 ? "page" : "pages"}
            </strong>
            <button
              className={control}
              disabled={!past.length}
              onClick={() => {
                setFuture([...future, pages]);
                setPages(past[past.length - 1]);
                setPast(past.slice(0, -1));
              }}
            >
              Undo
            </button>
            <button
              className={control}
              disabled={!future.length}
              onClick={() => {
                setPast([...past, pages]);
                setPages(future[future.length - 1]);
                setFuture(future.slice(0, -1));
              }}
            >
              Redo
            </button>
            <button
              className={control}
              onClick={() => {
                if (window.confirm("Clear all files and edit history?")) clear();
              }}
            >
              Reset
            </button>
          </div>
        )}
        {pages.length > 0 && (
          <>
            <p className="text-sm text-text-secondary">
              Drag pages, use the arrows or type a new position in a numbered box.
            </p>
            <ol className="grid grid-cols-1 gap-3 min-[410px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {pages.map((page, i) => (
                <li
                  key={page.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("application/x-docforge-page", String(i));
                    e.dataTransfer.effectAllowed = "move";
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(i);
                  }}
                  onDragEnd={() => setOver(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setOver(null);
                    const from = e.dataTransfer.getData("application/x-docforge-page");
                    if (/^\d+$/.test(from)) edit(move(pages, Number(from), i));
                    else void add(Array.from(e.dataTransfer.files));
                  }}
                  className={
                    "min-w-0 cursor-grab rounded-xl border bg-raised p-2 " +
                    (over === i ? "border-accent ring-2 ring-accent" : "border-border-light")
                  }
                >
                  <div className="flex items-center gap-2 px-1 pb-2 text-xs">
                    <input
                      key={i}
                      aria-label={"Position of page " + (i + 1)}
                      title="Enter a page position and press Enter"
                      type="number"
                      min={1}
                      max={pages.length}
                      defaultValue={i + 1}
                      className="w-14 shrink-0 rounded bg-accent-subtle px-2 py-1 font-semibold text-accent"
                      onKeyDown={(e) => {
                        if (e.key === "Escape") e.currentTarget.value = String(i + 1);
                        if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
                      }}
                      onBlur={(e) => {
                        const to = e.currentTarget.valueAsNumber - 1;
                        e.currentTarget.value = String(i + 1);
                        if (Number.isInteger(to)) edit(move(pages, i, to));
                      }}
                    />
                    <span className="truncate" title={page.file.name}>
                      {page.file.name}
                    </span>
                    {page.kind === "pdf" && (
                      <span className="ml-auto shrink-0 text-text-muted">p. {page.index + 1}</span>
                    )}
                  </div>
                  <div className="flex h-44 items-center justify-center rounded-lg bg-base">
                    <div
                      role="img"
                      aria-label={"Preview of page " + (i + 1)}
                      className="aspect-square h-full max-w-full bg-contain bg-center bg-no-repeat transition-transform"
                      style={{
                        backgroundImage: "url(" + page.thumbnail + ")",
                        transform: "rotate(" + page.rotation + "deg)",
                      }}
                    />
                  </div>
                  <div className="mt-2 flex">
                    <button
                      title="Move earlier"
                      aria-label={"Move page " + (i + 1) + " earlier"}
                      disabled={!i}
                      className={action}
                      onClick={() => edit(move(pages, i, i - 1))}
                    >
                      ←
                    </button>
                    <button
                      title="Move later"
                      aria-label={"Move page " + (i + 1) + " later"}
                      disabled={i === pages.length - 1}
                      className={action}
                      onClick={() => edit(move(pages, i, i + 1))}
                    >
                      →
                    </button>
                    <button
                      title="Rotate clockwise"
                      aria-label={"Rotate page " + (i + 1)}
                      className={action}
                      onClick={() =>
                        edit(
                          pages.map((p) =>
                            p === page ? { ...p, rotation: (p.rotation + 90) % 360 } : p,
                          ),
                        )
                      }
                    >
                      ↻
                    </button>
                    <button
                      title="Remove"
                      aria-label={"Remove page " + (i + 1)}
                      className={action + " text-error"}
                      onClick={() => edit(pages.filter((p) => p !== page))}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap items-end gap-4 rounded-xl bg-base p-4">
              <label className="min-w-0 grow text-sm">
                File name
                <input
                  className="mt-2 block w-full rounded-lg border border-border bg-raised p-2"
                  value={name}
                  maxLength={100}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              {pages.some((p) => p.kind === "photo") && (
                <label className="text-sm">
                  Photo paper size
                  <select
                    className="mt-2 block rounded-lg border border-border bg-raised p-2"
                    value={paper}
                    onChange={(e) => setPaper(e.target.value as Paper)}
                  >
                    <option>A4</option>
                    <option>Letter</option>
                    <option value="Photo">Fit to photo</option>
                  </select>
                </label>
              )}
              <button
                onClick={download}
                className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Download PDF
              </button>
            </div>
          </>
        )}
      </div>
      <p
        role="status"
        className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-xl bg-accent p-4 text-center text-sm text-white shadow-lg empty:hidden break-all"
      >
        {busy}
      </p>
      {error && (
        <p
          role="alert"
          className="sticky bottom-3 mt-4 rounded-lg border border-error bg-raised p-3 text-sm text-error break-all"
        >
          {error}
        </p>
      )}
    </>
  );
}
