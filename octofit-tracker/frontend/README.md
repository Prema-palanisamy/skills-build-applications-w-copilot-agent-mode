# OctoFit Tracker Frontend

## Environment setup

Define `VITE_CODESPACE_NAME` for Codespaces API access in `.env.local`:

```bash
VITE_CODESPACE_NAME=your-codespace-name
```

When `VITE_CODESPACE_NAME` is set, the frontend targets:

`https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/`

When it is not set, the frontend safely falls back to:

`http://localhost:8000/api/[component]/`

## Run

```bash
npm install --prefix octofit-tracker/frontend
npm run dev --prefix octofit-tracker/frontend
```
