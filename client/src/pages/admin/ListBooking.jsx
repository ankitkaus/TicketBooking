import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../../assets/assets'
import BlurCircle from '../../components/BlurCircle'

const ListBooking = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    setBookings(dummyBookingData)
  }, [])

  return (
    <div className='relative min-h-screen bg-[#0f0f0f] text-white p-8 overflow-hidden'>

      <BlurCircle top='-100px' right='-100px' />
      <BlurCircle bottom='-100px' left='-100px' />

      <h1 className='text-2xl font-semibold mb-6'>
        List <span className='text-red-400'>Bookings</span>
      </h1>

      <div className='rounded-xl overflow-hidden border border-gray-800'>

        {/* Header */}
        <div className='grid grid-cols-5 bg-[#3a1a1a] px-6 py-3'>
          <p className='text-sm font-medium text-white'>User Name</p>
          <p className='text-sm font-medium text-white'>Movie Name</p>
          <p className='text-sm font-medium text-white text-center'>Show Time</p>
          <p className='text-sm font-medium text-white text-center'>Seats</p>
          <p className='text-sm font-medium text-white text-center'>Amount</p>
        </div>

        {/* Rows */}
        {bookings.length === 0 ? (
          <div className='px-6 py-6 text-center text-gray-500 text-sm bg-[#1a1a1a]'>
            Koi booking nahi mili
          </div>
        ) : (
          bookings.map((booking, index) => (
            <div
              key={index}
              className={`grid grid-cols-5 px-6 py-4 border-t border-gray-800 items-center ${
                index % 2 === 0 ? 'bg-[#1a1a1a]' : 'bg-[#161616]'
              }`}
            >
              {/* User Name */}
              <p className='text-sm text-gray-200'>
                {booking?.user?.name || 'N/A'}
              </p>

              {/* Movie Name */}
              <p className='text-sm text-gray-200'>
                {booking?.show?.movie?.title || 'N/A'}
              </p>

              {/* Show Time */}
              <p className='text-sm text-gray-400 text-center'>
                {booking?.show?.showDateTime
                  ? new Date(booking.show.showDateTime).toLocaleString('en-US', {
                      weekday: 'short',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                    })
                  : 'N/A'}
              </p>

              {/* Seats */}
              <p className='text-sm text-gray-400 text-center'>
                {booking?.bookedSeats?.join(', ') || 'N/A'}
              </p>

              {/* Amount */}
              <p className='text-sm text-gray-400 text-center'>
                {currency} {booking?.amount ?? '—'}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ListBooking