import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets'
import BlurCircle from '../../components/BlurCircle'
import { StarIcon } from 'lucide-react'

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'

  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeMovies: 0,
    totalUsers: 0,
  })
  const [activeMovies, setActiveMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        setStats({
          totalBookings: 73,
          totalRevenue: 1060,
          activeMovies: 3,
          totalUsers: 43,
        })
        setActiveMovies(dummyShowsData.slice(0, 3))
      } catch (error) {
        console.error('Dashboard fetch error:', error)
      } finally {
        setIsLoading(false)
      }
    }
    getDashboardData()
  }, [])

  const statCards = [
    {
      label: 'Total Bookings',
      value: stats.totalBookings,
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' />
        </svg>
      ),
    },
    {
      label: 'Total Revenue',
      value: `${currency}${stats.totalRevenue.toLocaleString()}`,
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
      ),
    },
    {
      label: 'Active Movies',
      value: stats.activeMovies,
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z' />
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
        </svg>
      ),
    },
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: (
        <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
          <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' />
        </svg>
      ),
    },
  ]

  if (isLoading) return (
    <div className='min-h-screen bg-[#0f0f0f] flex items-center justify-center'>
      <p className='text-white text-lg'>Loading...</p>
    </div>
  )

  return (
    
  <div className='relative flex flex-wrap gap-4 mt-6'>

    {/* Background Blur Circles */}
    <BlurCircle top='-100px' left='0' />
  

    {/* Heading */}
    <h1 className='text-2xl font-semibold mb-6'>
      Admin <span className='text-red-400 underline'>Dashboard</span>
    </h1>

    {/* Stats Cards */}
    <div className='flex flex-wrap gap-4 w-full'>
      {statCards.map((stat, index) => (
        <div
          key={index}
          className='flex items-center 
          justify-between px-4 py-3 bg-primary/10 border border-primary/20 rounded-md max-w-50 w-full'
        >
          <div>
            <p className='text-sm text-gray-400 mb-2'>{stat.label}</p>
            <p className='text-3xl font-bold text-white'>{stat.value}</p>
          </div>
          <div className='text-gray-400 border border-gray-700 rounded-full p-2'>
            {stat.icon}
          </div>
        </div>
      ))}
    </div>

    {/* Active Movies */}
    <h2 className='text-lg font-semibold mb-4'>Active Movies</h2>
    <div className='relative flex flex-wrap gap-6 mt-4 max-w-5xl'>
         <BlurCircle top='-100px' left='-10%' />
  

      {activeMovies.map((show, index) => (
        <div
          key={index}
          className='w-55 rounded-lg overflow-hidden
          h-full pb-3 bg-primary/10 border border-primary/20
          hover:-translate-y-1 transition duration-300'
        >
          <img
            src={show?.movie?.poster_path || show?.poster_path}
            alt={show?.movie?.title || show?.title}
            className='h-60
            w-full object-cover cursor-pointer'
          />
          
            <p className='font-medium p-2 truncate cursor-pointer'>
              {show?.movie?.title || show?.title}
            </p>
            <div className='flex items-center justify-between px-2 cursor-pointer'>
              <p className='text-lg font-medium'>
                {currency}{show?.showPrice ?? '29'}
              </p>
              <p className='flex items-center gap-1 text-sm 
              text-gray-400 mt-1 pr-1'>
           <StarIcon className='w-4 h-4 text-primary fill-primary' />
                {show?.movie?.vote_average.toFixed(1)}
                </p>
              </div>
          
            
          
        </div>
      ))}
    </div>
  </div>
)
 
}

export default Dashboard