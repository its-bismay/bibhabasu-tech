# Bibhabasu Bismay Kumar Naik — Portfolio

Personal portfolio website for **Bibhabasu Bismay Kumar Naik** (`bibhabasu.tech`), built with React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Vite.

## Overview

- **Hero & Live Stats** — Intro, social links (GitHub, LinkedIn, Instagram, Moctale), direct PDF resume viewer, and a live `GitHub Active Days` counter fetched for the current year.
- **01. Project Index** — Filterable project list with cursor-following preview plates and slide-over engineering briefs covering problem, approach, stack, and live/demo links:
  - **Sketcher** (`Next.js`, `JavaScript`, `React`, `AI Agents`)
  - **Support Agent** (`FastAPI`, `LangGraph`, `React`, `pgvector`, `Jev`, `Gemini`)
  - **Voice PDF Agent** (`Python`, `Streamlit`, `Sarvam AI`, `Gemini`, `PyPDF`)
  - **LeetCode Stats API** (`Python`, `FastAPI`, `httpx`, `Pydantic`)
- **02. Open Source** — Live GitHub contribution heatmap paired with a filterable pull-request ledger (`foliojs/png.js`, `foliojs/pdfkit`, `Innoreva-2k21/Official_Website`).
- **03. Hackathons** — Expandable hackathon log (`HackHorizon AJU 2.0`, `Agentic Premier League · GDG Ranchi`, `Pravardhan 2025`) with keyword highlights and LinkedIn post links.
- **04. Academics** — B.Tech in Electrical Engineering (NIT Jamshedpur, 2023–2027) and Class XII (Saraswati Vidya Mandir Residential, Cuttack).
- **05. Origin Story** — Scroll-linked 4-chapter coding timeline (2023–2026), plus curated cinema picks and a contact modal.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide React

## Updating Content

- **Resume PDF:** Replace [`public/resume/resume.pdf`](public/resume/resume.pdf) with your updated PDF.
- **Profile Photo:** Replace [`public/profile.jpg`](public/profile.jpg).
- **Portfolio Data:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) for projects, open-source PRs, hackathons, academics, story chapters, and social links.

## Local Development

**Prerequisites:** Node.js 20+

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

### Scripts

- `npm run dev` — Start the Vite dev server on port `3000`
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript typechecking (`tsc --noEmit`)
