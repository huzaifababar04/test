// src/pages/AuthPage.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import LoginForm from '../components/auth/LoginForm';
import SignupForm from '../components/auth/SignupForm';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';
import OtpVerificationForm from '../components/auth/OtpVerificationForm';
import ResetPasswordForm from '../components/auth/ResetPasswordForm';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showOtpVerification, setShowOtpVerification] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login:', { email: formData.email, password: formData.password });
      // API call for login will go here
    } else {
      console.log('Signup:', formData);
      // API call for signup will go here
    }
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    console.log('Forgot Password Request for:', forgotPasswordEmail);
    // API call to send OTP will go here
    alert(`OTP sent to ${forgotPasswordEmail}`);
    setShowOtpVerification(true);
  };

  const handleOtpVerificationSubmit = (e) => {
    e.preventDefault();
    console.log('Verifying OTP:', { email: forgotPasswordEmail, otp: otpCode });
    // API call to verify OTP will go here
    if (otpCode.length === 6) {
      alert('OTP verified successfully! Please set your new password.');
      setShowOtpVerification(false);
      setShowResetPassword(true);
    } else {
      alert('Please enter a valid 6-digit OTP');
    }
  };

  const handleResetPasswordSubmit = (newPassword) => {
    console.log('Resetting password for:', { email: forgotPasswordEmail, newPassword });
    // API call to reset password will go here
    alert('Password reset successfully! Please login with your new password.');
    // Reset all states and go back to login
    setShowResetPassword(false);
    setShowForgotPassword(false);
    setShowOtpVerification(false);
    setForgotPasswordEmail('');
    setOtpCode('');
  };

  const handleBackToLogin = () => {
    setShowForgotPassword(false);
    setShowOtpVerification(false);
    setShowResetPassword(false);
    setForgotPasswordEmail('');
    setOtpCode('');
  };

  const handleBackToForgotPassword = () => {
    setShowOtpVerification(false);
    setOtpCode('');
  };

  const handleResendOtp = () => {
    console.log('Resending OTP to:', forgotPasswordEmail);
    alert(`New OTP sent to ${forgotPasswordEmail}`);
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setOtpCode(value);
  };

  // Background Effects Component (reusable)
  const BackgroundEffects = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 -left-20 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl"></div>
    </div>
  );

  // If showing Reset Password form
  if (showResetPassword) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <BackgroundEffects />
        <div className="relative pt-24 md:pt-32 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full mx-auto">
            <ResetPasswordForm
              email={forgotPasswordEmail}
              onSubmit={handleResetPasswordSubmit}
              onBackToLogin={handleBackToLogin}
            />
          </div>
        </div>
      </div>
    );
  }

  // If showing OTP verification form
  if (showOtpVerification) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <BackgroundEffects />
        <div className="relative pt-24 md:pt-32 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full mx-auto">
            <OtpVerificationForm
              email={forgotPasswordEmail}
              otp={otpCode}
              onOtpChange={handleOtpChange}
              onSubmit={handleOtpVerificationSubmit}
              onResendOtp={handleResendOtp}
              onBackToForgotPassword={handleBackToForgotPassword}
            />
          </div>
        </div>
      </div>
    );
  }

  // If showing forgot password form
  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <BackgroundEffects />
        <div className="relative pt-24 md:pt-32 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
          <div className="max-w-md w-full mx-auto">
            <ForgotPasswordForm
              email={forgotPasswordEmail}
              onEmailChange={(e) => setForgotPasswordEmail(e.target.value)}
              onSubmit={handleForgotPasswordSubmit}
              onBackToLogin={handleBackToLogin}
            />
          </div>
        </div>
      </div>
    );
  }

  // Otherwise show Login/Signup form
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <BackgroundEffects />
      
      <div className="relative pt-24 md:pt-32 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="max-w-md w-full mx-auto">
          {/* Toggle Buttons */}
          <div className="flex gap-2 p-1 bg-gray-900/50 backdrop-blur-sm rounded-xl mb-8 border border-gold-500/20">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                isLogin
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-lg shadow-gold-500/25'
                  : 'text-gray-400 hover:text-gold-400'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                !isLogin
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-lg shadow-gold-500/25'
                  : 'text-gray-400 hover:text-gold-400'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Conditional Form Rendering */}
          {isLogin ? (
            <LoginForm
              formData={formData}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onForgotPassword={() => setShowForgotPassword(true)}
            />
          ) : (
            <SignupForm
              formData={formData}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
            />
          )}

          {/* Switch between Login and Signup */}
          <div className="text-center mt-6">
            <p className="text-gray-400">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-gold-400 hover:text-gold-300 font-semibold transition-colors"
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;