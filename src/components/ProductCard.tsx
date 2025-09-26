import React from 'react';
import { Plus, Leaf } from 'lucide-react';
import { Product } from '../types';
import { seasonInfo, getCurrentSeason } from '../data/seasons';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const currentSeason = getCurrentSeason();
  const isInSeason = product.seasons.includes(currentSeason as any);
  
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {isInSeason && (
          <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
            <Leaf className="h-3 w-3 mr-1" />
            In Season
          </div>
        )}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            product.category === 'fruit' 
              ? 'bg-orange-100 text-orange-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {product.seasons.map(season => (
            <span
              key={season}
              className={`px-2 py-1 rounded text-xs font-medium border ${seasonInfo[season].color}`}
            >
              {seasonInfo[season].name}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-green-600">R{product.price.toFixed(2)}</span>
            <span className="text-gray-500 text-sm ml-2">{product.unit}</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="bg-green-600 text-white px-3 py-1.5 rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center text-sm"
          >
            <Plus className="h-3 w-3 mr-1" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}