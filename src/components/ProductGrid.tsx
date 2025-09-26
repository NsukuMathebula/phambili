import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';
import { getCurrentSeason } from '../data/seasons';

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showInSeasonOnly, setShowInSeasonOnly] = useState(false);
  
  const currentSeason = getCurrentSeason();

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const seasonMatch = !showInSeasonOnly || product.seasons.includes(currentSeason as any);
    return categoryMatch && seasonMatch;
  });

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Fresh Produce</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our selection of premium fruits and vegetables, carefully sourced from local South African farms.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="fruit">Fruits</option>
              <option value="vegetable">Vegetables</option>
            </select>
          </div>
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showInSeasonOnly}
              onChange={(e) => setShowInSeasonOnly(e.target.checked)}
              className="rounded border-gray-300 text-green-600 focus:ring-green-500"
            />
            <span className="text-sm text-gray-700">Show in-season only</span>
          </label>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products match your current filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}