# Bingo

Random Number Bingo — a small single-page app that generates shuffled
number groups and reveals the next number one at a time. Groups are
stored locally in IndexedDB.

## Tech stack

- React 19 + Vite 8
- MUI 9 + Emotion
- notistack for notifications
- IndexedDB through a small native wrapper (`src/db.js`)
- Vitest + Testing Library for tests

## Getting started

```sh
npm ci
npm start
```

The dev server listens on port 3001: http://localhost:3001/bingo/

## Scripts

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm start`            | Run the Vite dev server on port 3001      |
| `npm run dev`          | Alias for `npm start`                     |
| `npm run build`        | Build the production bundle to `dist/`    |
| `npm run preview`      | Preview the production build on port 3001 |
| `npm run lint`         | Run ESLint                                |
| `npm run format`       | Format the codebase with Prettier         |
| `npm run format:check` | Check formatting without writing          |
| `npm test`             | Run the test suite once                   |
| `npm run test:watch`   | Run tests in watch mode                   |
| `npm run deploy`       | Build and publish `dist/` to GitHub Pages |

## Deployment

`npm run deploy` publishes the production build from `dist/` to GitHub
Pages via the `gh-pages` package. The `base` set in `vite.config.js`
(`/bingo/`) must match the repository name for the site to load correctly.

Pushes and pull requests to `master` run the CI workflow (lint, format
check, tests, build) and CodeQL analysis.
