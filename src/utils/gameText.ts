import { Game } from '../types/game';
import { getPlatformName } from '../data/platforms';
import { getGenreName } from '../data/genres';

const releaseYear = (game: Game) => /\b(\d{4})\b/.exec(game.releaseDate)?.[1];

/** One line for cards: the written description, or a plain summary of the known facts. */
export function getGameSummary(game: Game): string {
  const written = game.shortDescription || game.tagline || game.description;
  if (written) return written;

  const kind = `${getGenreName(game.genre)} game`;
  const maker = game.developer ? ` by ${game.developer}` : '';
  const year = releaseYear(game);
  return `${kind}${maker}${year ? `, ${year}` : ''}. For ${getPlatformName(game.platform)} on PC.`;
}

/** A short factual paragraph for the game page. */
export function getGameAbout(game: Game): string {
  const written = game.detailedDescription || game.description || game.shortDescription;
  if (written) return written;

  const genres = game.genres.map(getGenreName).join(' and ').toLowerCase().replace(/\b(rpg|fps)\b/g, (g) => g.toUpperCase());
  const article = /^(a|e|i|o|u|rpg|fps)/i.test(genres) ? 'an' : 'a';
  const sentences = [`${game.title} is ${article} ${genres} game for PC.`];

  if (game.developer && game.publisher && game.developer !== game.publisher) {
    sentences.push(`It was developed by ${game.developer} and published by ${game.publisher}.`);
  } else if (game.developer || game.publisher) {
    sentences.push(`It was made by ${game.developer || game.publisher}.`);
  }
  if (game.steamReviews) {
    const { positive, total } = game.steamReviews;
    sentences.push(`${positive}% of its ${total.toLocaleString('en-US')} Steam user reviews are positive.`);
  }
  return sentences.join(' ');
}

/** "1,234,567" becomes "1.2M". */
export const formatCount = (count: number): string =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(count);
