# Axel Lopez's portfolio

This Astro site presents my professional experience, education, and personal projects. It is built as static assets for Cloudflare Workers at [axellopez.dev](https://axellopez.dev).

## Local development

Use Node.js 24 and start the development server with these commands.

```sh
npm ci
npm run dev
```

Open [the local palette preview](http://localhost:4321/palettes) to compare colors on the live portfolio and HTML samples of the CV and cover letter. Click a swatch to copy its hex code. The preview is available only in development. Selecting a palette leaves the files unchanged. To change the site and both PDFs, set `currentPalette` in `src/data/palettes.ts` and match the favicon in `public/favicon.svg`.

Check the project and preview the production build locally with Wrangler.

```sh
npm run check
npm run build
npm run preview
```

## Editing content

Edit `src/data/portfolio.ts`. The website uses `profile.summary` for the introduction and `experience.highlights` for short accounts of individual projects, each with a title and description. The one-page PDF uses `profile.resumeSummary` and `experience.bullets` and groups technologies by category in `skills`. Keep the examples free of customer data, internal screenshots and proprietary code.

Add projects to `personalProjects` with a title, description and resume bullets. Mention technologies in the descriptions and bullets where they explain the work. The website displays all projects and only shows links when you provide a `repository` or `demo` URL. Leave `resumePriority` unset for website-only projects. The PDF lists up to three projects with an explicit priority, highest first, in list order for ties. Run `npm run build` to regenerate both PDFs and build the site.

## Resume and cover letter

Edit the letter in `src/documents/cover-letter.ts`. Its introduction, employer, education and contact details come from `src/data/portfolio.ts`. Both documents share the header and fonts in `scripts/pdf.mjs` and use near-black text on white. Only links and dividers use the selected accent.

Run `npm run resume` to regenerate both files. The development server also regenerates them on startup and when the source data or generator changes. Commit both PDFs with their sources.

- `public/Axel_Lopez_Resume_CV.pdf` is the public resume. Cloudflare redirects the old `/resume.pdf` URL to it.
- `src/documents/Axel_Lopez_Cover_Letter.pdf` is versioned outside `public/`. Only `npm run dev` shows the cover letter link. The production build excludes the letter from `dist/`. Anyone with repository access can still read it.

Each generation uses PDF.js to extract each finished PDF locally before saving it. It checks the page count, text order, roles, dates, skills, project details, visible profile URLs, link targets, text bounds and spacing. A failed check stops the build. The checks measure readability for automated parsing. They cannot predict how a particular ATS will rank an application or verify that external URLs are online.

## Deployment

Cloudflare Workers Builds deploys [lopezac/portfolio](https://github.com/lopezac/portfolio) to [axellopez.dev](https://axellopez.dev) on every push to `main`. The existing Worker is named `axellopez-dev` to match `wrangler.jsonc`.

To review the GitHub connection, open **Workers & Pages → axellopez-dev → Settings → Builds** in Cloudflare.

| Setting | Value |
| --- | --- |
| Worker name | `axellopez-dev` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run check && npm run build` |
| Deploy command | `npx wrangler deploy` |

Wrangler serves the static files in `dist/` and manages the custom domain. To deploy manually with an authenticated Wrangler session, run `npm run deploy`.
