import React from 'react';
import { SeasonalGuide } from '../components/SeasonalGuide';
import { Calendar, Sun, Leaf, Snowflake, Flower } from 'lucide-react';
import { seasonInfo, getCurrentSeason } from '../data/seasons';

export function Seasons() {
  const currentSeason = getCurrentSeason();
  const season = seasonInfo[currentSeason];

  return (
    <div className="pt-16">
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">
            <Calendar className="inline-block h-10 w-10 mr-3" />
            Seasonal Produce Guide
          </h1>
          <p className="text-xl max-w-3xl mx-auto mb-6">
            South Africa's diverse climate zones provide fresh produce year-round. 
            Learn about our seasonal availability and plan your purchases with nature's calendar.
          </p>
          <div className={`inline-flex items-center px-6 py-3 rounded-full ${season.color} font-medium`}>
            <span className="mr-2">🍃</span>
            Currently in {season.name} Season ({season.months})
          </div>
        </div>
      </div>

      <SeasonalGuide />

      {/* Additional Seasonal Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Understanding South African Seasons</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              South Africa's seasons are opposite to the Northern Hemisphere, with unique growing patterns 
              influenced by diverse climate zones from Mediterranean to subtropical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Climate Zones</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-green-600">Western Cape</h4>
                  <p className="text-gray-600 text-sm">Mediterranean climate perfect for wine grapes, citrus, and stone fruits</p>
                </div>
                <div>
                  <h4 className="font-semibold text-green-600">KwaZulu-Natal</h4>
                  <p className="text-gray-600 text-sm">Subtropical conditions ideal for avocados, mangoes, and bananas</p>
                </div>
                <div>
                  <h4 className="font-semibold text-green-600">Highveld</h4>
                  <p className="text-gray-600 text-sm">Temperate climate suitable for apples, potatoes, and leafy greens</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Seasonal Benefits</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3 mt-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Peak Freshness</h4>
                    <p className="text-gray-600 text-sm">In-season produce is harvested at optimal ripeness</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3 mt-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Better Prices</h4>
                    <p className="text-gray-600 text-sm">Seasonal abundance means more affordable prices</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3 mt-1">
                    <Leaf className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Environmental Impact</h4>
                    <p className="text-gray-600 text-sm">Local seasonal produce reduces transportation emissions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}