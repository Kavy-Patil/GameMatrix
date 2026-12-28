import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  MessageSquarePlus,
  Shield,
  Monitor,
  CheckCircle2,
  Share2,
  ArrowLeft,
  Info,
  Cpu,
  Gamepad2,
  Loader2,
} from 'lucide-react';
import { Game, SystemSpec } from '../types/game';
import { catalogService } from '../services/catalogService';
import { loadScreenshots, Screenshot } from '../services/screenshotService';
import { PromoBadgeComponent, PlatformBadge, GenreBadge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { GameCard } from '../components/store/GameCard';
import { SteamReviewScore } from '../components/store/SteamReviewScore';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { useWishlist } from '../context/WishlistContext';
import { useEnquiry } from '../context/EnquiryContext';
import { useToast } from '../context/ToastContext';
import { useCatalogVersion } from '../hooks/useCatalogVersion';
import { artworkService } from '../services/artworkService';
import { hasAnyField } from '../services/systemRequirementsHealth';
import { getPlatformName } from '../data/platforms';
import { getGenreName } from '../data/genres';
import { getGameAbout, getGameSummary } from '../utils/gameText';
import { SEO } from '../components/common/SEO';
import { CanIRunThisModal } from '../components/compatibility/CanIRunThisModal';

export const GameDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  useCatalogVersion();

  const game = id ? catalogService.getGameByIdOrSlug(id) : undefined;

  if (!game && catalogService.getLoadState() === 'loading') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" role="status" aria-label="Loading game">
        <Loader2 className="w-6 h-6 animate-spin text-cyan-400" />
      </div>
    );
  }

  if (!game) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <SEO title="Game Not Found" description="This game is not in the GameVault catalog." noIndex />
        <EmptyState
          title="Game Not Found"
          description="The requested digital game title could not be located in the current catalog index."
          actionLabel="Back to Store Catalog"
          onAction={() => navigate('/store')}
        />
      </div>
    );
  }

  // The key resets the page, including the chosen picture, when moving to another game
  return <GameDetailsView key={game.slug} game={game} />;
};

const SpecRows: React.FC<{ spec: SystemSpec }> = ({ spec }) => {
  const rows = [
    { label: 'OS', value: spec.os },
    { label: 'CPU', value: spec.processor },
    { label: 'RAM', value: spec.memory },
    { label: 'GPU', value: spec.graphics },
    { label: 'DirectX', value: spec.directX },
    { label: 'Storage', value: spec.storage },
    { label: 'Additional Notes', value: spec.additionalNotes },
  ].filter((row) => row.value?.trim());

  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <dt className="text-slate-400 font-mono text-[11px] uppercase tracking-wider mb-0.5">{row.label}</dt>
          <dd className="text-slate-200 text-xs font-medium leading-relaxed">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
};

