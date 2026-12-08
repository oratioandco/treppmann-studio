// Published articles on treppmann.de. Single source for each article's title,
// description and date: the article page reads its metadata from here, and the
// RSS feeds (/rss.xml for German, /en/rss.xml for English) list these entries.
// Add an entry only when the article is published; drafts stay out.

export type ArticleLocale = 'de' | 'en';

export interface Article {
  locale: ArticleLocale;
  /** Absolute canonical URL; also the feed item's guid. */
  url: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD) of first publication. */
  datePublished: string;
  /** Loads the article page so the feed can render its full text. */
  page: () => Promise<{ default: unknown }>;
}

export const site = 'https://treppmann.de';

export const articles = {
  gekauftIstNichtEingefuehrt: {
    locale: 'de',
    url: `${site}/gekauft-ist-nicht-eingefuehrt/`,
    title: 'Gekauft ist nicht eingeführt',
    description: 'Mehr als die Hälfte der deutschen Unternehmen nutzt KI, kaum eines schöpft sie aus. Was aktuelle Studien und 187 Podcastfolgen darüber zeigen, warum das selten an der Technik liegt.',
    datePublished: '2026-10-17',
    page: () => import('./pages/gekauft-ist-nicht-eingefuehrt/index.astro'),
  },
  boughtIsNotAdopted: {
    locale: 'en',
    url: `${site}/en/report/`,
    title: 'Bought is not adopted',
    description: 'More than half of German companies use AI, hardly any get much out of it. An English summary of my report: what current studies and 187 podcast episodes show about why this is rarely about the technology.',
    datePublished: '2026-10-19',
    page: () => import('./pages/en/report/index.astro'),
  },
} satisfies Record<string, Article>;

export const feeds: Record<ArticleLocale, { path: string; title: string; description: string; language: string; home: string }> = {
  de: {
    path: '/rss.xml',
    title: 'Tobias Treppmann – KI-Transformation',
    description: 'Artikel und Reports von Tobias Treppmann zur Einführung von KI in Unternehmen.',
    language: 'de-DE',
    home: `${site}/`,
  },
  en: {
    path: '/en/rss.xml',
    title: 'Tobias Treppmann – AI Transformation',
    description: 'Articles and reports by Tobias Treppmann on bringing AI into companies.',
    language: 'en',
    home: `${site}/en/`,
  },
};

/** `<link rel="alternate">` entries for the page head, current language first. */
export function feedLinks(locale: ArticleLocale) {
  const order: ArticleLocale[] = locale === 'de' ? ['de', 'en'] : ['en', 'de'];
  return order.map((l) => ({ href: `${site}${feeds[l].path}`, title: feeds[l].title }));
}

export function articlesFor(locale: ArticleLocale): Article[] {
  return (Object.values(articles) as Article[])
    .filter((a) => a.locale === locale)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}
