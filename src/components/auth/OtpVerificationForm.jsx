// src/components/auth/OtpVerificationForm.jsx
import React from 'react';

const OtpVerificationForm = ({ email, otp, onOtpChange, onSubmit, onResendOtp, onBackToForgotPassword }) => {
  return (
    <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 md:p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Verify OTP
        </h2>
        <p className="text-gray-400">
          We've sent a 6-digit verification code to
        </p>
        <p className="text-gold-400 font-semibold mt-1">
          {email}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        {/* OTP Input Field */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2 text-center">
            Enter OTP Code
          </label>
          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={onOtpChange}
            className="w-full px-4 py-3 bg-black/50 border border-gold-500/30 rounded-lg text-white placeholder-gray-500 text-center text-2xl tracking-widest focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
            placeholder="••••••"
            required
            autoFocus
          />
          <p className="text-sm text-gray-500 text-center mt-2">
            Enter the 6-digit code sent to your email
          </p>
        </div>

        {/* Verify OTP Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30 mt-6"
        >
          Verify OTP
        </button>
      </form>

      {/* Resend OTP and Back buttons */}
      <div className="text-center mt-6 space-y-3">
        <button
          onClick={onResendOtp}
          className="text-gold-400 hover:text-gold-300 transition-colors text-sm"
        >
          Resend OTP
        </button>
        <div>
          <button
            onClick={onBackToForgotPassword}
            className="text-gold-400 hover:text-gold-300 font-semibold transition-colors"
          >
            ← Back to Forgot Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerificationForm;