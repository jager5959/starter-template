# Starter template

An empty web project: Vite, React and TypeScript, with tests and automatic checks already set up.
It holds only generic setup, with no code, styles or assets from any project.

Made before the event, with Claude Code, from the official Vite `react-ts` template.
Changes to that template: the example page, images and linter are gone; strict type checking,
Vitest, a GitHub Actions workflow and a pinned Node version are added.

## Start a new project

1. Copy the files into a new folder, without `.git`, `node_modules` and `dist`.
2. Change `name` in `package.json` and `<title>` in `index.html`.
3. Run `git init -b main`, then `npm install`, which also updates the name in `package-lock.json`.
4. Run `npm test` and `npm run dev`. The page should say "It works".
5. Commit, push to GitHub, and check that the CI run is green.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site that updates as you edit |
| `npm test` | Runs every test once |
| `npm run typecheck` | Checks the types |
| `npm run build` | Checks the types, then writes the site to `dist/` |
| `npm run preview` | Shows the built site locally |

## Deploy

Import the GitHub repository at https://vercel.com/new. Vercel recognises Vite, so no config file is
needed. After that, every push to `main` updates the live site.

## Dependencies

| Package | Why |
| --- | --- |
| `react`, `react-dom` | The interface; the only packages in the finished site |
| `vite`, `@vitejs/plugin-react` | Local server and build |
| `typescript`, `@types/*` | Type checking |
| `vitest` | Tests |
