import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PlatformId, GenreId, SortOption } from '../types/game';
import { catalogService } from '../services/catalogService';
import { PLATFORM_MAP, getPlatformName } from '../data/platforms';
import { GENRE_MAP, getGenreName } from '../data/genres';
import { GameCard } from '../components/store/GameCard';
import { FilterSidebar } from '../components/store/FilterSidebar';
import { SearchBar } from '../components/store/SearchBar';
import { SortDropdown } from '../components/store/SortDropdown';
import { EmptyState } from '../components/common/EmptyState';
import { Button } from '../components/common/Button';
import { SEO } from '../components/common/SEO';
import { useCatalogVersion } from '../hooks/useCatalogVersion';
import { useDialog } from '../hooks/useDialog';

const ITEMS_PER_PAGE = 18;
const SEARCH_DELAY_MS = 200;

type StatusFilter = 'all' | 'featured' | 'popular' | 'new';

const STATUS_LABELS: Record<StatusFilter, string> = {
  all: 'All titles',
  featured: 'Featured',
  popular: 'Popular',
  new: 'New releases',
};

const SORT_OPTIONS: SortOption[] = ['featured', 'popular', 'newest', 'alphabetical'];

const has = <T extends string>(known: Record<T, unknown>, item: string | null): item is T =>
  item !== null && Object.keys(known).includes(item);

/** Reads a comma-separated list, ignoring repeats and values that do not exist. */
const readList = <T extends string>(value: string | null, known: Record<T, unknown>): T[] =>
  [...new Set((value ?? '').toLowerCase().split(','))].filter((item): item is T => has(known, item));

/**
 * The address bar holds every filter, so links, refreshes and the Back button all keep them.
 */
