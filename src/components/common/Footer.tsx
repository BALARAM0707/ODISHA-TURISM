import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-ochre font-bold mb-4">About Odisha Tourism</h3>
            <p className="text-gray-400">
              Explore the cultural heritage, spiritual sites, and natural beauty of Odisha with our comprehensive tourism platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-ochre font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-ochre transition">Home</a></li>
              <li><a href="/spiritual" className="hover:text-ochre transition">Spiritual Sites</a></li>
              <li><a href="/beaches" className="hover:text-ochre transition">Beaches</a></li>
              <li><a href="/wildlife" className="hover:text-ochre transition">Wildlife</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-ochre font-bold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex gap-2">
                <Phone size={18} className="text-terracotta" />
                <span>+91-674-XXX-XXXX</span>
              </li>
              <li className="flex gap-2">
                <Mail size={18} className="text-terracotta" />
                <span>info@odishatourism.com</span>
              </li>
              <li className="flex gap-2">
                <MapPin size={18} className="text-terracotta" />
                <span>Bhubaneswar, Odisha</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-ochre font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="hover:text-ochre transition">
                <Facebook size={24} />
              </a>
              <a href="#" className="hover:text-ochre transition">
                <Instagram size={24} />
              </a>
              <a href="#" className="hover:text-ochre transition">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-400">
            © 2024 Odisha Smart Tourism Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
