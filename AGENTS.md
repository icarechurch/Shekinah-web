# Shekinah web

TanStack Start + React + Vite + Tailwind CSS site for the Shekinah project.

## Development Server

A Vite development server may already be running on `$PORT` (default 8443). Start it with `npm run dev` when needed.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/routes/__root.tsx` - TanStack Start document shell and global metadata
- `src/routes/index.tsx` - Home route
- `src/App.tsx` - Small application composition boundary
- `src/features/landing/` - Landing page sections and content
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `src/router.tsx` - TanStack Router configuration
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with the TanStack Start and React plugins
- `.mise.toml` - Toolchain version for Node.js

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the CSS import in `src/index.css`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`.

`src/routes/__root.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.
