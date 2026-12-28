import { Game } from '../../types/game';
import { GAME_FACTS } from './gameFacts';

export { FACTS_CHECKED_ON } from './gameFacts';

const POPULAR_COUNT = 60;
const FEATURED_COUNT = 24;
/** A game needs this many reviews before its score is used to feature it */
const FEATURED_MIN_REVIEWS = 100_000;
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;

const slugsBy = (score: (slug: string) => number, count: number, allowed: (slug: string) => boolean = () => true) =>
  new Set(
    Object.keys(GAME_FACTS)
      .filter(allowed)
      .sort((a, b) => score(b) - score(a))
      .slice(0, count)
  );

/** The most-reviewed games on Steam */
const POPULAR_SLUGS = slugsBy((slug) => GAME_FACTS[slug].reviews ?? 0, POPULAR_COUNT);

/** The best-reviewed games, among those with plenty of reviews */
const FEATURED_SLUGS = slugsBy(
  (slug) => GAME_FACTS[slug].positive ?? 0,
  FEATURED_COUNT,
  (slug) => (GAME_FACTS[slug].reviews ?? 0) >= FEATURED_MIN_REVIEWS
);

/** "2022-02-24" becomes "Feb 24, 2022". A bare year is kept as it is. */
function formatReleaseDate(released?: string): string {
  if (!released || !released.includes('-')) return released ?? '';
  return new Date(`${released}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Fills in what the catalogue record leaves empty. Anything already set, for example by an
 * administrator, is kept.
 */
export function withFacts(game: Game): Game {
  const facts = GAME_FACTS[game.slug];
  if (!facts) return game;

  const releaseDate = formatReleaseDate(facts.released);
  return {
    ...game,
    developer: game.developer || facts.developer || '',
    publisher: game.publisher || facts.publisher || '',
    releaseDate: game.releaseDate || releaseDate,
    releaseDateIsSteam: Boolean(facts.steamDate) && (!game.releaseDate || game.releaseDate === releaseDate),
    rating: game.rating || (facts.positive ? facts.positive / 20 : 0),
    steamReviews: facts.reviews ? { positive: facts.positive ?? 0, total: facts.reviews } : undefined,
  };
}

/** Marks the most-reviewed and best-reviewed games in the built-in catalogue. */
export function withHighlights(game: Game): Game {
  return {
    ...game,
    popular: game.popular || POPULAR_SLUGS.has(game.slug),
    featured: game.featured || FEATURED_SLUGS.has(game.slug),
  };
}

/** Time of release, or 0 when it is not known. */
export function releaseTime(game: Game): number {
  return Date.parse(game.releaseDate) || 0;
}

/** Released in the last 12 months, or marked NEW by an administrator. */
export function isNewRelease(game: Game, now = Date.now()): boolean {
  if (game.badges.includes('NEW') || game.badge === 'NEW') return true;
  const released = releaseTime(game);
  return released > now - YEAR_MS && released <= now;
}

/**
 * Review score that takes the number of reviews into account, so 98% from 50 people does not
 * outrank 96% from 500,000 (lower bound of the Wilson interval).
 */
export function reviewScore(game: Game): number {
  const reviews = game.steamReviews;
  if (!reviews?.total) return 0;
  const p = reviews.positive / 100;
  const n = reviews.total;
  const z = 1.96;
  return (p + (z * z) / (2 * n) - z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / (1 + (z * z) / n);
}
