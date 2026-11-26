import React from 'react';
import { CinematicHero } from '../components/home/CinematicHero';
import { BrandIntroduction } from '../components/home/BrandIntroduction';
import { ExploreCollections } from '../components/home/ExploreCollections';
import { CategoryExplorer } from '../components/home/CategoryExplorer';
import { TheArtOfGold } from '../components/home/TheArtOfGold';
import { DiamondCollection } from '../components/home/DiamondCollection';
import { BridalExperience } from '../components/home/BridalExperience';
import { CraftsmanshipStory } from '../components/home/CraftsmanshipStory';
import { PersonalizedJewellery } from '../components/home/PersonalizedJewellery';
import { BrandHeritageStory } from '../components/home/BrandHeritageStory';

export const HomePage: React.FC = () => {
  return (
    <div className="w-full bg-obsidian-950">
      <CinematicHero />
      <BrandIntroduction />
      <ExploreCollections />
      <CategoryExplorer />
      <TheArtOfGold />
      <DiamondCollection />
      <BridalExperience />
      <CraftsmanshipStory />
      <PersonalizedJewellery />
      <BrandHeritageStory />
    </div>
  );
};
