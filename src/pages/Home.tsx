import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { HowItWorksSection } from '../components/home/HowItWorksSection';
import { FeaturedSection } from '../components/home/FeaturedSection';
import { PlatformSection } from '../components/home/PlatformSection';
import { GenreSection } from '../components/home/GenreSection';
import { PopularSection } from '../components/home/PopularSection';
import { ValueProps } from '../components/home/ValueProps';
import { catalogService } from '../services/catalogService';
import { SEO } from '../components/common/SEO';
import { useCatalogVersion } from '../hooks/useCatalogVersion';

export const Home: React.FC = () => {
  useCatalogVersion();

  return (
    <div className="flex flex-col min-h-screen">
      <SEO
        title="Curated PC Digital Game Catalog"
        description={`Discover ${catalogService.getAllGames().length} PC games on GameVault across Steam, Epic Games, Rockstar, EA, Ubisoft and Battle.net. Manual booking and personal enquiry assistance.`}
        canonicalUrl="/"
      />
      <HeroSection />
      <HowItWorksSection />
      <FeaturedSection games={catalogService.getFeaturedGames(6)} />
      <PlatformSection />
      <GenreSection />
      <PopularSection games={catalogService.getPopularGames(4)} />
      <ValueProps />
    </div>
  );
};
