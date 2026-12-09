# bt-salahdine-2.com
this is my personal website

## Salah Eddine — Personal Website V2

Arabic-first multilingual personal portfolio and digital archive built with Astro and static output for GitHub Pages.

## Features

- Arabic, French, and English routes with RTL/LTR direction, language links, page metadata, canonical URLs, hreflang links, structured Person data, and social metadata.
- Projects, education, experience, teaching, travel, national service, GitHub, journal, timeline, contact, and static search sections.
- Dark/light theme, responsive navigation, reduced-motion support, keyboard-friendly controls, and semantic HTML.
- Legacy project URLs and CV paths retained, with original HTML and assets preserved in the repository and under `public/legacy/`.
- Project and journal Markdown entries are rendered into static listing and detail pages; additional content collections have validation schemas for future sections.
- No private API token is used in the browser. The GitHub section uses a public metadata snapshot in `src/data/github-repos.json`.

## Local development

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Run `npm run build` to type-check and generate the static website in `dist/`, then `npm run preview` to inspect the build locally.

## Adding content

See [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md) and `CONTENT_TODO.md`. Content schemas live in `src/content.config.ts`; Markdown files are stored under `src/content/`. Translations awaiting review are listed in `TRANSLATION_REVIEW.md`.

## Legacy paths

The site keeps `/`, `/en/`, `/en/index.html`, both `/project/*.html` pages, their `/en/project/*.html` equivalents, and both `/cv/*.pdf` paths. Original source pages and files are not deleted. The project page demos are described as illustrative, not as measured field data. Unverified solar efficiency/savings claims have not been copied into V2.

## GitHub Pages deployment

`astro.config.mjs` sets `site` to `https://salah-eddine-program.github.io` and `base` to `/bt-salahdine.com`. `.github/workflows/deploy.yml` runs on pushes to `main` only. Work on `v2-development` does not trigger deployment.

When V2 is approved for publishing, merge the development branch into `main` and select **GitHub Actions** as the Pages source in the repository Settings. This branch does not change Pages settings or deploy the V2 site.
