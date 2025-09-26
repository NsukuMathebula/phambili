import React from 'react';
import { getCurrentSeason, seasonInfo } from '../data/seasons';

export function Hero() {
  const currentSeason = getCurrentSeason();
  const season = seasonInfo[currentSeason];

  return (
    <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Fresh South African Produce
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Delivering the finest fruits and vegetables from local farms to your table. 
          Taste the difference of truly fresh, seasonal produce.
        </p>
        
        <div className={`inline-flex items-center px-6 py-3 rounded-full ${season.color} font-medium mb-8`}>
          <span className="mr-2">🍃</span>
          Currently in {season.name} Season ({season.months})
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </button>
          <button
            onClick={() => document.getElementById('seasons')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
          >
            Seasonal Guide
          </button>
        </div>
      </div>
    </section>
  );
}