export const Store: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const catalogVersion = useCatalogVersion();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const query = searchParams.toString();
  const { searchQuery, platforms, genres, status, sortBy, visibleCount } = useMemo(() => {
    const params = new URLSearchParams(query);
    const statusParam = params.get('status');
    const sortParam = params.get('sort') as SortOption;
    return {
      searchQuery: params.get('q') ?? '',
      platforms: readList<PlatformId>(params.get('platform'), PLATFORM_MAP),
      genres: readList<GenreId>(params.get('genre'), GENRE_MAP),
      status: has(STATUS_LABELS, statusParam) ? statusParam : 'all',
      sortBy: SORT_OPTIONS.includes(sortParam) ? sortParam : 'featured',
      visibleCount: Math.max(ITEMS_PER_PAGE, Number(params.get('show')) || 0),
    } as const;
  }, [query]);

  /** Changes some filters and goes back to the first page of results. */
  const updateFilters = (changes: Record<string, string>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!('show' in changes)) next.delete('show');
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key);
        }
        return next;
      },
      { replace: true, preventScrollReset: true }
    );
  };

  const toggle = <T extends string>(list: readonly T[], item: T) =>
    (list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item]).join(',');

  const handleTogglePlatform = (platform: PlatformId) => updateFilters({ platform: toggle(platforms, platform) });
  const handleToggleGenre = (genre: GenreId) => updateFilters({ genre: toggle(genres, genre) });
  const handleStatusChange = (value: StatusFilter) => updateFilters({ status: value === 'all' ? '' : value });
  const handleSortChange = (value: SortOption) => updateFilters({ sort: value === 'featured' ? '' : value });
  const handleResetFilters = () => setSearchParams({}, { replace: true });

  // The search box keeps its own text, so fast typing never waits for the address bar
  const [searchText, setSearchText] = useState(searchQuery);
  const lastSentSearch = useRef(searchQuery);

  useEffect(() => {
    const text = searchText.trim();
    if (text === lastSentSearch.current) return;
    const timer = setTimeout(() => {
      lastSentSearch.current = text;
      updateFilters({ q: text });
    }, SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [searchText]);

  // Follow the address bar when it changes elsewhere, for example from the search box in the header
  useEffect(() => {
    if (searchQuery === lastSentSearch.current) return;
    lastSentSearch.current = searchQuery;
    setSearchText(searchQuery);
  }, [searchQuery]);

  // Run filtering against the Catalog Service
  const filteredGames = useMemo(
    () =>
      catalogService.filterGames({
        searchQuery,
        platforms: [...platforms],
        genres: [...genres],
        status,
        sortBy,
      }),
    [searchQuery, platforms, genres, status, sortBy, catalogVersion]
  );

  const filterPanelRef = useDialog(mobileFilterOpen, () => setMobileFilterOpen(false));

  const totalGamesCount = catalogService.getAllGames().length;
  const filterCount = platforms.length + genres.length + (status !== 'all' ? 1 : 0);
  const hasActiveFilters = searchQuery.trim() !== '' || filterCount > 0;
  const paginatedGames = filteredGames.slice(0, visibleCount);

  const sidebarProps = {
    selectedPlatforms: [...platforms],
    onTogglePlatform: handleTogglePlatform,
    selectedGenres: [...genres],
    onToggleGenre: handleToggleGenre,
    statusFilter: status,
    onStatusFilterChange: handleStatusChange,
    onResetFilters: handleResetFilters,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SEO
        title="PC Game Catalog"
        description={`Browse ${totalGamesCount} PC games on GameVault. Filter by launcher, genre or keyword, check the system requirements and send an enquiry.`}
        canonicalUrl="/store"
      />
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display mb-3">
          Digital Game Catalog
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Browse {totalGamesCount} PC titles. Filter by launcher or genre, or search by title, developer or publisher.
        </p>
      </div>

      {/* Main Grid Layout: Sidebar + Game Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Left Sidebar (Desktop) */}
        <div className="hidden lg:block lg:col-span-1 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <FilterSidebar {...sidebarProps} />
        </div>

        {/* Right Area: Search, Sort, Chips, & Game Cards */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900/50 border border-white/[0.08] backdrop-blur-md">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <SearchBar
                value={searchText}
                onChange={setSearchText}
                placeholder="Search titles, developers, genres, platforms..."
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              {/* Mobile Filter Trigger Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
              >
                <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                <span>Filters {filterCount > 0 && `(${filterCount})`}</span>
              </button>

              {/* Sort Selector */}
              <SortDropdown value={sortBy} onChange={handleSortChange} isSearching={searchQuery.trim() !== ''} />
            </div>
          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-400 font-mono">Active filters:</span>

              {searchQuery && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-200 border border-slate-700">
                  <span>Search: &ldquo;{searchQuery}&rdquo;</span>
                  <button onClick={() => setSearchText('')} aria-label="Clear search text" className="hover:text-rose-400">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {status !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-cyan-950/60 text-cyan-300 border border-cyan-800/50">
                  <span>{STATUS_LABELS[status]}</span>
                  <button
                    onClick={() => handleStatusChange('all')}
                    aria-label={`Remove filter ${STATUS_LABELS[status]}`}
                    className="hover:text-rose-400"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {platforms.map((platform) => (
                <span
                  key={platform}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-200 border border-slate-700"
                >
                  <span>{getPlatformName(platform)}</span>
                  <button
                    onClick={() => handleTogglePlatform(platform)}
                    aria-label={`Remove filter ${getPlatformName(platform)}`}
                    className="hover:text-rose-400"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              {genres.map((genre) => (
                <span
                  key={genre}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-purple-950/60 text-purple-300 border border-purple-800/50"
                >
                  <span>{getGenreName(genre)}</span>
                  <button
                    onClick={() => handleToggleGenre(genre)}
                    aria-label={`Remove filter ${getGenreName(genre)}`}
                    className="hover:text-rose-400"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}

              <button
                onClick={handleResetFilters}
                className="text-xs text-cyan-400 hover:text-cyan-300 hover:underline font-mono ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Catalog Count Indicator */}
          <div className="flex items-center gap-2 text-xs text-slate-400 pb-1" role="status">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-cyan-300 font-mono whitespace-nowrap">
              {filteredGames.length} {filteredGames.length === 1 ? 'Title' : 'Titles'}
            </span>
            <span>
              {hasActiveFilters
                ? `matched (showing ${paginatedGames.length} of ${filteredGames.length}, ${totalGamesCount} in the catalog)`
                : `in the catalog (showing ${paginatedGames.length})`}
            </span>
          </div>

          {/* Games Grid or Empty State */}
          {filteredGames.length === 0 ? (
            <EmptyState
              title="No games matched your criteria"
              description="Try adjusting or clearing your search query, platform, or genre filters to see available titles."
              actionLabel="Reset All Filters"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedGames.map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>

              {/* Load More Pagination Button */}
              {visibleCount < filteredGames.length && (
                <div className="flex justify-center pt-8 pb-4">
                  <Button
                    variant="outline"
                    size="lg"
                    icon={<ChevronDown className="w-4 h-4" />}
                    onClick={() => updateFilters({ show: String(visibleCount + ITEMS_PER_PAGE) })}
                  >
                    Load More Games ({filteredGames.length - visibleCount} more)
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter catalog">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div ref={filterPanelRef} className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#0d111b] border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl z-10 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <h3 className="font-bold text-white text-base">Filter Catalog</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1">
              <FilterSidebar {...sidebarProps} className="p-0 bg-transparent border-0" />
            </div>

            <div className="pt-6 border-t border-slate-800 mt-6">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm"
              >
                Show {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
