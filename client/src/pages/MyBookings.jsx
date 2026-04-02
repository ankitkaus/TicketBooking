import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../assets/assets'
import Loading from '../components/Loading'
import BlurCircle from '../components/BlurCircle'

const MyBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY

  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getMyBookings = async () => {
    setBookings(dummyBookingData)
    setIsLoading(false)
  }

  useEffect(() => {
    getMyBookings()
  }, [])

  return !isLoading ? (
    <div className='relative px-6 md:px-16 lg:px-40 pt-30 md:pt-40 min-h-[80vh]'>
      <BlurCircle top='100px' left='100px' />
      <div className=''>
        <BlurCircle bottom='0px' left='600px' />
      </div>

      <h1 className='text-lg font-semibold mb-4'>My Bookings</h1>

      {bookings.map((item, index) => (
        <div
          key={index}
          className='flex flex-col md:flex-row justify-between bg-primary/8 border border-primary/20 rounded-lg mt-4 p-2 max-w-3xl'
        >
          <div className='flex flex-col md:flex-row'>
            <img
              src={item.show.movie.poster_path}
              alt=''
              className='md:max-w-45 aspect-video h-auto object-cover object-bottom rounded'
            />

            {/* DETAILS */}
            <div className='flex flex-col p-4'>
              <p className='text-lg font-semibold'>{item.show.movie.title}</p>
              <p className='text-gray-400 text-sm'>{item.show.movie.runtime} min</p>
              <p className='text-gray-400 text-sm mt-auto'>{item.show.showDateTime}</p>
              <p className='text-gray-400 text-sm'>Price/seat: {currency}{item.show.showPrice}</p>
            </div>
          </div>

          <div className='flex flex-col p-4 md:items-end justify-between'>
            <div>
              <p className='text-sm text-gray-400'>Seats</p>
              <p className='font-semibold'>{item.bookedSeats.join(', ')}</p>
            </div>
            <div className='mt-2'>
              <p className='text-sm text-gray-400'>Total</p>
              <p className='font-semibold'>{currency}{item.amount}</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full mt-2 font-medium ${item.isPaid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {item.isPaid ? '✓ Paid' : '✗ Unpaid'}
            </span>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <Loading />
  )
}

export default MyBookings
