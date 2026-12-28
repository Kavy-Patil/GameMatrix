import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Flame, Info } from 'lucide-react';
import { catalogService } from '../services/catalogService';
import { FACTS_CHECKED_ON } from '../data/catalog/facts';
import { GameCard } from '../components/store/GameCard';
import { Game, PromoBadge } from '../types/game';
import { SEO } from '../components/common/SEO';
import { useCatalogVersion } from '../hooks/useCatalogVersion';

/** Badges an administrator can give a game by hand. Their tabs appear only when they are used. */
const ADMIN_BADGES: Array<{ badge: PromoBadge; label: string }> = [
  { badge: 'BESTSELLER', label: 'Bestsellers' },
  { badge: 'LIMITED OFFER', label: 'Limited offers' },
];

interface HighlightList {
  id: string;
  label: string;
  games: Game[];
}

export const Highlights: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const catalogVersion = useCatalogVersion();

  const lists = useMemo<HighlightList[]>(
    () =>
      [
        { id: 'top-rated', label: 'Top rated', games: catalogService.getFeaturedGames() },
        { id: 'popular', label: 'Most reviewed', games: catalogService.getPopularGames() },
        { id: 'new', label: 'New releases', games: catalogService.getNewGames() },
        ...ADMIN_BADGES.map(({ badge, label }) => ({
          id: badge.toLowerCase().replace(' ', '-'),
          label,
          games: catalogService.getAllGames().filter((game) => game.badges.includes(badge)),
        })),
      ].filter((list) => list.games.length > 0),
    [catalogVersion]
  );

  const active = lists.find((list) => list.id === searchParams.get('list')) ?? lists[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SEO
        title="Catalog Highlights"
        description="The best-reviewed, most-reviewed and newest PC games in the GameVault catalog, based on public Steam data."
        canonicalUrl="/highlights"
      />
      {/* Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4 font-mono">
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span>What players rate highest</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display mb-3">
          Catalog Highlights
        </h1>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          The best-reviewed, most-reviewed and newest games in our catalog.
        </p>

        <div className="mt-6 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left flex items-start gap-3 text-xs text-slate-300">
          <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-white block">How these lists are made</span>
            Scores and review counts are public Steam user reviews, checked on {FACTS_CHECKED_ON}. GameVault does not
            show prices or discounts. Send an enquiry and we will reply with the details.
          </div>
        </div>

        {/* List tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {lists.map((list) => (
            <button
              key={list.id}
              onClick={() => setSearchParams({ list: list.id }, { replace: true, preventScrollReset: true })}
              aria-pressed={list.id === active?.id}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                list.id === active?.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {list.label} ({list.games.length})
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {active?.games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};
