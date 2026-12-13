# Chishtiya Academy — Refactored Project

## Folder structure

```text
chishtiya-academy-refactored/
├── public/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── assets/
├── server.js
├── vercel.json
├── .env.example
└── package.json
```

The frontend lives in `public/` because Vercel serves static files from that
directory. The Express server serves the same directory locally, so local
development and production use identical paths.

## Run the website locally

1. Copy `.env.example` to `.env` and fill in your values.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open:

   - Homepage: `http://localhost:3000/`
   - App route: `http://localhost:3000/app`
   - Health check: `http://localhost:3000/api/health`

## Environment variables

Set these locally in `.env` and in **Vercel → Project → Settings →
Environment Variables**:

| Variable | Required | Description |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | Yes (for AI chat) | OpenRouter API key. Server-side only. |
| `OPENROUTER_MODEL` | No | Model ID, default `openai/gpt-4o`. |
| `SITE_NAME` | No | Site name sent in OpenRouter headers. |
| `SITE_URL` | No | Public site URL sent in OpenRouter headers. |
| `PORT` | No | Local development port, default `3000`. |

The API key is read only inside `server.js`. It is never included in
`index.html` or `js/app.js`, and `.env` is excluded from Git.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add the environment variables above in the Vercel project settings.
4. Deploy. Vercel detects `server.js` as an Express app and serves `public/`
   as static assets.

`vercel.json` maps `/app` (and `/app/*`) to `index.html` without touching
`/api/*`, so API requests are never intercepted by the frontend route.

## Routes

- `/` — homepage.
- `/app` — same single-page application as `/` (intended app route).
- `/api/health` — health response.
- `/api/chat` — OpenRouter AI chat endpoint (server-side key required).

## Where to edit

- `public/index.html` — page shell, header, navigation, footer and assistant layout.
- `public/css/style.css` — all design, responsive layout and theme colours.
- `public/js/app.js` — page content, courses, navigation, forms, search, FAQ,
  theme switch and assistant.
- `public/assets/` — place your own images and other local assets here.
- `server.js` — Express server, static hosting and OpenRouter API.

## Change the website colours

At the top of `public/css/style.css`, edit the variables inside `:root`:

```css
--bg: #080d1b;
--surface: #101a2e;
--primary: #f7d477;
--accent: #55c7ff;
--purple: #9874ff;
--text: #f8faff;
```

The admission and contact forms are demo-only. They do not send data to a server.
The robot assistant uses the secure `/api/chat` backend.
