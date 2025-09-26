import React from 'react';
import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
import { SeasonalGuide } from '../components/SeasonalGuide';

export function Home() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <SeasonalGuide />
    </>
  );
}