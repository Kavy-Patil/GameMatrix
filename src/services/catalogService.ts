import { Game, PlatformId, GenreId, CatalogFilters } from '../types/game';
import { catalogRegistry } from '../data/catalog';
import { CatalogStats } from '../data/catalog/types';
import { validateGameImport } from '../data/catalog/importer';
import { getVerifiedSystemRequirements } from '../data/catalog/systemRequirementsData';
import { isNewRelease, releaseTime, reviewScore } from '../data/catalog/facts';
import { logCatalogValidation } from '../utils/catalogValidator';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { auditService } from './auditService';
import { validateGameInput } from '../utils/security';
import { scoreSearchMatch } from '../utils/search';
import { generateCatalogCSV } from '../utils/csv';

// Check the built-in catalog while developing
if (import.meta.env?.DEV) {
  try {
    logCatalogValidation(catalogRegistry.getAll());
  } catch (e) {
    console.error('[CatalogService] Initial catalog validation failed:', e);
  }
}

const NOT_ALLOWED = 'The database did not accept this change. Please sign in again as an administrator.';

/** Converts a database row to a catalog game. */
function fromRow(row: any): Game {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    platforms: row.platforms || [],
    platform: row.platforms?.[0] || 'other',
    genres: row.genres || [],
    genre: row.genres?.[0] || 'action',
    description: row.description || '',
    shortDescription: row.short_description || '',
    developer: row.developer || '',
    publisher: row.publisher || '',
    releaseDate: row.release_date || '',
    rating: Number(row.rating) || 0,
    coverImage: row.cover_image || '',
    heroImage: row.hero_image || '',
    screenshots: row.screenshots || [],
    systemRequirements: row.system_requirements || getVerifiedSystemRequirements(row.slug) || undefined,
    status: 'Available',
    featured: Boolean(row.featured),
    popular: Boolean(row.popular),
    badges: row.badges || [],
    badge: row.badges?.[0],
    searchableTags: row.searchable_tags || [],
  };
}

/** Converts a catalog game to the columns of the games table. */
export function toRow(game: Game) {
  return {
    slug: game.slug,
    title: game.title,
    platforms: game.platforms,
    genres: game.genres,
    description: game.description || '',
    short_description: game.shortDescription || '',
    developer: game.developer || '',
    publisher: game.publisher || '',
    release_date: game.releaseDate || '',
    rating: game.rating || 0,
    cover_image: game.coverImage || '',
    hero_image: game.heroImage || '',
    screenshots: game.screenshots || [],
    featured: game.featured || false,
    popular: game.popular || false,
    badges: game.badges || [],
    searchable_tags: game.searchableTags || [],
    system_requirements: game.systemRequirements || null,
  };
}

/**
 * Replaces the built-in catalog with the one in the database, when a database is connected.
 * The API returns at most 1,000 rows at a time, so it reads page by page.
 */
async function loadCatalogFromDatabase(): Promise<void> {
  const PAGE_SIZE = 1000;
  const rows: any[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from('games')
      .select('*')
      .order('id')
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw new Error(error.message);
    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) break;
  }
  if (rows.length > 0) catalogRegistry.hydrateFromSupabase(rows.map(fromRow));
}

/** Without a database there is nothing to wait for, so the catalog is ready straight away. */
let loadState: 'loading' | 'ready' | 'failed' = isSupabaseConfigured() ? 'loading' : 'ready';

if (loadState === 'loading') {
  loadCatalogFromDatabase()
    .then(
      () => {
        loadState = 'ready';
      },
      (err) => {
        loadState = 'failed';
        console.warn('[CatalogService] Using the built-in catalog because the database could not be read:', err.message);
      }
    )
    .then(catalogRegistry.notifyChange);
}

export const catalogService = {
  /** Calls `listener` whenever the catalog changes. Returns a function that stops it. */
  subscribe: catalogRegistry.subscribe,

  /** A number that goes up each time the catalog changes. */
  getVersion: catalogRegistry.getVersion,

  /** Whether the catalog in the database has been read. Pages update when this changes. */
  getLoadState: () => loadState,

  /**
   * Retrieve all games in the active catalog.
   */
  getAllGames(): Game[] {
    return catalogRegistry.getAll();
  },

  /**
   * Find a game by its unique ID.
   */
  getGameById(id: string): Game | undefined {
    return catalogRegistry.getById(id);
  },

  /**
   * Find a game by its URL slug.
   */
  getGameBySlug(slug: string): Game | undefined {
    return catalogRegistry.getBySlug(slug);
  },

  /**
   * Flexible lookup matching either slug or id for backwards compatibility.
   */
  getGameByIdOrSlug(idOrSlug: string): Game | undefined {
    return catalogRegistry.getByIdOrSlug(idOrSlug);
  },

  /**
   * Search by title, abbreviation, developer, publisher, platform, genre and tags.
   * Best matches come first; equal matches are ordered by number of reviews.
   */
  searchGames(query: string): Game[] {
    const all = catalogRegistry.getAll();
    if (!query || !query.trim()) return all;

    return all
      .map((game) => ({ game, score: scoreSearchMatch(game, query) }))
      .filter((match) => match.score > 0)
      .sort((a, b) => b.score - a.score || (b.game.steamReviews?.total ?? 0) - (a.game.steamReviews?.total ?? 0))
      .map((match) => match.game);
  },

  /**
   * Composable multi-dimensional filtering for public store.
   */
  filterGames(filters: CatalogFilters): Game[] {
    const { searchQuery, platforms = [], genres = [], status = 'all', sortBy = 'featured' } = filters;
    const isSearching = Boolean(searchQuery && searchQuery.trim());

    let result = isSearching ? this.searchGames(searchQuery!) : catalogRegistry.getAll();

    // Filter by platforms
    if (platforms.length > 0) {
      result = result.filter((game) =>
        platforms.some((p) => game.platforms.includes(p) || game.platform === p)
      );
    }

    // Filter by genres
    if (genres.length > 0) {
      result = result.filter((game) =>
        genres.some((g) => game.genres.includes(g) || game.genre === g)
      );
    }

    // Filter by highlight status
    if (status === 'featured') {
      result = result.filter((game) => game.featured);
    } else if (status === 'popular') {
      result = result.filter((game) => game.popular);
    } else if (status === 'new') {
      result = result.filter((game) => isNewRelease(game));
    }

    // Sorting. While searching, the default order is "best match", which searchGames already gives.
    if (sortBy === 'popular') {
      result.sort(
        (a, b) =>
          (b.steamReviews?.total ?? 0) - (a.steamReviews?.total ?? 0) || Number(b.popular) - Number(a.popular)
      );
    } else if (sortBy === 'newest') {
      result.sort((a, b) => releaseTime(b) - releaseTime(a) || a.title.localeCompare(b.title));
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (!isSearching) {
      result.sort((a, b) => Number(b.featured) - Number(a.featured) || reviewScore(b) - reviewScore(a));
    }

    return result;
  },

  /**
   * Get featured games for home spotlight, best reviewed first.
   */
  getFeaturedGames(limit?: number): Game[] {
    return this.filterGames({ status: 'featured' }).slice(0, limit);
  },

  /**
   * Get popular games, most reviewed first.
   */
  getPopularGames(limit?: number): Game[] {
    return this.filterGames({ status: 'popular', sortBy: 'popular' }).slice(0, limit);
  },

  /**
   * Get games released in the last 12 months, newest first.
   */
  getNewGames(limit?: number): Game[] {
    return this.filterGames({ status: 'new', sortBy: 'newest' }).slice(0, limit);
  },

  /**
   * Get games by platform ID.
   */
  getGamesByPlatform(platform: PlatformId): Game[] {
    return catalogRegistry
      .getAll()
      .filter((game) => game.platform === platform || game.platforms.includes(platform));
  },

  /**
   * Get games by genre ID.
   */
  getGamesByGenre(genre: GenreId): Game[] {
    return catalogRegistry
      .getAll()
      .filter((game) => game.genre === genre || game.genres.includes(genre));
  },

  /**
   * Related games recommendation algorithm based on shared genres, platforms and makers.
   */
  getRelatedGames(game: Game, limit: number = 4): Game[] {
    const scored = catalogRegistry
      .getAll()
      .filter((g) => g.id !== game.id && g.slug !== game.slug)
      .map((candidate) => {
        let score = 0;
        if (candidate.genre && candidate.genre === game.genre) score += 3;
        const sharedGenres = candidate.genres.filter((g) => game.genres.includes(g));
        score += sharedGenres.length * 2;
        if (candidate.platform && candidate.platform === game.platform) score += 1.5;
        if (candidate.developer && game.developer && candidate.developer.trim() && candidate.developer === game.developer) {
          score += 2.5;
        }
        if (candidate.publisher && game.publisher && candidate.publisher.trim() && candidate.publisher === game.publisher) {
          score += 2.0;
        }

        return { game: candidate, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || reviewScore(b.game) - reviewScore(a.game));

    return scored.slice(0, limit).map((item) => item.game);
  },

  // ================= ADMIN HELPERS ================= //

  /**
   * Returns calculated real-time catalog statistics.
   */
  getCatalogStats(): CatalogStats {
    return catalogRegistry.getStats();
  },

  /**
   * Adds a game. The database is written first, so the catalog never shows a game that was not saved.
   */
  async addGame(gameCandidate: any): Promise<{ success: boolean; game?: Game; error?: string }> {
    const validation = validateGameInput(gameCandidate);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    const candidate = { ...gameCandidate, id: gameCandidate.id?.trim() || `gv-${gameCandidate.slug}` };
    const check = validateGameImport(candidate, catalogRegistry.getAll().length);
    if (!check.valid || !check.game) {
      return { success: false, error: check.errors.join(' ') };
    }
    const { game } = check;
    if (catalogRegistry.getById(game.id)) {
      return { success: false, error: `A game with ID "${game.id}" already exists.` };
    }
    if (catalogRegistry.getBySlug(game.slug)) {
      return { success: false, error: `A game with slug "${game.slug}" already exists.` };
    }

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('games').insert({ id: game.id, ...toRow(game) });
      if (error) {
        return { success: false, error: `Database error: ${error.message}` };
      }
    }

    const result = catalogRegistry.addGame(game);
    if (!result.success) return result;

    await auditService.logAction({
      action: 'GAME_CREATE',
      entityType: 'game',
      entityId: game.id,
      details: { title: game.title, slug: game.slug },
    });

    return result;
  },

  /**
   * Updates a game. The database is written first.
   */
  async updateGame(id: string, updates: Partial<Game>): Promise<{ success: boolean; game?: Game; error?: string }> {
    const existing = catalogRegistry.getByIdOrSlug(id);
    if (!existing) {
      return { success: false, error: `Game with ID "${id}" not found.` };
    }

    const candidate: Game = { ...existing, ...updates, id: existing.id };
    const validation = validateGameInput(candidate);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }
    const sameSlug = catalogRegistry.getBySlug(candidate.slug);
    if (sameSlug && sameSlug.id !== existing.id) {
      return { success: false, error: `A game with slug "${candidate.slug}" already exists.` };
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('games')
        .update({ ...toRow(candidate), updated_at: new Date().toISOString() })
        .eq('id', existing.id)
        .select('id');
      if (error) return { success: false, error: `Database error: ${error.message}` };
      if (!data?.length) return { success: false, error: NOT_ALLOWED };
    }

    const result = catalogRegistry.updateGame(existing.id, updates);
    if (!result.success) return result;

    await auditService.logAction({
      action: 'GAME_UPDATE',
      entityType: 'game',
      entityId: existing.id,
      details: { title: candidate.title, updates: Object.keys(updates) },
    });

    return result;
  },

  /**
   * Removes a game. The database is written first.
   */
  async removeGame(id: string): Promise<{ success: boolean; error?: string }> {
    const existing = catalogRegistry.getById(id);
    if (!existing) {
      return { success: false, error: `Game with ID "${id}" not found.` };
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('games').delete().eq('id', id).select('id');
      if (error) return { success: false, error: `Database error: ${error.message}` };
      if (!data?.length) return { success: false, error: NOT_ALLOWED };
    }

    const result = catalogRegistry.removeGame(id);
    if (!result.success) return result;

    await auditService.logAction({
      action: 'GAME_DELETE',
      entityType: 'game',
      entityId: id,
      details: { title: existing.title },
    });

    return result;
  },

  /**
   * Bulk imports validated games with batch auditing.
   */
  async bulkImportGames(games: any[]): Promise<{ success: boolean; inserted: number; errors: string[] }> {
    const errors: string[] = [];
    let inserted = 0;

    for (const item of games) {
      const res = await this.addGame(item);
      if (res.success) {
        inserted++;
      } else if (res.error) {
        errors.push(`${item.title || 'Unknown'}: ${res.error}`);
      }
    }

    if (inserted > 0) {
      await auditService.logAction({
        action: 'CATALOG_BULK_IMPORT',
        entityType: 'catalog',
        entityId: `batch_${Date.now()}`,
        details: { insertedCount: inserted, errorCount: errors.length },
      });
    }

    return {
      success: inserted > 0,
      inserted,
      errors,
    };
  },

  /**
   * Exports approved catalog metadata to CSV format.
   */
  async exportCatalogCSV(): Promise<string> {
    const allGames = catalogRegistry.getAll();
    const csv = generateCatalogCSV(allGames);

    await auditService.logAction({
      action: 'CATALOG_EXPORT',
      entityType: 'catalog',
      entityId: `export_${Date.now()}`,
      details: { exportedCount: allGames.length },
    });

    return csv;
  },

  /**
   * Search for admin table with specific criteria.
   */
  searchCatalogAdmin(
    query: string,
    filters: { platform?: string; genre?: string; status?: string } = {}
  ): Game[] {
    let list = this.searchGames(query);

    if (filters.platform && filters.platform !== 'ALL') {
      list = list.filter((g) => g.platforms.includes(filters.platform as PlatformId) || g.platform === filters.platform);
    }

    if (filters.genre && filters.genre !== 'ALL') {
      list = list.filter((g) => g.genres.includes(filters.genre as GenreId) || g.genre === filters.genre);
    }

    if (filters.status && filters.status !== 'ALL') {
      if (filters.status === 'featured') list = list.filter((g) => g.featured);
      else if (filters.status === 'popular') list = list.filter((g) => g.popular);
      else if (filters.status === 'new') list = list.filter((g) => isNewRelease(g));
    }

    return list;
  },
};
