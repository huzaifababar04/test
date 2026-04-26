// src/components/auth/SignupForm.jsx
import React from 'react';

const SignupForm = ({ formData, onInputChange, onSubmit }) => {
  return (
    <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 md:p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Create an Account
        </h2>
        <p className="text-gray-400">
          Join CricketBook and start booking courts today
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={onInputChange}
              className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
              placeholder="John"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={onInputChange}
              className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
              placeholder="Doe"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
            placeholder="you@example.com"
            required
          />
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onInputChange}
            className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
            placeholder="••••••••"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 mt-6"
        >
          Sign Up
        </button>

        {/* Terms & Conditions */}
        <p className="text-xs text-center text-gray-500 mt-4">
          By signing up, you agree to our{' '}
          <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-gold-400 hover:text-gold-300 transition-colors">
            Privacy Policy
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignupForm;