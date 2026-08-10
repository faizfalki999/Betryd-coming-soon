import React, { useEffect } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { StoryTiles } from '../components/home/StoryTiles';
import { LatestDrop } from '../components/home/LatestDrop';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { CollectionBanners } from '../components/home/CollectionBanners';
import { ColorFilterChips } from '../components/home/ColorFilterChips';
import { BrandEthos } from '../components/home/BrandEthos';

export const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full">
      {/* Full-bleed Hero Banner */}
      <HeroBanner />

      {/* Instagram Stories Row */}
      <StoryTiles />

      {/* Latest Drop 01 Grid */}
      <LatestDrop />

      {/* Shop by Category Large Tiles */}
      <CategoryGrid />

      {/* Curated Collection Editorial Banners */}
      <CollectionBanners />

      {/* Quick Color Filter Chips */}
      <ColorFilterChips />

      {/* Brand Ethos & Quality Pillars */}
      <BrandEthos />
    </div>
  );
};
