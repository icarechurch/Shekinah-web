# Shekinah web

The public landing page for [Shekinah](https://github.com/icarechurch/Shekinah-web), an open-source presentation tool built to serve the local church.

## Development

```bash
npm install
npm run dev
```

The app runs on port `8443` by default. Set `PORT` to use another port.

## Checks

```bash
npm run build
npm run typecheck
npm run format
```

## Structure

- `src/routes/` contains the TanStack Start document and file-based routes.
- `src/features/landing/` contains the landing page composition, content, and sections.
- `src/components/` contains shared site chrome and icons.
- `public/` contains static assets used by the page.
