import { Game } from '../types/game';
import { getPlatformName } from '../data/platforms';
import { getGenreName } from '../data/genres';

const ROMAN_NUMERALS: Record<string, string> = {
  i: '1', ii: '2', iii: '3', iv: '4', v: '5', vi: '6', vii: '7', viii: '8', ix: '9', x: '10',
  xi: '11', xii: '12', xiii: '13', xiv: '14', xv: '15', xvi: '16',
};

/**
 * Makes titles and typed text comparable: "Assassin's Creed II" and "assassins creed 2" both
 * become "assassins creed 2".
 */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’`™®©]/g, '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => ROMAN_NUMERALS[word] ?? word)
    .join(' ');
}

interface SearchEntry {
  title: string;
  /** Title without spaces, so "spiderman" finds "Spider-Man" */
  joined: string;
  /** First letters, so "gta5" finds "Grand Theft Auto V" */
  initials: string;
  makers: string;
  labels: string;
  other: string;
}

const entries = new WeakMap<Game, SearchEntry>();

function entryFor(game: Game): SearchEntry {
  const existing = entries.get(game);
  if (existing) return existing;

  const title = normalizeSearchText(game.title);
  const entry: SearchEntry = {
    title,
    joined: title.replace(/ /g, ''),
    initials: title
      .split(' ')
      .map((word) => (/^\d+$/.test(word) ? word : word[0] ?? ''))
      .join(''),
    makers: normalizeSearchText(`${game.developer} ${game.publisher}`),
    labels: normalizeSearchText(
      [...game.platforms.flatMap((p) => [p, getPlatformName(p)]), ...game.genres.flatMap((g) => [g, getGenreName(g)])].join(' ')
    ),
    other: normalizeSearchText([...game.searchableTags, game.shortDescription, game.description].join(' ')),
  };
  entries.set(game, entry);
  return entry;
}

const startsWord = (text: string, word: string) => ` ${text}`.includes(` ${word}`);

/**
 * How well a game matches what was typed. 0 means it does not match.
 * Every word must be found somewhere; matches in the title count most.
 */
export function scoreSearchMatch(game: Game, query: string): number {
  const wanted = normalizeSearchText(query);
  if (!wanted) return 0;

  const { title, joined, initials, makers, labels, other } = entryFor(game);
  const wantedJoined = wanted.replace(/ /g, '');

  if (title === wanted) return 100;
  if (title.startsWith(`${wanted} `)) return 90;
  if (title.startsWith(wanted)) return 85;
  if (wantedJoined.length >= 2 && initials === wantedJoined) return 80;

  const words = wanted.split(' ');
  if (words.every((word) => startsWord(title, word))) return 70;
  if (wantedJoined.length >= 3 && initials.startsWith(wantedJoined)) return 65;
  if (wantedJoined.length >= 4 && joined.includes(wantedJoined)) return 60;
  if (words.every((word) => startsWord(`${title} ${makers}`, word))) return 40;
  if (words.every((word) => startsWord(`${title} ${makers} ${labels}`, word))) return 30;
  if (words.every((word) => word.length >= 3 && `${title} ${makers} ${labels} ${other}`.includes(word))) return 10;
  return 0;
}
