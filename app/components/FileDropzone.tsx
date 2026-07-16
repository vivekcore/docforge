"use client";

import { useFileUpload } from "../tools/tool-client";

export default function FileDropzone({
  accept,
  label,
}: {
  accept: string;
  label: string;
}) {
  const { file, setFile, trigger, dropHandlers, FileInput } =
    useFileUpload(accept);

  return (
    <div
      {...dropHandlers}
      onClick={trigger}
      className="cursor-pointer rounded-xl border-2 border-dashed border-border-light bg-raised p-8 text-center transition-colors hover:border-accent-border"
    >
      <FileInput />
      {file ? (
        <div>
          <p className="text-sm font-medium text-accent">{file.name}</p>
          <p className="mt-1 text-xs text-text-muted">
            {(file.size / 1024).toFixed(1)} KB &middot; Click or drop to replace
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setFile(null);
            }}
            className="mt-2 text-xs text-error hover:underline"
          >
            Remove
          </button>
        </div>
      ) : (
        <div>
          <svg
            className="mx-auto mb-3 h-8 w-8 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
            />
          </svg>
          <p className="text-sm text-text-secondary">{label}</p>
          <p className="mt-1 text-xs text-text-muted">
            Click to browse or drag &amp; drop
          </p>
        </div>
      )}
    </div>
  );
}
