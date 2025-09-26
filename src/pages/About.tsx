import React from 'react';
import { Leaf, Users, Award, Truck, Heart, Shield } from 'lucide-react';

export function About() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Phambili Ngombono</h1>
          <p className="text-xl max-w-3xl mx-auto">
            "Phambili Ngombono" means "Forward with Vegetables" in Zulu. We're passionate about 
            bringing the freshest South African produce directly from local farms to your table.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 2020, Phambili Ngombono began as a small family business with a simple mission: 
                  to connect South African communities with the freshest, highest-quality produce from local farms.
                </p>
                <p>
                  We recognized that many families struggled to access fresh, affordable fruits and vegetables, 
                  especially those grown using sustainable farming practices. Our founders, who grew up in rural 
                  KwaZulu-Natal, understood the importance of supporting local farmers while providing urban 
                  communities with nutritious food options.
                </p>
                <p>
                  Today, we work with over 50 local farms across South Africa, from the wine regions of the 
                  Western Cape to the subtropical farms of KwaZulu-Natal, ensuring year-round availability 
                  of seasonal produce.
                </p>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-8">
              <img
                src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="South African farm"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Supporting Local Farmers</h3>
                <p className="text-gray-600">
                  We partner directly with farmers to ensure fair prices and sustainable practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything we do is guided by our commitment to quality, sustainability, and community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Freshness First</h3>
              <p className="text-gray-600">
                We harvest and deliver within 24-48 hours to ensure maximum freshness and nutritional value.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community Focus</h3>
              <p className="text-gray-600">
                Supporting local farmers and providing healthy food access to all South African communities.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600">
                Every product is carefully inspected and meets our strict quality standards before delivery.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Reliable Delivery</h3>
              <p className="text-gray-600">
                Fast, reliable delivery across major South African cities with temperature-controlled transport.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sustainability</h3>
              <p className="text-gray-600">
                Eco-friendly packaging and supporting farmers who use sustainable growing practices.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Food Safety</h3>
              <p className="text-gray-600">
                Strict food safety protocols and traceability from farm to your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our passionate team is dedicated to bringing you the best South African produce.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Thabo Mthembu</h3>
              <p className="text-green-600 font-medium mb-2">Founder & CEO</p>
              <p className="text-gray-600 text-sm">
                Grew up on a farm in KwaZulu-Natal and is passionate about connecting communities with fresh produce.
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Nomsa Dlamini</h3>
              <p className="text-green-600 font-medium mb-2">Head of Operations</p>
              <p className="text-gray-600 text-sm">
                Ensures our supply chain runs smoothly and maintains relationships with our farming partners.
              </p>
            </div>

            <div className="text-center">
              <img
                src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Team member"
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pieter van der Merwe</h3>
              <p className="text-green-600 font-medium mb-2">Quality Manager</p>
              <p className="text-gray-600 text-sm">
                Oversees quality control and ensures every product meets our high standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}