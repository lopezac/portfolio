import { execFileSync } from 'node:child_process';
import { relative } from 'node:path';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://axellopez.dev',
  integrations: [{
    name: 'local-documents',
    hooks: {
      'astro:config:setup'({ command, injectRoute, updateConfig }) {
        if (command !== 'dev') return;
        injectRoute({ pattern: '/palettes', entrypoint: './src/preview/Palettes.astro' });
        const pattern = '/Axel_Lopez_Cover_Letter.pdf';
        injectRoute({ pattern, entrypoint: './src/documents/preview.ts' });
        updateConfig({ redirects: { [`/documents${pattern}`]: pattern } });
      },
      'astro:server:setup'({ server, logger }) {
        // Run Node afresh so each edit reloads the shared TypeScript data.
        function generateDocuments() {
          try {
            execFileSync(process.execPath, ['scripts/documents.mjs'], { stdio: 'inherit' });
          } catch {
            logger.error('PDF generation failed. See the error above.');
          }
        }

        generateDocuments();
        let timer;
        server.watcher.on('change', path => {
          const file = relative(process.cwd(), path).replaceAll('\\', '/');
          if (file.startsWith('src/data/') || file === 'src/documents/cover-letter.ts' || file.startsWith('scripts/')) {
            clearTimeout(timer);
            timer = setTimeout(generateDocuments, 150);
          }
        });
      },
    },
  }],
});
