import Image from "next/image";
import Link from "next/link";
import SearchBar from "./components/SearchBar";

export default function Header() {
  return (
    <header className="border-b border-border-light bg-raised">
      <div className="tool-container flex h-17 items-center gap-5">
        <Link href="/" className="mr-auto flex items-center gap-2 text-xl font-bold tracking-tight">
          <Image src="/mark.svg" width={33} height={33} alt="" />
          DocForge
        </Link>
        <Link href="/tools" className="text-sm font-medium hover:text-accent">
          All tools
        </Link>
        <SearchBar />
      </div>
    </header>
  );
}
