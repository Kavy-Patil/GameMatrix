/**
 * Fills the catalogue with facts from Steam's public store service:
 * developer, publisher, release date, player reviews and screenshots.
 *
 * It also repairs artwork and system requirements for the titles in steamAppIds.ts, which had
 * been matched to the wrong game.
 *
 * Nothing is invented: if Steam has no value, the field stays empty.
 *
 * Run: npm run enrich-facts
 */
import fs from 'fs';
import path from 'path';
import { IMPORTED_GAMES } from '../src/data/catalog/importedGames';
import { GAME_ARTWORK_MAP } from '../src/data/artwork/gameArtwork';
import { ArtworkEntry } from '../src/data/artwork/types';
import { VERIFIED_SYSTEM_REQUIREMENTS } from '../src/data/catalog/systemRequirementsData';
import { SystemRequirements } from '../src/types/game';
import { parseSteamRequirements } from '../src/utils/steamRequirementsParser';
import { STEAM_APP_ID_CORRECTIONS, NON_STEAM_FACTS, RELEASE_DATE_CORRECTIONS } from './steamAppIds';

const CDN = 'https://shared.akamai.steamstatic.com/store_item_assets/';
const SCREENSHOTS_PER_GAME = 7;
const today = new Date().toISOString().slice(0, 10);

interface Facts {
  developer?: string;
  publisher?: string;
  released?: string;
  steamDate?: true;
  positive?: number;
  reviews?: number;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url: string): Promise<any> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (res.ok) return res.json();
    if (attempt === 4) throw new Error(`${res.status} from ${new URL(url).host}`);
    await pause(res.status === 429 ? 20000 : 1500 * attempt);
  }
}

/** Runs `work` over `items` a few at a time. */
async function inParallel<T>(items: T[], limit: number, work: (item: T) => Promise<void>): Promise<void> {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(item);
    })
  );
}

async function fetchStoreItems(ids: number[]): Promise<Map<number, any>> {
  const batches: number[][] = [];
  for (let i = 0; i < ids.length; i += 50) batches.push(ids.slice(i, i + 50));

  const items = new Map<number, any>();
  await inParallel(batches, 4, async (batch) => {
    const query = {
      ids: batch.map((appid) => ({ appid })),
      context: { language: 'english', country_code: 'US', steam_realm: 1 },
      data_request: {
        include_basic_info: true,
        include_release: true,
        include_reviews: true,
        include_screenshots: true,
        include_assets: true,
      },
    };
    const url = `https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json=${encodeURIComponent(JSON.stringify(query))}`;
    const json = await fetchJson(url);
    for (const item of json.response?.store_items ?? []) {
      if (item.success === 1) items.set(item.appid ?? item.id, item);
    }
  });
  return items;
}

const existingAppId = (slug: string): number | undefined => {
  const entry = GAME_ARTWORK_MAP[slug];
  if (typeof entry?.appId === 'number') return entry.appId;
  const match = /apps\/(\d+)\//.exec(entry?.coverImage ?? '');
  return match ? Number(match[1]) : undefined;
};

const steamAppId = (slug: string): number | undefined =>
  slug in STEAM_APP_ID_CORRECTIONS ? STEAM_APP_ID_CORRECTIONS[slug] ?? undefined : existingAppId(slug);

const names = (list?: Array<{ name: string }>) =>
  [...new Set((list ?? []).map((entry) => entry.name.trim()))].slice(0, 2).join(', ') || undefined;

function toFacts(slug: string, item: any): Facts {
  const original = item.release?.original_release_date;
  const stamp = original || item.release?.steam_release_date;
  const reviews = item.reviews?.summary_filtered;
  const facts: Facts = {
    developer: names(item.basic_info?.developers),
    publisher: names(item.basic_info?.publishers),
  };
  if (RELEASE_DATE_CORRECTIONS[slug]) {
    facts.released = RELEASE_DATE_CORRECTIONS[slug];
  } else if (stamp && !item.release?.is_coming_soon) {
    facts.released = new Date(stamp * 1000).toISOString().slice(0, 10);
    // Steam only gave the day it arrived on Steam, which can be later than the first release
    if (!original) facts.steamDate = true;
  }
  if (reviews?.review_count >= 10) {
    facts.positive = reviews.percent_positive;
    facts.reviews = reviews.review_count;
  }
  return facts;
}

async function urlExists(url: string): Promise<boolean> {
  try {
    return (await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(15000) })).ok;
  } catch {
    return false;
  }
}

