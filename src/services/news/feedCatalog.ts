/**
 * The publisher feeds SwissSig reads from.
 *
 * These exist because the NewsAPI developer plan allows only 100 requests per 24 hours,
 * which a handful of readers exhaust in minutes — after which the feed simply stopped
 * loading. Publisher RSS is unmetered and is the channel publishers themselves offer for
 * headline syndication, so it can carry the feed on its own and keep paging indefinitely.
 *
 * Every URL here was reachable and returning items when added. A feed that later dies
 * degrades to an empty page rather than an error (see rssProvider), so a dead entry
 * costs breadth, never availability.
 */

export interface FeedSource {
  /** Publisher name shown on the card. Taken from here rather than the feed's own
   *  <title>, which is often decorated ("BBC News - World"). */
  publisher: string;
  url: string;
  /** Canonical SwissSig categories this source feeds. */
  categories: NewsTopic[];
  /** ISO-3166-1 alpha-2 codes this source counts as local coverage for. */
  countries?: string[];
}

/**
 * Categories the product actually distinguishes. The old chip list mapped Markets,
 * Economy and Money all onto NewsAPI's single "business" value, so three chips returned
 * identical stories; these are the divisions the sources can genuinely support.
 */
export type NewsTopic = "top" | "business" | "technology" | "crypto" | "world" | "science";

export const NEWS_TOPICS: NewsTopic[] = ["top", "business", "technology", "crypto", "world", "science"];

export function isNewsTopic(value: string): value is NewsTopic {
  return (NEWS_TOPICS as string[]).includes(value);
}

/** NewsAPI only understands its own fixed category list; several topics collapse. */
export function newsApiCategoryFor(topic: NewsTopic): string | undefined {
  switch (topic) {
    case "business":
      return "business";
    case "technology":
    case "crypto":
      return "technology";
    case "science":
      return "science";
    case "world":
    case "top":
      return "general";
  }
}

/** Extra `everything` search terms used to separate topics NewsAPI lumps together. */
export function newsApiQueryFor(topic: NewsTopic): string | undefined {
  return topic === "crypto" ? "crypto OR bitcoin OR ethereum" : undefined;
}

