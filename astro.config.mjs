import { execFileSync } from 'node:child_process';
import { relative } from 'node:path';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://axellopez.dev',
  integrations: [{
    name: 'local-documents',
    hooks: {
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
          if (file === 'src/data/portfolio.ts' || file === 'documents/cover-letter.ts' || file.startsWith('scripts/')) {
            clearTimeout(timer);
            timer = setTimeout(generateDocuments, 150);
          }
        });
      },
    },
  }],
});
