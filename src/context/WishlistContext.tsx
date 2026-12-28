import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Game } from '../types/game';
import { WishlistContextType } from '../types/cart';
import { catalogService } from '../services/catalogService';
import { useCatalogVersion } from '../hooks/useCatalogVersion';
import { useToast } from './ToastContext';

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_STORAGE_KEY = 'gamevault_wishlist_ids';

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const { showToast } = useToast();
  const catalogVersion = useCatalogVersion();

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  // Look up the saved games. IDs that are no longer in the catalog are not shown or counted.
  const wishlistGames = useMemo(
    () => wishlistIds.map((id) => catalogService.getGameById(id)).filter((game): game is Game => Boolean(game)),
    [wishlistIds, catalogVersion]
  );

  const isWishlisted = (gameId: string) => {
    return wishlistIds.includes(gameId);
  };

  const removeFromWishlist = (gameId: string) => {
    const game = catalogService.getGameById(gameId);
    setWishlistIds((prev) => prev.filter((id) => id !== gameId));
    showToast('Removed from Wishlist', `${game?.title || 'Game'} was removed.`, 'info');
  };

  const toggleWishlist = (game: Game) => {
    if (isWishlisted(game.id)) {
      removeFromWishlist(game.id);
      return;
    }
    setWishlistIds((prev) => (prev.includes(game.id) ? prev : [...prev, game.id]));
    showToast('Added to Wishlist', `${game.title} was added to your wishlist.`, 'success');
  };

  const clearWishlist = () => {
    setWishlistIds([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistGames,
        isWishlistOpen,
        setIsWishlistOpen,
        toggleWishlist,
        isWishlisted,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
