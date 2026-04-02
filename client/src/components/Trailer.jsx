import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const getYouTubeId = (url) => {  // ya youtube url se sirf video id nikalta hai 
  return url.split('v=')[1]?.split('&')[0]
}

const Trailer = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
      <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto mb-6'>
        Trailers
      </p>

      <div className="relative">
        <BlurCircle top="-100px" right="-100px" />

        {/* Main Player */}
        <div className="mx-auto w-full max-w-[960px] aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${getYouTubeId(currentTrailer.videoUrl)}?rel=0`}
            width="100%"
            height="100%"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; 
                   encrypted-media; gyroscope; picture-in-picture"
            className="rounded-lg"
          />
        </div>

        {/* Thumbnails */}
        <div className="group grid grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto">
          {dummyTrailers.map((trailer, index) => (
            <div
              key={index}
              onClick={() => setCurrentTrailer(trailer)}
              className={`relative flex-shrink-0 w-40 h-24 rounded-lg 
                cursor-pointer border-2 overflow-hidden transition-all
                ${currentTrailer.videoUrl === trailer.videoUrl
                  ? 'border-red-500 opacity-100'
                  : 'border-transparent opacity-50 hover:opacity-100'}`}
            >
              <img
                src={`https://img.youtube.com/vi/${getYouTubeId(trailer.videoUrl)}/mqdefault.jpg`}
                alt={`Trailer ${index + 1}`}
                className="rounded-lg w-ful h-full object-cover brightness-75"
              />
              <PlayCircleIcon strokeWidth={1.6} className='absolute top-1/2
              left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2
              -translate-y-1/2' />     {/* 1:42:25 */}
              
                          </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Trailer