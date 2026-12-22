import { mkdir, rm, writeFile } from 'node:fs/promises';

const out = new URL('../personal-dist/', import.meta.url);
await mkdir(out, { recursive: true });
await rm(new URL('images/work/', out), { recursive: true, force: true });
await writeFile(new URL('CNAME', out), 'treppmann.de\n');
await writeFile(new URL('.nojekyll', out), '');
await writeFile(new URL('robots.txt', out), 'User-agent: *\nAllow: /\n\nSitemap: https://treppmann.de/sitemap.xml\n');
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://treppmann.de/</loc></url>
  <url><loc>https://treppmann.de/en/</loc></url>
  <url><loc>https://treppmann.de/impressum/</loc></url>
  <url><loc>https://treppmann.de/datenschutz/</loc></url>
  <url><loc>https://treppmann.de/en/privacy/</loc></url>
  <url><loc>https://treppmann.de/gekauft-ist-nicht-eingefuehrt/</loc></url>
  <url><loc>https://treppmann.de/ki-check/</loc></url>
  <url><loc>https://treppmann.de/en/ai-check/</loc></url>
  <url><loc>https://treppmann.de/rechner/</loc></url>
  <url><loc>https://treppmann.de/en/calculator/</loc></url>
  <url><loc>https://treppmann.de/en/report/</loc></url>
  <url><loc>https://treppmann.de/warum-ki-projekte-scheitern/</loc></url>
  <url><loc>https://treppmann.de/en/why-ai-projects-fail/</loc></url>
  <url><loc>https://treppmann.de/beispiele/ki-assistent-zuschauerservice/</loc></url>
  <url><loc>https://treppmann.de/beispiele/produktentwicklung-mit-ki/</loc></url>
  <url><loc>https://treppmann.de/beispiele/ki-onboarding-ninox/</loc></url>
  <url><loc>https://treppmann.de/beispiele/spendenbriefe-mit-ki/</loc></url>
  <url><loc>https://treppmann.de/en/case-studies/ai-assistant-viewer-services/</loc></url>
  <url><loc>https://treppmann.de/en/case-studies/building-in-house-with-ai/</loc></url>
  <url><loc>https://treppmann.de/en/case-studies/ninox-ai-onboarding/</loc></url>
  <url><loc>https://treppmann.de/en/case-studies/fundraising-letters-with-ai/</loc></url>
</urlset>
`);
