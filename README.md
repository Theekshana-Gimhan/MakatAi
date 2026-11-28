# MakatAi: AI Agency in a Box

A guided marketing consultant for small and medium businesses. MakatAi walks a business owner through discovery, builds a growth strategy with Google Gemini, then helps produce the content and campaigns to carry it out.

## What it does

The app is a step-by-step wizard. Progress is saved in the browser, so a session can be resumed.

1. **Setup and analysis.** Business discovery, a digital presence audit, a competitor landscape, goal setting and an alignment check.
2. **The Strategist.** Turns the discovery answers into a structured growth strategy.
3. **Content Creator.** Drafts marketing content that matches the strategy.
4. **Campaign Wizard.** Plans ad campaigns.
5. **Analytics Dashboard.** Tracks how campaigns perform against the goals set earlier.

## Tech

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Motion
- **Backend:** Express server that calls Gemini with the `@google/genai` SDK, so the API key stays on the server and never reaches the browser
- **AI:** Google Gemini with structured JSON output

## Run locally

Requires Node.js 18 or later and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
npm install
cp .env.example .env    # then set GEMINI_API_KEY in .env
npm run dev             # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Project structure

```
server.ts              Express server and Gemini API routes
src/App.tsx            Wizard state and step routing
src/components/        One component per wizard step
src/types.ts           Shared types
```
