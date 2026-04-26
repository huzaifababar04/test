// src/components/auth/ForgotPasswordForm.jsx
import React from 'react';

const ForgotPasswordForm = ({ email, onEmailChange, onSubmit, onBackToLogin }) => {
  return (
    <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 md:p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Forgot Password?
        </h2>
        <p className="text-gray-400">
          Enter your email address and we'll send you an OTP to reset your password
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
            value={email}
            onChange={onEmailChange}
            className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
            placeholder="you@example.com"
            required
            autoFocus
          />
        </div>

        {/* Send OTP Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 mt-6"
        >
          Send OTP
        </button>
      </form>

      {/* Back to Login Button */}
      <div className="text-center mt-6">
        <button
          onClick={onBackToLogin}
          className="text-gold-400 hover:text-gold-300 font-semibold transition-colors"
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPasswordForm;