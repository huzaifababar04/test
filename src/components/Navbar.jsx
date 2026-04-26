// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo on LEFT */}
          <Link to="/" className="flex-shrink-0 cursor-pointer">
            <h1 className="text-2xl md:text-3xl font-bold">
              <span className="text-gold-500">Court</span>
              <span className="text-white">Book</span>
            </h1>
          </Link>

          {/* Buttons on RIGHT */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <Link to="/auth">
              <button className="px-3 py-1.5 md:px-5 md:py-2 text-gold-400 hover:text-gold-300 font-medium text-sm md:text-base transition-all duration-200 hover:scale-105">
                Login
              </button>
            </Link>
            <Link to="/auth">
              <button className="px-4 py-1.5 md:px-6 md:py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-sm md:text-base transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-gold-500/25">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;