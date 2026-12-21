// Keep the matching PDF.js worker on our own origin, outside Next 14's JS minifier.
import { copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
copyFileSync(
  require.resolve('pdfjs-dist/legacy/build/pdf.worker.min.mjs'),
  new URL('../public/pdf.worker.min.mjs', import.meta.url),
);
