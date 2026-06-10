import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-300
        ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}
      `}
    >
      <div className="container mx-auto px-5 sm:px-8 lg:px-16">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Organic Speciality Logo"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">

            <Link
              to="/"
              className={`
                font-medium
                transition-colors
                duration-200
                ${location.pathname === '/'
                  ? 'text-green-600'
                  : 'text-gray-700 hover:text-green-600'}
              `}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`
                font-medium
                transition-colors
                duration-200
                ${location.pathname === '/about'
                  ? 'text-green-600'
                  : 'text-gray-700 hover:text-green-600'}
              `}
            >
              About
            </Link>

            <Link
              to="/products"
              className={`
                font-medium
                transition-colors
                duration-200
                ${location.pathname === '/products'
                  ? 'text-green-600'
                  : 'text-gray-700 hover:text-green-600'}
              `}
            >
              Products
            </Link>

            <Link
              to="/contact"
              className={`
                font-medium
                transition-colors
                duration-200
                ${location.pathname === '/contact'
                  ? 'text-green-600'
                  : 'text-gray-700 hover:text-green-600'}
              `}
            >
              Contact
            </Link>

          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            className="
              md:hidden
              pb-6
              rounded-2xl
              bg-white/90
              backdrop-blur-md
              shadow-xl
            "
          >
            <div className="flex flex-col space-y-5 pt-5 px-5">

              <Link
                to="/"
                className="font-medium text-gray-700 hover:text-green-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>

              <Link
                to="/about"
                className="font-medium text-gray-700 hover:text-green-600"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>

              <Link
                to="/products"
                className="font-medium text-gray-700 hover:text-green-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>

              <Link
                to="/contact"
                className="font-medium text-gray-700 hover:text-green-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;