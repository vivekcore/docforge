# DocForge

18 browser tools for documents, text, images and developer tasks. Search by task, filter by category, or star tools to save them on this device. Press **Ctrl+K** or **⌘K** anywhere to switch tools.

## Run locally

Use Node 24 and npm. No API keys or database are needed.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Before opening a PR, run the following checks.

```sh
npm test
npm run lint
npm run build
```

## Working with files

- **PDF Studio** combines PDFs and photos. Drag pages or use the arrows, rotate, remove or undo edits. Photos are encoded as JPEG on white and fit A4, Letter or their original dimensions. The latest 30 edits are kept in memory until reset or navigation.
- **Split PDF** displays 12 previews at a time. Select thumbnails or type ranges such as `1-3, 7`. Export a combined PDF or a ZIP of individual pages. Overlapping ranges are deduplicated in source order.
- **DOCX to HTML · PDF to Text** keeps the existing `/tools/pdf-to-word` address. PDF extraction requires selectable text. Scans need OCR first.
- Files are processed in browser memory. Large archives, documents and images can exhaust available memory. The saved tools list stores only tool slugs under `docforge.favorites` in local storage.

## Contributing

Add the tool to `app/tools-data.ts` and create a route in `app/tools/<slug>`. Use the shared tool layout and metadata helpers. Keep file processing in client components and load large libraries on demand. PDF.js consumers share the local worker configuration in `app/tools/pdf.ts`.

For a browser smoke test, save a tool, reload, and open it from Saved. Use quick search to open Split PDF. With a three-page file, check that `1-4` blocks export and `1,3` produces two pages in the PDF and two single-page files in the ZIP. Repeat at phone width.
