import Parser from 'rss-parser';
import { createClient } from '@supabase/supabase-js';
import fetch from 'node-fetch';

const parser = new Parser();
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

const RSS_FEEDS = [
    'https://www.cdc.gov/vhf/hantavirus/about/rss.xml',
    'https://www.who.int/feeds/entity/csr/don/en/rss.xml',
    'https://pubmed.ncbi.nlm.nih.gov/rss/search?term=hantavirus'
  ];

export async function aggregateNews() {
    try {
          const allItems = [];

      for (const feedUrl of RSS_FEEDS) {
              try {
                        const feed = await parser.parseURL(feedUrl);
                        const items = feed.items.slice(0, 10).map(item => ({
                                    title: item.title,
                                    description: item.contentSnippet,
                                    url: item.link,
                                    source: feed.title,
                                    published_at: item.pubDate || new Date().toISOString()
                        }));
                        allItems.push(...items);
              } catch (err) {
                        console.error(`Error parsing ${feedUrl}:`, err.message);
              }
      }

      if (allItems.length === 0) return { success: false, message: 'No news found' };

      const { error } = await supabase
            .from('news')
            .upsert(allItems, { onConflict: 'url' });

      if (error) {
              return { success: false, error: error.message };
      }

      return { success: true, count: allItems.length };
    } catch (err) {
          return { success: false, error: err.message };
    }
}
