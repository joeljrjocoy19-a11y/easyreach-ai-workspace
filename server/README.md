# Secure AI API setup

## Architecture

The browser dashboard calls this backend:
- `POST /api/ai/chatgpt`
- `POST /api/ai/claude`
- `GET /health`

The backend keeps provider API keys in environment variables and calls the provider SDKs. **Never put API keys in React code, Vite variables, GitHub Pages files, prompts, or committed files.** Vite variables are public in the built website.

## Run locally

1. Install Node.js LTS.
2. In a terminal, open the repository's `server` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and add API keys locally. Do not upload `.env`.
5. Run `npm run dev`.
6. The API listens on `http://localhost:8787`; check `/health`.

## Deploy the API

GitHub Pages hosts the static dashboard only; it does not run this Node server. Deploy the `server` folder as a separate Node web service (for example, a supported Node hosting provider). Configure the environment variables in that host's private dashboard:
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `ALLOWED_ORIGINS` with the exact deployed dashboard origin(s)
- Optional model overrides

Set the frontend's `VITE_API_BASE_URL` to the deployed API origin in the frontend build environment, then rebuild/redeploy the dashboard. Do not set provider API keys as `VITE_*` variables.

## Safety and operating limits

- The API applies Helmet headers, CORS allowlisting, JSON size limits, and a basic per-IP rate limit.
- Provider errors are not returned verbatim to the browser; server logs avoid printing secrets or full prompts.
- AI responses are drafts. Human review and the project's client-approval gate remain mandatory.
- Only send client information that is necessary and that the client is authorized to share with the selected AI provider. Review provider data-use, retention and privacy terms before using real client data.
- This starter API does not yet include user login, per-user authorization, persistent audit logs, quotas/billing controls, or encrypted database storage. Do not expose it for sensitive or multi-user production use until those controls are implemented.
- Rotate any API key that is accidentally exposed. Do not paste keys into ChatGPT messages or GitHub issues.

## Model availability

Model identifiers are configurable because provider model availability can change. Confirm the current model ID and account access in the provider dashboard before deployment.
