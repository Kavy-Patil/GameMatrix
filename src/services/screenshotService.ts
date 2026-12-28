/** Screenshot lists are split by first letter, so a game page only downloads a small file. */
const files = import.meta.glob<Record<string, string[]>>('../data/screenshots/*.json', { import: 'default' });

const CDN = 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/';

export interface Screenshot {
  thumbnail: string;
  full: string;
}

/** Official Steam screenshots for a game, or an empty list when there are none. */
export async function loadScreenshots(slug: string): Promise<Screenshot[]> {
  const letter = /^[a-z]/.test(slug) ? slug[0] : '0';
  const load = files[`../data/screenshots/${letter}.json`];
  if (!load) return [];

  const paths = (await load())[slug] ?? [];
  return paths.map((path) => ({
    thumbnail: CDN + path.replace(/\.jpg$/, '.600x338.jpg'),
    full: CDN + path.replace(/\.jpg$/, '.1920x1080.jpg'),
  }));
}
