"use client";

import { useState, useRef, useCallback } from "react";

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  }, []);
  return { copied, copy };
}

export function useFileUpload(accept: string, onSelect?: (file: File) => void) {
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const trigger = () => inputRef.current?.click();

  function select(next: File) { setFile(next); onSelect?.(next); }
  const dropHandlers = {
    role: "button", tabIndex: 0,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(); }
    },
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); e.currentTarget.classList.add("border-gray-900", "bg-gray-100/50", "dark:bg-gray-800/30", "dark:border-gray-100"); },
    onDragLeave: (e: React.DragEvent) => { e.currentTarget.classList.remove("border-gray-900", "bg-gray-100/50", "dark:bg-gray-800/30", "dark:border-gray-100"); },
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      e.currentTarget.classList.remove("border-gray-900", "bg-gray-100/50", "dark:bg-gray-800/30", "dark:border-gray-100");
      const f = e.dataTransfer.files[0];
      if (f) select(f);
    },
  };

  return {
    file,
    setFile,
    inputRef,
    trigger,
    dropHandlers,
    FileInput: () => (
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => e.target.files?.[0] && select(e.target.files[0])}
      />
    ),
  };
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export function LoadingDots() {
  return <span className="inline-flex gap-0.5"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" style={{ animationDelay: "0ms" }} /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" style={{ animationDelay: "150ms" }} /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" style={{ animationDelay: "300ms" }} /></span>;
}
