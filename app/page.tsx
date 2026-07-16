import Link from "next/link";
import { tools, categories, categoryIcons } from "./tools-data";

function ToolCard({ tool }: { tool: (typeof tools)[number] }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2a2a2a] p-6 transition-all hover:shadow-lg hover:-translate-y-0.5 hover:border-gray-300 dark:hover:border-gray-700"
    >
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} text-white dark:text-[#111111] shadow-sm`}
        dangerouslySetInnerHTML={{ __html: tool.icon }}
      />
      <h3 className="mb-1.5 text-base font-semibold text-gray-900 dark:text-gray-100">
        {tool.name}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {tool.description}
      </p>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-gradient-to-b from-white to-[#f6f6f6] dark:from-[#111111] dark:to-[#111111]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-800 bg-[#f6f6f6] dark:bg-[#2a2a2a] px-4 py-1.5 text-xs font-medium text-gray-900 dark:text-gray-100">
              20+ free tools at your fingertips
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Your All-in-One{" "}
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent">
                Online Toolkit
              </span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Convert, compress, merge, split, and transform your files — all in your browser, free, with no uploads required.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 dark:text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                100% Browser-Based
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                Files Never Leave Your Device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg className="h-4 w-4 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.5A11.25 11.25 0 003.75 9.75v6.75a2.25 2.25 0 002.25 2.25h3.75" /></svg>
                No Sign-Up Required
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#tools"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-gray-100 px-5 py-2.5 text-sm font-semibold text-white dark:text-[#111111] shadow-sm transition-all hover:bg-gray-700 dark:hover:bg-gray-300 hover:shadow-md"
              >
                Explore Tools
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {categories.map((category) => {
          const categoryTools = tools.filter((t) => t.category === category);
          if (categoryTools.length === 0) return null;
          return (
            <div key={category} className="mb-14 last:mb-0">
              <div className="mb-6 flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                  dangerouslySetInnerHTML={{ __html: categoryIcons[category] }}
                />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{category}</h2>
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

      <section className="border-t border-gray-200 dark:border-gray-800 bg-gradient-to-b from-[#f6f6f6] to-white dark:from-[#111111] dark:to-[#111111]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Your Privacy & Security Matter
            </h2>
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              We built DocForge differently. Unlike other online tool sites, every file you process stays on your computer.
            </p>
          </div>

          <div className="mx-auto max-w-5xl grid gap-6 sm:grid-cols-2">
            {[
              {
                title: "100% Browser-Based Processing",
                desc: "Every tool runs entirely in your browser using JavaScript. There are no backend servers processing your files — ever.",
                icon: `<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"/></svg>`,
              },
              {
                title: "Zero Uploads, Zero Storage",
                desc: "When you use a tool, no data is sent over the network. There are no servers storing your documents, images, or text.",
                icon: `<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/></svg>`,
              },
              {
                title: "No Tracking or Analytics",
                desc: "We don't track what you convert or process. No analytics scripts, no cookies, no data collection. Your activity is completely private.",
                icon: `<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"/></svg>`,
              },
              {
                title: "Open & Transparent",
                desc: "All tools use well-known open-source libraries. Nothing is hidden. Your files are processed by trusted code running right in your browser tab.",
                icon: `<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"/></svg>`,
              },
            ].map((feature) => (
              <div key={feature.title} className="flex gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2a2a2a] p-6">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  dangerouslySetInnerHTML={{ __html: feature.icon }}
                />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{feature.title}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#2a2a2a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Why DocForge?
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              { title: "100% Free", desc: "No hidden charges, no premium tiers, no credit card needed. All tools are completely free to use forever." },
              { title: "Privacy First", desc: "Your files never leave your device. Everything runs in your browser. No uploads, no servers, no data collection." },
              { title: "No Sign-up", desc: "Start using any tool instantly with zero friction. No accounts, no emails, no passwords, no hassle." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-[#f6f6f6] dark:bg-[#111111] p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