export const FEED_SOURCES: FeedSource[] = [
  // ---- World and general news -------------------------------------------------
  { publisher: "BBC News", url: "https://feeds.bbci.co.uk/news/rss.xml", categories: ["top"] },
  { publisher: "BBC News", url: "https://feeds.bbci.co.uk/news/world/rss.xml", categories: ["top", "world"] },
  { publisher: "The Guardian", url: "https://www.theguardian.com/world/rss", categories: ["top", "world"] },
  { publisher: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", categories: ["top", "world"] },
  { publisher: "NPR", url: "https://feeds.npr.org/1001/rss.xml", categories: ["top"], countries: ["us"] },
  { publisher: "Sky News", url: "https://feeds.skynews.com/feeds/rss/world.xml", categories: ["world"], countries: ["gb"] },
  { publisher: "Deutsche Welle", url: "https://rss.dw.com/rdf/rss-en-world", categories: ["world"], countries: ["de"] },
  { publisher: "France 24", url: "https://www.france24.com/en/rss", categories: ["world"], countries: ["fr"] },
  { publisher: "CBC News", url: "https://www.cbc.ca/webfeed/rss/rss-world", categories: ["world"], countries: ["ca"] },
  { publisher: "ABC News (AU)", url: "https://www.abc.net.au/news/feed/51120/rss.xml", categories: ["world"], countries: ["au"] },
  { publisher: "CBS News", url: "https://www.cbsnews.com/latest/rss/world", categories: ["world"], countries: ["us"] },
  { publisher: "ABC News", url: "https://abcnews.go.com/abcnews/internationalheadlines", categories: ["world"], countries: ["us"] },
  { publisher: "Fox News", url: "https://moxie.foxnews.com/google-publisher/world.xml", categories: ["world"], countries: ["us"] },

  // ---- Business and markets ---------------------------------------------------
  { publisher: "CNBC", url: "https://www.cnbc.com/id/100003114/device/rss/rss.html", categories: ["top", "business"] },
  { publisher: "BBC Business", url: "https://feeds.bbci.co.uk/news/business/rss.xml", categories: ["business"] },
  { publisher: "The Guardian", url: "https://www.theguardian.com/uk/business/rss", categories: ["business"] },
  { publisher: "The Wall Street Journal", url: "https://feeds.a.dj.com/rss/RSSMarketsMain.xml", categories: ["business"] },
  { publisher: "Financial Times", url: "https://www.ft.com/rss/home", categories: ["business"] },
  { publisher: "MarketWatch", url: "https://feeds.content.dowjones.io/public/rss/mw_topstories", categories: ["business"] },
  { publisher: "Yahoo Finance", url: "https://finance.yahoo.com/news/rssindex", categories: ["business"] },
  { publisher: "Business Insider", url: "https://markets.businessinsider.com/rss/news", categories: ["business"] },

  // ---- Technology -------------------------------------------------------------
  { publisher: "The Verge", url: "https://www.theverge.com/rss/index.xml", categories: ["technology"] },
  { publisher: "Ars Technica", url: "https://feeds.arstechnica.com/arstechnica/index", categories: ["technology"] },
  { publisher: "TechCrunch", url: "https://techcrunch.com/feed/", categories: ["technology"] },
  { publisher: "WIRED", url: "https://www.wired.com/feed/rss", categories: ["technology"] },
  { publisher: "Engadget", url: "https://www.engadget.com/rss.xml", categories: ["technology"] },
  { publisher: "BBC Technology", url: "https://feeds.bbci.co.uk/news/technology/rss.xml", categories: ["technology"] },
  { publisher: "The Guardian", url: "https://www.theguardian.com/uk/technology/rss", categories: ["technology"] },
  { publisher: "MIT Technology Review", url: "https://www.technologyreview.com/feed/", categories: ["technology", "science"] },

  // ---- Crypto ----------------------------------------------------------------
  { publisher: "CoinDesk", url: "https://www.coindesk.com/arc/outboundfeeds/rss/", categories: ["crypto"] },
  { publisher: "Cointelegraph", url: "https://cointelegraph.com/rss", categories: ["crypto"] },
  { publisher: "Decrypt", url: "https://decrypt.co/feed", categories: ["crypto"] },
  { publisher: "CryptoSlate", url: "https://cryptoslate.com/feed/", categories: ["crypto"] },
  { publisher: "NewsBTC", url: "https://www.newsbtc.com/feed/", categories: ["crypto"] },
  { publisher: "AMBCrypto", url: "https://ambcrypto.com/feed/", categories: ["crypto"] },

  // ---- Science ---------------------------------------------------------------
  { publisher: "BBC Science", url: "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml", categories: ["science"] },
  { publisher: "NPR Science", url: "https://feeds.npr.org/1004/rss.xml", categories: ["science"] },

  // ---- Regional --------------------------------------------------------------
  // The old feedburner URL (feeds.feedburner.com/gulfnews/uae) still answers 200 with 100
  // items, but its lastBuildDate is November 2018 and none of the items carry an image —
  // it had been quietly serving seven-year-old stories as UAE local news. These two are
  // the publishers' current feeds; both were fresh and image-complete when added.
  { publisher: "Gulf News", url: "https://gulfnews.com/feed", categories: ["top", "world"], countries: ["ae"] },
  { publisher: "The National", url: "https://www.thenationalnews.com/arc/outboundfeeds/rss/?outputType=xml", categories: ["top", "world"], countries: ["ae"] },
  { publisher: "The Times of India", url: "https://timesofindia.indiatimes.com/rssfeedstopstories.cms", categories: ["top", "world"], countries: ["in"] },
  { publisher: "NDTV", url: "https://feeds.feedburner.com/ndtvnews-top-stories", categories: ["top", "world"], countries: ["in"] },
  { publisher: "The Hindu", url: "https://www.thehindu.com/news/national/feeder/default.rss", categories: ["top", "world"], countries: ["in"] },
  { publisher: "The Local Switzerland", url: "https://www.thelocal.ch/feeds/rss.php", categories: ["top", "world"], countries: ["ch"] },
  { publisher: "Le News", url: "https://lenews.ch/feed/", categories: ["top", "world"], countries: ["ch"] },
];

/**
 * Sources for a topic, with the reader's own country first so local coverage leads the
 * feed rather than being buried behind international wires.
 */
export function sourcesFor(topic: NewsTopic, country?: string): FeedSource[] {
  const matching = FEED_SOURCES.filter((source) => source.categories.includes(topic));
  if (!country) return matching;

  const local = matching.filter((source) => source.countries?.includes(country));
  const rest = matching.filter((source) => !source.countries?.includes(country));
  return [...local, ...rest];
}

/** Country-specific sources regardless of topic, for the "Local" chip. */
export function localSourcesFor(country: string): FeedSource[] {
  return FEED_SOURCES.filter((source) => source.countries?.includes(country));
}
