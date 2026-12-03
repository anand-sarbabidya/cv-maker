# Tech CV Builder

Landing page plus a full CV builder: pick a professional template, fill details, refine with AI, download an A4 PDF.

## Routes

- `/` — marketing landing with **Available Templates**
- `/builder` — editor / live preview / PDF export (`?template=` preselects a design)

## Features

- Ten professional layouts selectable from the landing page or builder sidebar
- Live A4 preview and page-color tints
- **Edit** / **Reset** / **Done** / **Refine with AI** on form fields (never in the PDF)
- Optional `GROQ_API_KEY` for Groq Llama; otherwise a free public model + local fallback
- Draft autosaves in the browser

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

Optional:

```bash
export GROQ_API_KEY=your_free_key_from_console.groq.com
```

## Deploy on Vercel

```bash
npx vercel --prod
```

Add `GROQ_API_KEY` in the Vercel project Environment Variables if you want Groq instead of the default free provider.

## Privacy

Drafts stay in your browser. Refine requests send only the single field text to the model provider so it can suggest a rewrite. The PDF is generated client-side from the preview.