async function buildArtwork(slug: string, title: string, appId: number, item: any): Promise<ArtworkEntry> {
  const { asset_url_format: format, main_capsule, header, library_hero } = item?.assets ?? {};
  const url = (file?: string) => (format && file ? CDN + format.replace('${FILENAME}', file).replace(/\?t=\d+$/, '') : '');
  const firstWorking = async (files: Array<string | undefined>) => {
    for (const file of files) {
      const candidate = url(file);
      if (candidate && (await urlExists(candidate))) return candidate;
    }
    return '';
  };
  const cover = await firstWorking([main_capsule, header, 'header.jpg']);
  if (!cover) return fallbackArtwork(slug, title);
  const hero = (await firstWorking([library_hero, header, 'header.jpg'])) || cover;
  return { slug, title, coverImage: cover, heroImage: hero, source: 'steam', verified: true, appId, lastChecked: new Date().toISOString() };
}

const fallbackArtwork = (slug: string, title: string): ArtworkEntry => ({
  slug,
  title,
  coverImage: '',
  source: 'fallback',
  verified: false,
  lastChecked: new Date().toISOString(),
});

const normalise = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f™®©]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();

/** One line per entry, so changes are easy to review. */
const toLines = (record: Record<string, unknown>) =>
  Object.entries(record).map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)},`).join('\n');

async function main() {
  const games = IMPORTED_GAMES;
  const ids = [...new Set(games.map((g) => steamAppId(g.slug)).filter((id): id is number => Boolean(id)))];
  console.log(`Titles: ${games.length}. Steam apps to read: ${ids.length}`);

  const items = await fetchStoreItems(ids);
  console.log(`Steam returned ${items.size} apps`);

  // Print every name that differs, so a person can spot a wrong match
  const differences: string[] = [];
  const facts: Record<string, Facts> = {};
  const screenshots: Record<string, Record<string, string[]>> = {};
  for (const { slug, title } of games) {
    const id = steamAppId(slug);
    const item = id ? items.get(id) : undefined;
    if (item) {
      if (normalise(item.name) !== normalise(title)) differences.push(`${title}  =>  ${item.name} (${id})`);
      facts[slug] = toFacts(slug, item);
      const shots = (item.screenshots?.all_ages_screenshots ?? [])
        .sort((a: any, b: any) => (a.ordinal ?? 0) - (b.ordinal ?? 0))
        .slice(0, SCREENSHOTS_PER_GAME)
        .map((s: any) => s.filename.replace(/\?t=\d+$/, '').replace(/^steam\/apps\//, ''));
      if (shots.length > 0) (screenshots[/^[a-z]/.test(slug) ? slug[0] : '0'] ??= {})[slug] = shots;
    } else if (NON_STEAM_FACTS[slug]) {
      facts[slug] = NON_STEAM_FACTS[slug];
    }
  }

  // Artwork and requirements: only for titles that were matched wrongly or not at all
  const artwork = { ...GAME_ARTWORK_MAP };
  const requirements: Record<string, SystemRequirements> = { ...VERIFIED_SYSTEM_REQUIREMENTS };
  const titleOf = new Map(games.map((g) => [g.slug, g.title]));
  const unresolved: string[] = [];

  await inParallel(Object.keys(STEAM_APP_ID_CORRECTIONS), 4, async (slug) => {
    const title = titleOf.get(slug);
    if (!title) throw new Error(`steamAppIds.ts lists "${slug}", which is not in the catalogue`);
    const id = STEAM_APP_ID_CORRECTIONS[slug];
    if (id !== null && existingAppId(slug) === id && requirements[slug]) return; // already repaired

    delete requirements[slug];
    if (id === null || !items.has(id)) {
      artwork[slug] = fallbackArtwork(slug, title);
      if (id !== null) unresolved.push(`${title} (${id})`);
      return;
    }
    artwork[slug] = await buildArtwork(slug, title, id, items.get(id));
    const details = await fetchJson(`https://store.steampowered.com/api/appdetails?appids=${id}&l=english`);
    const parsed = parseSteamRequirements(details?.[id]?.data?.pc_requirements);
    if (parsed) requirements[slug] = parsed;
  });

  // Stock photos are not game artwork, so show the titled placeholder instead
  for (const [slug, entry] of Object.entries(artwork)) {
    if (/images\.unsplash\.com/.test(entry.coverImage)) artwork[slug] = fallbackArtwork(slug, entry.title);
  }

  const verified = Object.values(artwork).filter((a) => a.verified).length;
  const orderedRequirements = Object.fromEntries(games.filter((g) => requirements[g.slug]).map((g) => [g.slug, requirements[g.slug]]));

  fs.writeFileSync(
    path.resolve('src/data/artwork/gameArtwork.ts'),
    `import { GameArtworkMap } from './types';

/**
 * GameVault artwork, by catalogue slug.
 * Titles: ${games.length}. With official artwork: ${verified}.
 * Last updated: ${today}
 */
export const GAME_ARTWORK_MAP: GameArtworkMap = ${JSON.stringify(artwork, null, 2)};
`
  );

  fs.writeFileSync(
    path.resolve('src/data/catalog/systemRequirementsData.ts'),
    `import { SystemRequirements } from '../../types/game';

/**
 * Published PC system requirements for titles in the GameVault catalogue.
 * ZERO FABRICATION RULE: only requirements published by Steam or the publisher are included.
 * Titles without published requirements are left out.
 * Total: ${Object.keys(orderedRequirements).length} / ${games.length}
 * Last updated: ${today}
 */
export const VERIFIED_SYSTEM_REQUIREMENTS: Record<string, SystemRequirements> = ${JSON.stringify(orderedRequirements, null, 2)};

/**
 * Helper to safely look up verified requirements for a given game slug or ID.
 */
export function getVerifiedSystemRequirements(slugOrId: string): SystemRequirements | undefined {
  return VERIFIED_SYSTEM_REQUIREMENTS[slugOrId];
}
`
  );

  fs.writeFileSync(
    path.resolve('src/data/catalog/gameFacts.ts'),
    `/**
 * Facts from Steam's public store service (or the publisher, for games not on Steam).
 * Generated by scripts/enrichFromSteam.ts. Do not edit by hand.
 */
export interface GameFacts {
  developer?: string;
  publisher?: string;
  /** "yyyy-mm-dd", or just the year */
  released?: string;
  /** True when \`released\` is the day the game arrived on Steam, which can be later than its first release */
  steamDate?: boolean;
  /** Share of Steam user reviews that are positive, 0-100 */
  positive?: number;
  /** Number of Steam user reviews */
  reviews?: number;
}

export const FACTS_CHECKED_ON = '${today}';

export const GAME_FACTS: Record<string, GameFacts> = {
${toLines(facts as Record<string, unknown>)}
};
`
  );

  const shotsDir = path.resolve('src/data/screenshots');
  fs.mkdirSync(shotsDir, { recursive: true });
  for (const [letter, bucket] of Object.entries(screenshots)) {
    fs.writeFileSync(path.join(shotsDir, `${letter}.json`), `{\n${toLines(bucket).replace(/,$/, '')}\n}\n`);
  }

  // Keep the older scripts' caches in step, so re-running them does not bring the mistakes back
  const updateCache = (file: string, build: (slug: string) => unknown) => {
    const cachePath = path.resolve('scripts', file);
    if (!fs.existsSync(cachePath)) return;
    const cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    for (const slug of Object.keys(artwork)) {
      if (slug in STEAM_APP_ID_CORRECTIONS || artwork[slug].source === 'fallback') cache[slug] = build(slug);
    }
    fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2));
  };
  updateCache('.artwork-cache.json', (slug) => artwork[slug]);
  updateCache('.system-requirements-cache.json', (slug) =>
    requirements[slug]
      ? { slug, appId: artwork[slug].appId, requirements: requirements[slug], source: requirements[slug].requirementsSource, lastChecked: new Date().toISOString() }
      : { slug, unavailable: true, source: 'REQUIREMENTS_UNAVAILABLE', lastChecked: new Date().toISOString() }
  );

  const count = (key: keyof Facts) => Object.values(facts).filter((f) => f[key]).length;
  console.log(`\nDeveloper ${count('developer')}, publisher ${count('publisher')}, date ${count('released')}, reviews ${count('reviews')}`);
  console.log(`Screenshots for ${Object.values(screenshots).reduce((n, b) => n + Object.keys(b).length, 0)} titles`);
  console.log(`Artwork ${verified}, requirements ${Object.keys(orderedRequirements).length}`);
  console.log(`No facts: ${games.filter((g) => !facts[g.slug]).map((g) => g.title).join(' | ') || 'none'}`);
  if (unresolved.length) console.log(`Not returned by Steam: ${unresolved.join(' | ')}`);
  console.log(`\nNames to review (${differences.length}):\n${differences.join('\n')}`);
}

main().catch((err) => {
  console.error('Enrichment failed:', err);
  process.exit(1);
});
