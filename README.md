# Axel Lopez's portfolio

This Astro site presents my professional experience, education, and personal projects. It is built as static assets for Cloudflare Workers at [axellopez.dev](https://axellopez.dev).

## Local development

Use Node.js 24 and start the development server with these commands.

```sh
npm ci
npm run dev
```

Check the project and preview the production build locally with Wrangler.

```sh
npm run check
npm run build
npm run preview
```

## Editing content

Edit `src/data/portfolio.ts`. The website uses `profile.summary` for the introduction and `experience.highlights` for short accounts of individual projects, each with a title and description. The one-page PDF uses `profile.resumeSummary` and `experience.bullets` and groups technologies by category in `skills`. Keep the examples free of customer data, internal screenshots and proprietary code.

Add projects to `personalProjects` with a title, description, technologies and resume bullets. The website displays all projects and only shows links when you provide a `repository` or `demo` URL. The PDF lists up to three projects by descending `resumePriority` (default 0), in list order for ties. Run `npm run build` to regenerate the site and PDF together.

## Resume checks

Run `npm run resume` to regenerate the public PDF. Each generation uses PDF.js to extract the finished PDF locally before saving it. It checks the page count, text order, roles, dates, skills, project details, visible profile URLs, link targets, text bounds and spacing. A failed check stops the build. The checks measure readability for automated parsing. They cannot predict how a particular ATS will rank an application or verify that external URLs are online.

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
