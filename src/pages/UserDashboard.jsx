// src/pages/UserDashboard.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  // Sample data - will be replaced with API data
  const [stats] = useState({
    totalBookings: 12,
    upcomingSlots: 2,
    hoursPlayed: 24
  });

  const [upcomingBookings] = useState([
    {
      id: 1,
      courtName: 'Court A',
      date: '2026-04-10',
      startTime: '10:00 AM',
      endTime: '11:00 AM',
      status: 'Confirmed'
    },
    {
      id: 2,
      courtName: 'Court B',
      date: '2026-04-15',
      startTime: '03:00 PM',
      endTime: '04:00 PM',
      status: 'Confirmed'
    }
  ]);

  const handleBookNewSlot = () => {
    console.log('Navigate to booking page');
    // Will add navigation later
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Background Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative pt-24 md:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Welcome Back!
            </h1>
            <p className="text-gray-400 text-lg">
              Manage your bookings and reserve new slots
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Total Bookings */}
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 hover:border-gold-500/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Total Bookings</p>
                  <p className="text-4xl font-bold text-white">{stats.totalBookings}</p>
                </div>
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Upcoming Slots */}
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 hover:border-gold-500/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Upcoming Slots</p>
                  <p className="text-4xl font-bold text-white">{stats.upcomingSlots}</p>
                </div>
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Hours Played */}
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 hover:border-gold-500/40 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Hours Played</p>
                  <p className="text-4xl font-bold text-white">{stats.hoursPlayed}</p>
                </div>
                <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Ready for Your Next Game Section */}
          <div className="mb-12">
            <div className="bg-gradient-to-r from-gold-900/20 to-black rounded-2xl border border-gold-500/20 p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Ready for Your Next Game?
              </h2>
              <p className="text-gray-400 mb-6">
                Browse available slots and book your court now
              </p>
              <button
                onClick={handleBookNewSlot}
                className="px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-lg transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30"
              >
                Book New Slot →
              </button>
            </div>
          </div>

          {/* Upcoming Bookings Section */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Upcoming Bookings
            </h2>
            
            {upcomingBookings.length > 0 ? (
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 hover:border-gold-500/40 transition-all duration-300"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {booking.courtName}
                        </h3>
                        <p className="text-gray-400">
                          {booking.date} - {booking.startTime} - {booking.endTime}
                        </p>
                      </div>
                      <div>
                        <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-semibold">
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-12 text-center">
                <p className="text-gray-400">No upcoming bookings</p>
                <button
                  onClick={handleBookNewSlot}
                  className="mt-4 text-gold-400 hover:text-gold-300 font-semibold transition-colors"
                >
                  Book your first slot →
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;