const GameDetailsView: React.FC<{ game: Game }> = ({ game }) => {
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { openEnquiry } = useEnquiry();
  const { showToast } = useToast();
  const heroRef = useRef<HTMLDivElement>(null);

  const [screenshots, setScreenshots] = useState<Screenshot[]>(() =>
    game.screenshots.map((url) => ({ thumbnail: url, full: url }))
  );
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isCheckerOpen, setIsCheckerOpen] = useState(false);

  // Screenshots set by an administrator come first; otherwise use the official Steam ones
  useEffect(() => {
    if (game.screenshots.length > 0) return;
    let active = true;
    loadScreenshots(game.slug).then(
      (loaded) => active && setScreenshots(loaded),
      () => undefined
    );
    return () => {
      active = false;
    };
  }, [game]);

  const wishlisted = isWishlisted(game.id);
  const coverUrl = artworkService.getCoverUrl(game);
  const mainImage = artworkService.getHeroUrl(game) || coverUrl;
  const activeImage = selectedImage || mainImage;
  const similarGames = catalogService.getRelatedGames(game, 3);

  const minimum = hasAnyField(game.systemRequirements?.minimum) ? game.systemRequirements?.minimum : undefined;
  const recommended = hasAnyField(game.systemRequirements?.recommended) ? game.systemRequirements?.recommended : undefined;
  const hasRequirements = Boolean(minimum || recommended);

  const handleBack = () => {
    // Someone who opened a shared link has no earlier page on this site to go back to
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/store');
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/game/${game.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link Copied', 'Product link copied to clipboard.', 'success');
    } catch {
      showToast('Copy this link', url, 'info');
    }
  };

  const showImage = (url: string) => {
    setSelectedImage(url);
    heroRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const gallery: Screenshot[] = screenshots.length > 0 && mainImage ? [{ thumbnail: mainImage, full: mainImage }, ...screenshots] : [];

  const metadata = [
    { label: 'Launcher', value: game.platforms.map(getPlatformName).join(' • ') },
    { label: 'Genre', value: game.genres.map(getGenreName).join(' • ') },
    { label: 'Developer', value: game.developer },
    { label: 'Publisher', value: game.publisher },
    { label: game.releaseDateIsSteam ? 'On Steam Since' : 'Release Date', value: game.releaseDate },
  ].filter((row) => row.value);

  return (
    <div className="min-h-screen pb-20">
      <SEO
        title={`${game.title} for PC`}
        description={getGameSummary(game)}
        image={coverUrl || undefined}
        canonicalUrl={`/game/${game.slug}`}
        type="product"
      />
      {/* Back Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md py-1 px-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Cinematic Hero Backdrop */}
      <div ref={heroRef} className="relative w-full h-[400px] sm:h-[500px] lg:h-[580px] overflow-hidden bg-slate-950">
        <ImageWithFallback
          src={activeImage}
          alt={game.title}
          fallbackTitle={game.title}
          loading="eager"
          className="w-full h-full object-cover object-center filter brightness-90"
          containerClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080a10] via-[#080a10]/70 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080a10] via-transparent to-black/50 pointer-events-none" />

        {/* Hero Bottom Overlay Content */}
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {game.badges.map((b) => (
              <PromoBadgeComponent key={b} type={b} />
            ))}
            {game.platforms.map((p) => (
              <PlatformBadge key={p} platform={p} />
            ))}
            {game.genres.map((g) => (
              <GenreBadge key={g} genre={g} />
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white font-display tracking-tight max-w-4xl leading-tight">
            {game.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mt-2 leading-relaxed">
            {getGameSummary(game)}
          </p>

          {game.steamReviews && (
            <div className="mt-4">
              <SteamReviewScore reviews={game.steamReviews} detailed />
            </div>
          )}
        </div>
      </div>

      {/* Main Details Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left 2 Columns: Screenshots, Description, Requirements */}
          <div className="lg:col-span-2 space-y-10">
            {/* Screenshots */}
            {gallery.length > 0 && (
              <section aria-labelledby="screenshots-heading">
                <h2
                  id="screenshots-heading"
                  className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-3"
                >
                  Screenshots
                </h2>
                <div className="grid grid-cols-4 gap-3">
                  {gallery.map((shot, index) => (
                    <button
                      key={shot.full}
                      onClick={() => showImage(shot.full)}
                      aria-label={index === 0 ? 'Show main artwork' : `Show screenshot ${index}`}
                      aria-pressed={activeImage === shot.full}
                      className={`relative aspect-video rounded-xl overflow-hidden border transition-all ${
                        activeImage === shot.full
                          ? 'border-cyan-400 ring-2 ring-cyan-500/30'
                          : 'border-slate-800 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ImageWithFallback
                        src={shot.thumbnail}
                        alt=""
                        fallbackTitle={index === 0 ? 'Artwork' : `Screenshot ${index}`}
                        className="w-full h-full object-cover"
                        containerClassName="w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* About the Game */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-white/[0.08] backdrop-blur-md">
              <h2 className="text-xl font-bold text-white font-display mb-4">
                About {game.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line">
                {getGameAbout(game)}
              </p>
            </div>

            {/* PC System Requirements */}
            {!hasRequirements ? (
              <section aria-labelledby="pc-requirements-heading" className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/80">
                <div className="flex items-center gap-3 text-slate-400">
                  <Monitor className="w-5 h-5 text-slate-500 shrink-0" />
                  <div>
                    <h2 id="pc-requirements-heading" className="text-sm font-bold text-slate-300 font-display">
                      PC SYSTEM REQUIREMENTS
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      PC system requirements are currently unavailable for this title.
                    </p>
                  </div>
                </div>
              </section>
            ) : (
              <section aria-labelledby="pc-requirements-heading" className="p-6 sm:p-8 rounded-2xl bg-slate-900/50 border border-white/[0.08] backdrop-blur-md">
                <div className="flex flex-wrap items-center gap-2.5 mb-6 pb-4 border-b border-slate-800">
                  <Monitor className="w-5 h-5 text-cyan-400 shrink-0" />
                  <h2 id="pc-requirements-heading" className="text-lg sm:text-xl font-bold text-white font-display">
                    PC SYSTEM REQUIREMENTS
                  </h2>
                  {game.systemRequirements?.requirementsSource && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-cyan-400 border border-slate-700/60">
                      Source: {game.systemRequirements.requirementsSource}
                    </span>
                  )}
                </div>

                <div className={`grid grid-cols-1 ${minimum && recommended ? 'lg:grid-cols-2' : ''} gap-6`}>
                  {minimum && (
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800/60">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <h3 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-cyan-300 font-mono">
                          MINIMUM
                        </h3>
                      </div>
                      <SpecRows spec={minimum} />
                    </div>
                  )}

                  {recommended && (
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-800/60">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <h3 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-emerald-300 font-mono">
                          RECOMMENDED
                        </h3>
                      </div>
                      <SpecRows spec={recommended} />
                    </div>
                  )}
                </div>

                {/* Primary Can I Run This Action Bar */}
                <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-white font-bold block text-sm font-display">
                      Can your PC run this game?
                    </span>
                    <span className="text-slate-400 text-xs">
                      Check your hardware locally in the browser against these published specifications.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCheckerOpen(true)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>CAN I RUN THIS?</span>
                  </button>
                </div>
              </section>
            )}
          </div>

          {/* Right Column: Enquiry Box & Metadata */}
          <div className="space-y-6">
            {/* Action Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#111624] to-[#0d111b] border border-white/[0.12] shadow-2xl relative overflow-hidden">
              {/* Subtle top ambient glow */}
              <div className="absolute -top-16 -right-16 w-36 h-36 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

              {/* Manual Booking Information Banner */}
              <div className="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/30 mb-6">
                <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold mb-1">
                  <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Manual Booking & Direct Enquiry</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Submit an enquiry to request this title. Availability, manual payment, and key delivery are arranged directly with our support desk.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<MessageSquarePlus className="w-5 h-5" />}
                  onClick={() => openEnquiry(game)}
                  className="w-full font-bold"
                >
                  BOOK / ENQUIRE
                </Button>

                <Button
                  variant={wishlisted ? 'secondary' : 'outline'}
                  size="md"
                  icon={
                    <Heart
                      className={`w-4 h-4 ${
                        wishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
                      }`}
                    />
                  }
                  onClick={() => toggleWishlist(game)}
                  className="w-full"
                >
                  {wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                </Button>

                {hasRequirements && (
                  <button
                    type="button"
                    onClick={() => setIsCheckerOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 hover:border-cyan-500/60 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>CAN I RUN THIS?</span>
                  </button>
                )}

                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-1.5 py-2 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Title Link</span>
                </button>
              </div>

              {/* Feature Badges */}
              <div className="mt-6 pt-5 border-t border-slate-800 space-y-2.5 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Every request is confirmed by a person</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Nothing is charged on this site</span>
                </div>
              </div>
            </div>

            {/* Metadata Card */}
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4 text-xs">
              <h2 className="font-bold uppercase tracking-wider text-slate-300 font-mono pb-2 border-b border-slate-800">
                Game Details
              </h2>
              <dl className="space-y-4">
                {metadata.map((row) => (
                  <div key={row.label} className="flex justify-between gap-4">
                    <dt className="text-slate-400 shrink-0">{row.label}</dt>
                    <dd className="font-semibold text-slate-200 text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Similar Titles Section */}
        {similarGames.length > 0 && (
          <div className="mt-20 pt-12 border-t border-slate-800/80">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
                  Related Titles You May Like
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Matched by genre, launcher, developer and publisher
                </p>
              </div>
              <Link
                to={`/store?genre=${game.genre}`}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 font-mono text-right"
              >
                More {getGenreName(game.genre)} games &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {similarGames.map((similar) => (
                <GameCard key={similar.id} game={similar} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Can I Run This Modal */}
      {isCheckerOpen && <CanIRunThisModal game={game} onClose={() => setIsCheckerOpen(false)} />}
    </div>
  );
};
