# Learnly — AI Learning Assistant

Learnly is a responsive learning platform with a vanilla JavaScript frontend and a Node.js 24 backend. The backend provides private accounts, secure sessions, SQLite persistence, source extraction, course progress, and an optional server-side OpenAI-compatible AI service.

## Run locally

1. Install Node.js 24 or newer.
2. Run `npm ci`.
3. Copy `.env.example` to `.env` and set values as needed.
4. Run `npm start` and open `http://127.0.0.1:8000`.
5. Create an account. Passwords must be at least 12 characters.

The built-in Computer Networks demo works without an AI key. Progress and sources are stored in `.data/learnly.sqlite`. The server binds to localhost by default.

## Turn on AI

Set `AI_BASE_URL`, `AI_MODEL`, and, for hosted providers, `AI_API_KEY` in the server environment. `AI_BASE_URL` is the OpenAI-compatible API root, such as a hosted `/v1` endpoint or a local Ollama-compatible endpoint. Restart the server after changing configuration. Keys stay on the server.

When AI is configured, source analysis, source-grounded quizzes, and tutor responses use that provider. Source text is sent to the configured provider for those requests. Without a provider, source outlines and quizzes use the local, transparent fallback.

## Run in a container

Build and run with a persistent volume for `/var/lib/learnly`. Set `AI_*` variables as deployment secrets, and place the app behind a TLS reverse proxy. The container binds to `0.0.0.0`, uses secure cookies, and exposes a health endpoint at `/api/health`.

This SQLite setup is for a single application instance with durable disk. Use managed PostgreSQL and a shared rate-limit store before running multiple replicas. Back up the database volume and test restore procedures.

## Sources and privacy

- TXT, Markdown, PDF, and DOCX uploads have no application-level size cap. Files are streamed from the browser as binary and extracted on the server; extraction and database work still depend on available memory, temporary capacity, and disk space. Original binary files are not retained. Scanned PDFs without a text layer need OCR before upload.
- Paste or upload a source to create a chapter-wise path. Explicit chapter and unit headings define chapter boundaries; section headings stay inside the complete chapter lesson. A source with no chapter headings becomes one full-chapter lesson. Quizzes offer 25, 30, 40, or 50 questions at Easy, Medium, or Hard difficulty. A configured AI provider creates source-grounded questions; the local fallback builds practice prompts from extracted chapter statements.
- Web search opens education-focused results in a new browser tab; it does not crawl websites or import web page text.
- Each account can access only its own state and source records. SQLite stores source text in the application data volume; protect that volume with host-level encryption, access controls, and backups.

## Deployment hardening still needed for a public service

This repository provides an end-to-end single-instance app, but a public launch still needs deployment-specific operations: verified email and password recovery, privacy/terms pages, retention and deletion policy, encrypted backups, monitoring, and a managed database/rate-limit service if scaled. Registration can be closed with `ALLOW_SIGNUP=false` after account setup. Configure TLS before setting `COOKIE_SECURE=true`.

## Checks

- `npm run check` — syntax checks for server and frontend modules.
- `npm audit` — dependency advisory check.
- `npm start` — local server and manual end-to-end workflow.

## Project map

- `index.html`, `css/` — application shell and responsive interface
- `js/app.js` — views, course flow, and user interactions
- `js/api.js`, `js/auth.js`, `js/progress.js` — API, account UI, and remote state
- `js/sources.js`, `js/learning.js`, `js/quiz.js` — course material, lessons, and quiz engine
- `server/index.js` — HTTP API, authentication, sessions, SQLite, uploads, and static serving
- `server/ai.js` — provider configuration, task-specific instructions, and response parsing
- `Dockerfile`, `.env.example` — container and configuration starting points
