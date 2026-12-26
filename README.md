# pportfolio

Personal portfolio site built with [Next.js](https://nextjs.org) (App Router), React and TypeScript. The site itself contains no copy: all text (bio, projects, resume) lives in the sibling repo [`pportfolio-content`](../pportfolio-content) as YAML files.

## Pages

- `/` — hero, project cards and project details
- `/resume` — printable resume (with a print button)

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

| Script          | Purpose                    |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm start`     | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Content

Content is loaded by [`src/lib/content.ts`](src/lib/content.ts), which reads `site.yml`, `projects.yml` and `resume.yml` in one of two ways:

1. **Local dev (default):** from the sibling folder `../pportfolio-content`. Clone both repos side by side:
   ```
   pportfolio/
   pportfolio-content/
   ```
2. **Remote:** if `CONTENT_BASE_URL` is set, files are fetched over HTTP and revalidated at most every 5 minutes, so content edits go live without a redeploy.
   ```
   CONTENT_BASE_URL=https://raw.githubusercontent.com/<user>/pportfolio-content/main
   ```

## Environment variables

Create `.env.local` (git-ignored):

| Variable               | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `CONTENT_BASE_URL`     | Optional. Base URL of the raw content repo (see above).      |
| `NEXT_PUBLIC_DEMO_URL` | URL of the live demo app, e.g. `http://localhost:3001`.      |

## Project structure

```
src/
  app/          routes, layout, global styles (/, /resume)
  components/   UI components with CSS modules
  lib/          content loader
  types/        TypeScript types for site, project and resume data
public/         static assets (project screenshots)
```

## Related

- [`pportfolio-content`](../pportfolio-content) — the YAML content this site renders
