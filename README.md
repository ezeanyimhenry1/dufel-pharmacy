# Dufel Pharmacy

Marketing website for **Dufel Pharmacy & Stores Ltd**, Ganaja Junction, Lokoja.

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

You can also preview the static files without Vite:

```bash
python3 -m http.server 5173
```

## Contact placeholders

Phone, WhatsApp, email, and hours live in `assets/js/site-config.js`. Replace the placeholder values when the real details are ready.

## Build

```bash
npm run build
npm run preview
```

## Deploy

Pushes to `main` upload the Vite `dist/` folder over FTPS via GitHub Actions.

Set these repository secrets:

- `FTP_SERVER`
- `FTP_USERNAME`
- `FTP_PASSWORD`
- `FTP_SERVER_DIR` (optional, defaults to `/`)

