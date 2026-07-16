"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import SearchBar from "./components/SearchBar";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "All Tools" },
];

export default function Header() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", true);
  }, []);

  return (
      <header className="sticky top-0 z-50 border-b border-border-light bg-base/80 backdrop-blur-lg">
      <div className="tool-container">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <Image src="/logo.png" alt="DocForge" width={26} height={26} className="shrink-0 rounded-lg" priority />
            <span className="text-sm font-bold tracking-tight text-text-primary group-hover:text-accent transition-colors">
              DocForge
            </span>
          </Link>

          <div className="flex-1 max-w-xs hidden sm:block">
            <SearchBar />
          </div>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  pathname === link.href
                    ? "bg-accent-subtle text-accent"
                    : "text-text-secondary hover:text-text-primary hover:bg-hover"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => {
                const el = document.querySelector("[data-search-trigger]") as HTMLButtonElement;
                el?.click();
              }}
              className="rounded-lg p-2 text-text-muted hover:text-text-primary hover:bg-hover transition-colors sm:hidden"
              aria-label="Search tools"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
