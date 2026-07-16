import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2a2a2a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Image src="/logo.svg" alt="DocForge" width={20} height={20} className="shrink-0 dark:invert" />
            DocForge
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Free online tools for everyone. No sign-up required. Files are processed entirely in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
