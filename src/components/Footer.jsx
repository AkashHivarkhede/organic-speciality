import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 py-16">
          {/* Logo & Description */}
          <div className="fade-in-up">
            <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Organic Speciality
            </div>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              Nature Powered, Science Perfected. Premium ingredients for the future of cosmetics.
            </p>
          </div>

          {/* Quick Links */}
          <div className="fade-in-up delay-1">
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="fade-in-up delay-2">
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Mission & Vision</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Values</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Quality Assurance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="fade-in-up delay-3">
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <div>Office No 4, unique estate,</div>
              <div>Beverly Park, Mira Road East Maharashtra 401105, India</div>
              <div className="space-y-1">
                <div>+91 90670 19950</div>
                <div>Sales@organicspeciality.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 pb-6 text-center text-gray-400">
          <p>&copy; 2024 Organic Speciality. All rights reserved. Nature Powered, Science Perfected.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;