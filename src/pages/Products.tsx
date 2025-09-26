import React from 'react';
import { ProductGrid } from '../components/ProductGrid';

export function Products() {
  return (
    <div className="pt-16">
      <div className="bg-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Fresh Produce</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover our complete selection of premium fruits and vegetables, 
            carefully sourced from the finest South African farms.
          </p>
        </div>
      </div>
      <ProductGrid />
    </div>
  );
}