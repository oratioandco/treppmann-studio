import rss from '@astrojs/rss';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { articlesFor, feeds, site, type Article, type ArticleLocale } from './articles';

// Renders the article page at build time and keeps the <article> body as the
// feed item's full content, so the feed never duplicates the article text.
async function fullContent(container: AstroContainer, article: Article): Promise<string> {
  const { default: Page } = await article.page();
  const html = await container.renderToString(Page as Parameters<AstroContainer['renderToString']>[0]);
  const match = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/);
  if (!match) throw new Error(`No <article> element in ${article.url}`);
  return match[1]
    .replace(/<script\b[\s\S]*?<\/script>/g, '')
    .replace(/<style\b[\s\S]*?<\/style>/g, '')
    // Sign-up form for the PDF: not article content, and forms do not work in feed readers.
    .replace(/<aside class="report-gate"[\s\S]*?<\/aside>/g, '')
    .replace(/\s(?:data-astro-[\w-]+|data-reveal)(?:="[^"]*")?/g, '')
    // Feed readers resolve links against the feed, not the page: make them absolute.
    .replace(/(\s(?:href|src))="#/g, `$1="${article.url}#`)
    .replace(/(\s(?:href|src))="\/(?!\/)/g, `$1="${site}/`)
    .trim();
}

export async function buildFeed(locale: ArticleLocale) {
  const feed = feeds[locale];
  const container = await AstroContainer.create();
  const items = await Promise.all(
    articlesFor(locale).map(async (article) => ({
      title: article.title,
      link: article.url,
      pubDate: new Date(`${article.datePublished}T00:00:00Z`),
      description: article.description,
      content: await fullContent(container, article),
      author: 'tobias@treppmann.de (Tobias Treppmann)',
    })),
  );
  return rss({
    title: feed.title,
    description: feed.description,
    site: feed.home,
    items,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: [
      `<language>${feed.language}</language>`,
      `<atom:link href="${site}${feed.path}" rel="self" type="application/rss+xml"/>`,
    ].join(''),
    trailingSlash: true,
  });
}
