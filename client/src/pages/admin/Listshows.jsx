import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets'
import BlurCircle from '../../components/BlurCircle'

const ListShows = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'
  const [shows, setShows] = useState([])

  useEffect(() => {
    setShows(dummyShowsData)
  }, [])

  return (
    <div className='relative min-h-screen bg-[#0f0f0f] text-white p-8 overflow-hidden'>

      <BlurCircle top='-100px' right='-100px' />
      <BlurCircle bottom='-100px' left='-100px' />

      <h1 className='text-2xl font-semibold mb-6'>
        List <span className='text-red-400'>Shows</span>
      </h1>

      <div className='rounded-xl overflow-hidden border border-gray-800'>

        {/* Header */}
        <div className='grid grid-cols-4 bg-[#3a1a1a] px-6 py-3'>
          <p className='text-sm font-medium text-white'>Movie Name</p>
          <p className='text-sm font-medium text-white text-center'>Release Date</p>
          <p className='text-sm font-medium text-white text-center'>Runtime</p>
          <p className='text-sm font-medium text-white text-center'>Rating</p>
        </div>

        {/* Rows */}
        {shows.length === 0 ? (
          <div className='px-6 py-6 text-center text-gray-500 text-sm bg-[#1a1a1a]'>
            Koi show nahi mila
          </div>
        ) : (
          shows.map((show, index) => (
            <div
              key={index}
              className={`grid grid-cols-4 px-6 py-4 border-t border-gray-800 ${
                index % 2 === 0 ? 'bg-[#1a1a1a]' : 'bg-[#161616]'
              }`}
            >
              {/* Movie Name */}
              <p className='text-sm text-gray-200'>
                {show?.title || 'N/A'}
              </p>

              {/* Release Date */}
              <p className='text-sm text-gray-400 text-center'>
                {show?.release_date || 'N/A'}
              </p>

              {/* Runtime */}
              <p className='text-sm text-gray-400 text-center'>
                {show?.runtime ? `${show.runtime} min` : 'N/A'}
              </p>

              {/* Rating */}
              <p className='text-sm text-gray-400 text-center flex items-center justify-center gap-1'>
                <span className='text-red-400'>★</span>
                {show?.vote_average
                  ? (show.vote_average / 2).toFixed(1)
                  : 'N/A'}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ListShows