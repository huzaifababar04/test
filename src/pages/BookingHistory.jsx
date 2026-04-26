// src/pages/BookingHistory.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const BookingHistory = () => {
  const [activeTab, setActiveTab] = useState('All');

  // Sample data - will be replaced with API data
  const [allBookings] = useState([
    {
      id: 1,
      courtName: 'Court B',
      date: '2026-04-15',
      startTime: '03:00 PM',
      endTime: '04:00 PM',
      location: 'Indoor Cricket Arena',
      price: 3000,
      status: 'Upcoming'
    },
    {
      id: 2,
      courtName: 'Court A',
      date: '2026-04-10',
      startTime: '10:00 AM',
      endTime: '11:00 AM',
      location: 'Indoor Cricket Arena',
      price: 2500,
      status: 'Upcoming'
    },
    {
      id: 3,
      courtName: 'Court B',
      date: '2026-04-05',
      startTime: '05:00 PM',
      endTime: '06:00 PM',
      location: 'Indoor Cricket Arena',
      price: 3500,
      status: 'Completed'
    },
    {
      id: 4,
      courtName: 'Court A',
      date: '2026-04-01',
      startTime: '02:00 PM',
      endTime: '03:00 PM',
      location: 'Indoor Cricket Arena',
      price: 3000,
      status: 'Completed'
    }
  ]);

  // Filter bookings based on active tab
  const getFilteredBookings = () => {
    if (activeTab === 'All') {
      return allBookings;
    }
    return allBookings.filter(booking => booking.status === activeTab);
  };

  const filteredBookings = getFilteredBookings();

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'Upcoming':
        return 'bg-blue-500/20 text-blue-400';
      case 'Completed':
        return 'bg-green-500/20 text-green-400';
      case 'Cancelled':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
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
          
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Booking History
            </h1>
            <p className="text-gray-400 text-lg">
              View and manage all your bookings
            </p>
          </div>

          {/* Tabs - Matching the toggle buttons style from dashboard */}
          <div className="flex gap-2 p-1 bg-gray-900/50 backdrop-blur-sm rounded-xl mb-8 border border-gold-500/20 w-fit">
            {['All', 'Upcoming', 'Completed', 'Cancelled'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-black shadow-lg shadow-gold-500/25'
                    : 'text-gray-400 hover:text-gold-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Bookings List - Same style as dashboard upcoming bookings */}
          {filteredBookings.length > 0 ? (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-6 hover:border-gold-500/40 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    {/* Left Section - Booking Details */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-bold text-white">
                          {booking.courtName}
                        </h3>
                        <span className={`px-3 py-1 rounded-lg text-sm font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      
                      <div className="space-y-2 text-gray-400">
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                          </svg>
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span>{booking.startTime} - {booking.endTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          </svg>
                          <span>{booking.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Price and Action */}
                    <div className="text-left md:text-right">
                      <div className="text-2xl font-bold text-gold-500 mb-3">
                        PKR {booking.price}
                      </div>
                      {booking.status === 'Upcoming' && (
                        <button className="px-4 py-2 border border-red-500/50 text-red-400 rounded-lg text-sm font-semibold hover:bg-red-500/10 transition-all duration-200">
                          Cancel Booking
                        </button>
                      )}
                      {booking.status === 'Completed' && (
                        <button className="px-4 py-2 bg-gradient-to-r from-gold-500 to-gold-600 text-black font-semibold rounded-lg text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-gold-500/25">
                          Book Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Empty State
            <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl border border-gold-500/20 p-12 text-center">
              <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <p className="text-gray-400 text-lg mb-2">No {activeTab !== 'All' ? activeTab.toLowerCase() : ''} bookings found</p>
              <p className="text-gray-500">Book your first slot to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingHistory;