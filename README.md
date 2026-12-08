# Treppmann Studio

Shared Astro source for two bilingual public sites:

- `studio.treppmann.design`: workflow digitization and internal tools studio
- `treppmann.de`: Tobias Treppmann's AI product and transformation leadership profile

- German: `/`
- English: `/en/`
- Static Astro build deployed through GitHub Pages

The personal site uses German at `/` and English at `/en/`. Build it with
`npm run build:personal`; `npm run sync:personal` rebuilds it and synchronizes
the sibling `treppmann-de` deployment repository.

Articles on the personal site are listed in `src-personal/articles.ts` (title,
description, date, URL). The article pages read their metadata from there, and
the RSS feeds `/rss.xml` (German) and `/en/rss.xml` (English) are built from
it with the full article text. Add an entry when an article is published.

The selected work was led by Tobias Treppmann across employed, contract and
independent consulting roles. Company names describe the context of the work;
they are not presented as a Treppmann Studio client list.
