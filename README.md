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

In Cloudflare **Workers & Pages**, choose **Create application** and import `lopezac/axellopez-dev` from GitHub. Select the Cloudflare account that owns `axellopez.dev` and use these Workers Builds settings.

| Setting | Value |
| --- | --- |
| Worker name | `axellopez-dev` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run check && npm run build` |
| Deploy command | `npx wrangler deploy` |

Cloudflare deploys updates pushed to `main`. Wrangler serves the build from `dist/` and declares the custom domain. The deploy identity needs permission to attach `axellopez.dev` to the Worker on the first deploy. An authenticated Wrangler session can also deploy with `npm run deploy`.
