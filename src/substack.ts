import { XMLParser } from 'fast-xml-parser';
import { SUBSTACK } from './consts';

export interface SubstackPost {
  title: string;
  link: string;
  description: string;
  pubDate: Date;
}

const asText = (v: unknown): string =>
  typeof v === 'string' ? v : v && typeof v === 'object' && '#text' in v ? String((v as any)['#text']) : v == null ? '' : String(v);

const stripHtml = (s: string) =>
  s.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export function parseFeed(xml: string): SubstackPost[] {
  const data = new XMLParser({ ignoreAttributes: true, processEntities: true }).parse(xml);
  const raw = data?.rss?.channel?.item ?? [];
  const items = Array.isArray(raw) ? raw : [raw];
  return items
    .map((item: any) => ({
      title: stripHtml(asText(item.title)),
      link: asText(item.link),
      description: stripHtml(asText(item.description)),
      pubDate: new Date(asText(item.pubDate)),
    }))
    .filter((p) => p.title && p.link.startsWith('https://') && !Number.isNaN(p.pubDate.valueOf()))
    .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

// Se ejecuta al compilar la web. Si Substack no responde, la portada sigue funcionando
// y muestra solo el enlace al boletín.
export async function getSubstackPosts(limit = 4): Promise<SubstackPost[]> {
  // SUBSTACK_FEED permite probar con otro feed en local.
  const feedUrl = process.env.SUBSTACK_FEED || SUBSTACK.feed;
  try {
    const res = await fetch(feedUrl, {
      headers: { 'user-agent': 'padillabernaldez.com (Astro build)' },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFeed(await res.text()).slice(0, limit);
  } catch (err) {
    console.warn(`[substack] No se pudo leer ${feedUrl}: ${err}`);
    return [];
  }
}
