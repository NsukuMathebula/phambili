import React, { useState } from 'react';
import { Calendar, Sun, Leaf, Snowflake, Flower, Search, Filter, Star, TrendingUp } from 'lucide-react';
import { seasonInfo, getCurrentSeason } from '../data/seasons';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const seasonIcons = {
  summer: Sun,
  autumn: Leaf,
  winter: Snowflake,
  spring: Flower,
};

const seasonGradients = {
  summer: 'from-orange-400 to-red-500',
  autumn: 'from-amber-400 to-orange-600',
  winter: 'from-blue-400 to-indigo-600',
  spring: 'from-green-400 to-emerald-600',
};

export function SeasonalGuide() {
  const [selectedSeason, setSelectedSeason] = useState<string>(getCurrentSeason());
  const [searchTerm, setSearchTerm] = useState('');
  const [showInSeasonOnly, setShowInSeasonOnly] = useState(false);
  const { addToCart } = useCart();
  
  const currentSeason = getCurrentSeason();

  const getProductsForSeason = (season: string) => {
    return products.filter(product => product.seasons.includes(season as any));
  };

  const getFilteredProducts = () => {
    let filtered = products;
    
    if (showInSeasonOnly) {
      filtered = filtered.filter(product => product.seasons.includes(currentSeason as any));
    }
    
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const getSeasonalTips = (season: string) => {
    const tips = {
      summer: [
        "Perfect time for tropical fruits like mangoes and pineapples",
        "Stay hydrated with water-rich fruits",
        "Great season for outdoor grilling with fresh vegetables"
      ],
      autumn: [
        "Harvest season brings the best prices",
        "Perfect time for preserving and canning",
        "Root vegetables are at their peak"
      ],
      winter: [
        "Citrus fruits boost your immune system",
        "Hearty vegetables perfect for soups and stews",
        "Storage crops like potatoes are abundant"
      ],
      spring: [
        "Fresh greens and herbs are emerging",
        "Perfect time to start your garden",
        "Light, fresh flavors after winter"
      ]
    };
    return tips[season as keyof typeof tips] || [];
  };

  return (
    <section id="seasons" className="py-16 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            <Calendar className="inline-block h-10 w-10 mr-3 text-green-600" />
            Interactive Seasonal Guide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover what's fresh, when it's best, and how to make the most of South Africa's seasonal bounty.
          </p>
          
          {/* Current Season Highlight */}
          <div className={`inline-flex items-center px-8 py-4 rounded-2xl bg-gradient-to-r ${seasonGradients[currentSeason as keyof typeof seasonGradients]} text-white font-bold text-lg shadow-lg`}>
            <Star className="h-6 w-6 mr-3" />
            Currently in {seasonInfo[currentSeason].name} Season ({seasonInfo[currentSeason].months})
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for produce..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            
            {/* Filters */}
            <div className="flex items-center gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showInSeasonOnly}
                  onChange={(e) => setShowInSeasonOnly(e.target.checked)}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-700">In-season only</span>
              </label>
              
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {getFilteredProducts().length} products
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Season Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {Object.entries(seasonInfo).map(([seasonKey, season]) => {
            const Icon = seasonIcons[seasonKey as keyof typeof seasonIcons];
            const isSelected = selectedSeason === seasonKey;
            const isCurrent = currentSeason === seasonKey;

            return (
              <button
                key={seasonKey}
                onClick={() => setSelectedSeason(seasonKey)}
                className={`relative p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  isSelected 
                    ? `bg-gradient-to-br ${seasonGradients[seasonKey as keyof typeof seasonGradients]} text-white shadow-xl` 
                    : 'bg-white hover:bg-gray-50 shadow-md'
                }`}
              >
                {isCurrent && (
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                    NOW
                  </div>
                )}
                <div className="flex flex-col items-center">
                  <Icon className={`h-8 w-8 mb-3 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                  <h3 className={`text-lg font-bold mb-1 ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                    {season.name}
                  </h3>
                  <p className={`text-sm ${isSelected ? 'text-white/90' : 'text-gray-600'}`}>
                    {season.months}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Season Details */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
          <div className={`bg-gradient-to-r ${seasonGradients[selectedSeason as keyof typeof seasonGradients]} text-white p-8`}>
            <div className="flex items-center mb-4">
              {React.createElement(seasonIcons[selectedSeason as keyof typeof seasonIcons], { className: "h-12 w-12 mr-4" })}
              <div>
                <h3 className="text-3xl font-bold">{seasonInfo[selectedSeason].name} Season</h3>
                <p className="text-xl opacity-90">{seasonInfo[selectedSeason].months}</p>
              </div>
            </div>
            <p className="text-lg opacity-90 mb-6">{seasonInfo[selectedSeason].description}</p>
            
            {/* Seasonal Tips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getSeasonalTips(selectedSeason).map((tip, index) => (
                <div key={index} className="bg-white/20 rounded-lg p-4">
                  <div className="flex items-start">
                    <TrendingUp className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Products for Selected Season */}
          <div className="p-8">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">
              Available in {seasonInfo[selectedSeason].name}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getProductsForSeason(selectedSeason).map(product => (
                <div key={product.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h5 className="font-semibold text-gray-900 mb-1">{product.name}</h5>
                    <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-green-600">R{product.price.toFixed(2)}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition-colors text-sm"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Products with Search/Filter */}
        {(searchTerm || showInSeasonOnly) && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-2xl font-bold text-gray-900 mb-6">
              {searchTerm ? `Search Results for "${searchTerm}"` : 'In-Season Products'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {getFilteredProducts().map(product => {
                const isInSeason = product.seasons.includes(currentSeason as any);
                return (
                  <div key={product.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow relative">
                    {isInSeason && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center z-10">
                        <Leaf className="h-3 w-3 mr-1" />
                        In Season
                      </div>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h5 className="font-semibold text-gray-900 mb-1">{product.name}</h5>
                      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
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
                        <span className="text-lg font-bold text-green-600">R{product.price.toFixed(2)}</span>
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition-colors text-sm"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {getFilteredProducts().length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products match your search criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}