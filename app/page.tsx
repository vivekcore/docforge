import Link from "next/link";
import { tools, categories, categoryIcons } from "./tools-data";
import ToolCard from "./components/ToolCard";
import SearchBar from "./components/SearchBar";

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden border-b border-border-light">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.06),_transparent_70%)]" />
        <div className="relative tool-container py-24 sm:py-32">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-subtle px-4 py-1.5 text-xs font-medium text-accent backdrop-blur-sm">
              {tools.length} free browser-based tools
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text-primary leading-tight">
              Developer Tools,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
                Right in Your Browser
              </span>
            </h1>
            <p className="mt-5 text-sm text-text-secondary max-w-lg mx-auto leading-relaxed">
              Convert, format, compress, and transform your data — all locally, no uploads, no servers, 100% free.
            </p>

            <div className="mt-10 max-w-sm mx-auto">
              <SearchBar />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Runs in Browser
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                Files Stay on Device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.5A11.25 11.25 0 003.75 9.75v6.75a2.25 2.25 0 002.25 2.25h3.75" /></svg>
                No Sign-Up
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="tool-container py-20 sm:py-28">
        {categories.map((category) => {
          const categoryTools = tools.filter((t) => t.category === category);
          if (categoryTools.length === 0) return null;
          return (
            <div key={category} className="mb-16 last:mb-0">
              <div className="mb-6 flex items-center gap-3">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-subtle text-accent"
                  dangerouslySetInnerHTML={{ __html: categoryIcons[category] }}
                />
                <h2 className="text-base font-semibold text-text-primary">{category}</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {categoryTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="border-t border-border-light bg-raised">
        <div className="tool-container py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              Your Privacy & Security Matter
            </h2>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              We built DocForge differently. Every file you process stays on your computer.
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid gap-5 sm:grid-cols-2">
            {[
              {
                title: "100% Browser-Based",
                desc: "Every tool runs entirely in your browser using JavaScript. No backend servers process your files.",
                icon: `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"/></svg>`,
              },
              {
                title: "Zero Uploads, Zero Storage",
                desc: "No data is sent over the network. There are no servers storing your documents or text.",
                icon: `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>`,
              },
              {
                title: "No Tracking",
                desc: "No analytics scripts, no cookies, no data collection. Your activity is completely private.",
                icon: `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg>`,
              },
              {
                title: "Open & Transparent",
                desc: "All tools use well-known open-source libraries. Your files are processed by trusted code in your browser tab.",
                icon: `<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"/></svg>`,
              },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4 rounded-xl border border-border-light bg-base p-5 transition-colors hover:border-border">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent"
                  dangerouslySetInnerHTML={{ __html: feature.icon }}
                />
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">{feature.title}</h3>
                  <p className="mt-1 text-xs text-text-secondary leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-light bg-base">
        <div className="tool-container py-20 sm:py-28 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
            Why DocForge?
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3 max-w-4xl mx-auto">
            {[
              { title: "100% Free", desc: "No hidden charges, no premium tiers. All tools are completely free to use forever." },
              { title: "Privacy First", desc: "Your files never leave your device. Everything runs in your browser. No uploads, no servers." },
              { title: "No Sign-up", desc: "Start using any tool instantly with zero friction. No accounts, no emails, no passwords." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border-light bg-raised p-6 transition-all hover:border-border">
                <h3 className="text-sm font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-xs text-text-secondary leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
