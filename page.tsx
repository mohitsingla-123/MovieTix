'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface ConfirmationData {
  bookingId: string;
  paymentMethod: string;
  timestamp: string;
}

export default function BookingConfirmation() {
  const [confirmationData, setConfirmationData] = useState<ConfirmationData | null>(null);
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [seatBooking, setSeatBooking] = useState<any>(null);

  useEffect(() => {
    const confirmation = localStorage.getItem('confirmationData');
    const booking = localStorage.getItem('bookingDetails');
    const seats = localStorage.getItem('seatBooking');

    if (confirmation) setConfirmationData(JSON.parse(confirmation));
    if (booking) setBookingDetails(JSON.parse(booking));
    if (seats) setSeatBooking(JSON.parse(seats));
  }, []);

  const downloadTicket = () => {
    alert('Ticket PDF will be downloaded. Feature coming soon!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-24">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-6">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Booking Confirmed!</h1>
          <p className="text-white/70">Your movie tickets have been successfully booked</p>
        </div>

        {/* Booking ID Card */}
        {confirmationData && (
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8 mb-8">
            <div className="text-center">
              <p className="text-white/70 text-sm mb-2">Booking Reference</p>
              <p className="text-3xl font-bold text-cyan-400 font-mono">{confirmationData.bookingId}</p>
              <p className="text-white/50 text-sm mt-2">
                {new Date(confirmationData.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        )}

        {/* Booking Details */}
        {bookingDetails && seatBooking && (
          <div className="bg-white/5 rounded-xl border border-white/10 p-6 mb-8">
            <h2 className="text-white font-bold text-lg mb-6">Booking Details</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-white/60 text-sm mb-1">Movie</p>
                <p className="text-white font-semibold">{bookingDetails.movie}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Theatre</p>
                <p className="text-white font-semibold">{bookingDetails.theatre}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Show Time</p>
                <p className="text-white font-semibold">{bookingDetails.time}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">Seats</p>
                <p className="text-white font-semibold">{seatBooking.seats?.join(', ')}</p>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-white/10 pt-6">
              <div className="space-y-3">
                <div className="flex justify-between text-white/70">
                  <span>Regular Seats × {seatBooking.regularCount}</span>
                  <span>₹{seatBooking.regularCount * 200}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>VIP Seats × {seatBooking.vipCount}</span>
                  <span>₹{seatBooking.vipCount * 350}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Convenience Fee</span>
                  <span>₹{seatBooking.convenienceFee}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-3">
                  <span>Total Amount</span>
                  <span className="text-cyan-400">₹{seatBooking.total}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Information */}
        {confirmationData && (
          <div className="bg-white/5 rounded-xl border border-white/10 p-6 mb-8">
            <h3 className="text-white font-bold mb-4">Payment Information</h3>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <p className="text-white/60 text-sm">Payment Method</p>
                <p className="text-white font-semibold capitalize">{confirmationData.paymentMethod}</p>
              </div>
              <div className="text-green-500 text-2xl">✓</div>
            </div>
          </div>
        )}

        {/* Important Information */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 mb-8">
          <h3 className="text-white font-bold mb-3">Important Information</h3>
          <ul className="space-y-2 text-white/80 text-sm">
            <li>• Please arrive 15 minutes before the show time</li>
            <li>• Your tickets have been sent to your registered email</li>
            <li>• You can download your tickets from My Bookings</li>
            <li>• Show your booking reference at the theatre entrance</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={downloadTicket}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition"
          >
            Download Tickets
          </button>
          <Link
            href="/profile"
            className="flex-1 bg-white/10 border border-white/30 text-white font-bold py-3 rounded-lg hover:bg-white/20 transition text-center"
          >
            View My Bookings
          </Link>
          <Link
            href="/movies"
            className="flex-1 bg-white/10 border border-white/30 text-white font-bold py-3 rounded-lg hover:bg-white/20 transition text-center"
          >
            Book More Tickets
          </Link>
        </div>
      </div>
    </div>
  );
}
