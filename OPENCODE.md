## Prompt

You are redesigning the complete UI/UX of my website, which is an all-in-one collection of browser-based tools e.g. "JSON formatter, image compressor, unit converter, QR generator, word counter".

**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS

### Step 0 — Audit first, don't guess

Before writing any code:

1. Map the current folder structure, routing, and how each tool page is built (shared layout? one-off components?).
2. Identify which parts are shared (nav, footer, tool-card grid) vs. tool-specific.
3. List current SEO gaps: check for `metadata`/`generateMetadata` usage, `sitemap.xml`, `robots.txt`, canonical tags, JSON-LD, alt text, heading structure.
4. Report back a short plan before touching design — confirm the component inventory and routing plan with me if anything is ambiguous.

### Design direction — dark, developer-tool aesthetic

- Dark-first theme (near-black background, not pure `#000`), high-contrast text, restrained neon/accent color (pick ONE accent — e.g. terminal green, cyan, or amber — not multiple competing accents).
- Monospace or semi-mono type for code/data-y elements (tool outputs, labels, badges); a clean sans for body copy/headings.
- Subtle grid/scanline/noise texture or terminal-window framing is welcome, but keep it restrained — no gratuous gradients or glassmorphism.
- Consistent "card" pattern for each tool with clear iconography, and a command-palette-style search (`Cmd/Ctrl+K`) to jump to any tool instantly — this is a strong pattern for dev-tool sites.
- Design one real, reusable design system (color tokens, spacing scale, type scale, component variants) rather than one-off styles per tool page. Build it in [Tailwind config / CSS variables] so it's consistent everywhere.
- Fully responsive: tool inputs/outputs must remain usable on mobile (no cramped textareas, no horizontal scroll traps).
- Meet WCAG AA contrast even in dark mode; visible focus states; keyboard-navigable command palette and forms.

### UX structure

- Homepage: clear value prop, prominent search, tools grouped by category, most-used/trending tools surfaced.
- Each tool gets its own indexable route (e.g. `/tools/json-formatter`) — never hide tools behind client-only state or a single SPA shell with no routing.
- Consistent per-tool page layout: H1 with tool name, 1–2 line description, the tool itself, then a short "how it works" / FAQ section below the fold (this also feeds SEO).
- Breadcrumbs and related-tools links at the bottom of each tool page for internal linking.
- Keep tool logic/computation untouched — this is a UI/UX and structural pass, not a rewrite of the underlying tool functionality, unless a bug blocks the redesign.

### SEO requirements (this is a primary goal — traffic depends on it)

- Use the App Router `generateMetadata` per route: unique `title`, `description`, canonical URL, Open Graph + Twitter card images for every tool page — no shared generic metadata across pages.
- Add JSON-LD structured data (`SoftwareApplication` or `WebApplication` schema) per tool page.
- Generate `sitemap.xml` and `robots.txt` dynamically (via `next-sitemap` or the App Router's built-in `sitemap.ts`), including every tool route.
- Semantic HTML throughout: one `<h1>` per page, logical heading hierarchy, `<nav>`, `<main>`, `<footer>` landmarks.
- Add real, unique on-page copy per tool (what it does, how to use it, common use cases) — thin/duplicate content across tool pages hurts rankings.
- Optimize Core Web Vitals: use `next/image` for all images, lazy-load below-the-fold content, avoid layout shift (reserve space for dynamic tool outputs), minimize client JS shipped to pages that don't need it (prefer Server Components where the tool allows).
- Internal linking: related-tools blocks, category pages, and a footer sitemap of all tools.
- Descriptive, keyword-relevant URL slugs (`/tools/json-formatter`, not `/tools/tool3`).
- Alt text on every meaningful image/icon.

### Process

1. Propose the design system + component inventory first (tokens, key shared components) — show me before mass-applying it.
2. Refactor shared layout/nav/footer/search first.
3. Roll the new tool-page template out to one tool as a reference implementation, get my sign-off, then apply it across the rest.
4. Add the SEO layer (metadata, sitemap, structured data) alongside the template rollout, not as an afterthought.
5. Don't break existing tool functionality — run/check each tool after migrating it.
6. At the end, give me a summary of what changed and a checklist of any manual steps left (e.g. generating OG images, submitting sitemap to Search Console).

[Optional: paste 2–3 reference sites/screenshots you like the aesthetic of, and mention any must-keep branding — logo, name, existing color you want to preserve.]

---

### Before you paste this

Fill in:

- Your actual tool list/categories
- Styling approach (Tailwind vs CSS Modules vs other) and any UI library already in use
- Your single accent color choice, if you already have one in mind
- Any reference sites for the "look"
