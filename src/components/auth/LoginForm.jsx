// src/components/auth/LoginForm.jsx
import React from 'react';

const LoginForm = ({ formData, onInputChange, onSubmit, onForgotPassword }) => {
  return (
    <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 md:p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Welcome Back!
        </h2>
        <p className="text-gray-400">
          Login to book your cricket slots instantly
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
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
          <div className="text-right mt-2">
            <button 
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-gold-400 hover:text-gold-300 transition-colors"
            >
              Forgot password?
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 mt-6"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;