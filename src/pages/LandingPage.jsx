// src/pages/LandingPage.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gold-900/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* Left Content */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white">Book Your Indoor</span>
                <br />
                <span className="text-gold-500">Cricket Slot</span>
                <br />
                <span className="text-white">in Seconds</span>
              </h1>
              <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-2xl mx-auto lg:mx-0">
                The easiest way to reserve your cricket court. Real-time availability, 
                instant booking, and secure payment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start">
                <button className="px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30">
                  Book Your Slot Now
                </button>
                <button className="px-8 py-3 border-2 border-gold-500 text-gold-400 font-semibold rounded-lg text-lg transition-all duration-200 hover:bg-gold-500/10 hover:scale-105">
                  View Dashboard
                </button>
              </div>
            </div>

            {/* Right Image/Illustration */}
            <div className="flex-1 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-gold-600/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="relative flex items-center justify-center w-full h-full">
                  {/* Cricket Bat SVG */}
                  <svg className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80" viewBox="0 0 200 200" fill="none">
                    <path d="M120 30 L180 90 L170 100 L110 40 Z" fill="#E8B317" stroke="#D4A017" strokeWidth="2"/>
                    <rect x="105" y="35" width="15" height="70" rx="3" fill="#8B4513" transform="rotate(-45 112 70)"/>
                    <circle cx="175" cy="95" r="12" fill="#FF4444" stroke="#CC0000" strokeWidth="2"/>
                    <path d="M185 85 L195 75 M195 85 L185 75" stroke="#CC0000" strokeWidth="2"/>
                    <ellipse cx="20" cy="170" rx="25" ry="15" fill="#F5F5DC" stroke="#D4A017" strokeWidth="2" transform="rotate(-30 20 170)"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              <span className="text-white">Why Choose </span>
              <span className="text-gold-500">CricketBook?</span>
            </h2>
            <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
              Everything you need for hassle-free court booking
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {/* Feature 1 */}
            <div className="group p-6 bg-gray-900/50 rounded-2xl border border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Easy Booking</h3>
              <p className="text-gray-400 leading-relaxed">
                View available slots in real-time and book instantly with just a few clicks
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 bg-gray-900/50 rounded-2xl border border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Secure Payment</h3>
              <p className="text-gray-400 leading-relaxed">
                Multiple payment options with secure transaction processing
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 bg-gray-900/50 rounded-2xl border border-gold-500/20 hover:border-gold-500/40 transition-all duration-300 hover:transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Confirmation</h3>
              <p className="text-gray-400 leading-relaxed">
                Get immediate booking confirmation and manage your reservations easily
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Play Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-gold-900/30 via-black to-gold-900/30 rounded-3xl p-8 md:p-12 border border-gold-500/20">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to Play?
              </h2>
              <p className="text-gray-400 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Join hundreds of cricket enthusiasts booking their favorite slots
              </p>
              
              <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-12">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold-500">100+</div>
                  <div className="text-gray-400 mt-1">Courts</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold-500">5000+</div>
                  <div className="text-gray-400 mt-1">Bookings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gold-500">4.8★</div>
                  <div className="text-gray-400 mt-1">Rating</div>
                </div>
              </div>

              <button className="px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30">
                Book Your First Slot →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gold-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                <span className="text-gold-500">Court</span>
                <span className="text-white">Book</span>
              </h3>
              <p className="text-gray-400 text-sm">
                The easiest way to book your cricket court online.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-gold-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-gold-500 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-gold-500 transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gold-500 transition-colors">Refund Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.803-5.884c1.513-3.66 1.666-7.862.428-11.417z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-gold-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gold-500/20 pt-8 text-center">
            <p className="text-gray-500 text-sm">© 2026 CricketBook. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;