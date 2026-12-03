# Tech CV Builder

Landing page plus a full CV builder: pick a professional template, fill details, refine with AI, download an A4 PDF.

## Routes

- `/` — marketing landing with **Available Templates**
- `/builder` — editor / live preview / PDF export (`?template=` preselects a design)

## Features

- Ten professional layouts selectable from the landing page or builder sidebar
- Live A4 preview and page-color tints
- **Edit** / **Reset** / **Done** / **Refine with AI** on form fields (never in the PDF)
- Optional `GEMINI_API_KEY` for Google Gemini (recommended); otherwise a free public model + local fallback
- Draft autosaves in the browser

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

Optional:

```bash
export GEMINI_API_KEY=your_key_from_aistudio.google.com
```

Get a free key from [Google AI Studio](https://aistudio.google.com/apikey).

## Deploy on Vercel

```bash
npx vercel --prod
```

Add `GEMINI_API_KEY` in the Vercel project Environment Variables for reliable Gemini refine.

## Privacy

Drafts stay in your browser. Refine requests send only the single field text to the model provider so it can suggest a rewrite. The PDF is generated client-side from the preview.
