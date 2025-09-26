import React from 'react';
import { Leaf, Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-green-600 p-2 rounded-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Phambili Ngombono</h3>
                <p className="text-sm text-gray-400">Fresh South African Produce</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Bringing you the freshest fruits and vegetables from local South African farms. 
              Quality produce, delivered fresh to your door.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 text-green-400" />
                <span className="text-sm">+27 11 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 text-green-400" />
                <span className="text-sm">orders@phambili.co.za</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-3 text-green-400 mt-0.5" />
                <span className="text-sm">123 Market Street<br />Johannesburg, Gauteng 2001</span>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Operating Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-3 text-green-400" />
                <div>
                  <div>Mon - Fri: 8:00 - 18:00</div>
                  <div>Saturday: 8:00 - 16:00</div>
                  <div>Sunday: 9:00 - 15:00</div>
                </div>
              </div>
            </div>
          </div>

          {/* Social & Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-pink-600 p-2 rounded-lg hover:bg-pink-700 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <div className="text-sm text-gray-400">
              <p className="mb-2">
                <strong>Delivery Areas:</strong><br />
                Johannesburg, Pretoria, Cape Town, Durban
              </p>
              <p>
                <strong>Free Delivery:</strong><br />
                Orders over R200
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Phambili Ngombono. All rights reserved. | Fresh produce delivery across South Africa</p>
        </div>
      </div>
    </footer>
  );
}