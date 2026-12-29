import { tools } from "../tools-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Free Online Tools",
  description:
    `Browse all ${tools.length} free online developer tools. Convert HTML to Markdown, merge and split PDFs, compress ZIP files, format JSON, generate QR codes, and more — all in your browser.`,
  openGraph: {
    title: "All Free Online Tools | DocForge",
    description:
      `Browse all ${tools.length} free online developer tools. All processing happens in your browser — nothing leaves your device.`,
  },
};

import Toolbox from "../components/Toolbox";

export default function ToolsPage() {
  return (
    <div className="tool-container">
      <h1 className="my-9 text-4xl font-bold tracking-tight">All tools</h1>
      <Toolbox />
    </div>
  );
}
