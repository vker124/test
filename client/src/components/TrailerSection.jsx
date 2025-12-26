import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import ReactPlayer from 'react-player'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers?.[0])

  if (!currentTrailer) return null

  return (
    <div className="overflow-hidden px-6 py-20 md:px-16 lg:px-24 xl:px-44">
      <p className="mx-auto max-w-[960px] text-lg font-medium text-gray-300">
        Trailers
      </p>

      <div className="relative mx-auto mt-6 max-w-[960px]">
        <BlurCircle top="-100px" right="-100px" />


        <div className="aspect-video w-full overflow-hidden rounded-xl">
          <ReactPlayer
            url={currentTrailer.videoUrl}
            controls
            width="100%"
            height="100%"
          />
        </div>
      </div>
      <div className="group grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
  {dummyTrailers.map((trailer) => (
    <div
      key={trailer.image}
      className="relative cursor-pointer transition duration-300 hover:-translate-y-1 group-hover:not-hover:opacity-50 max-md:h-60 md:max-h-60"
      onClick={() => setCurrentTrailer(trailer)}
    >
      <img
        src={trailer.image}
        alt="trailer"
        className="h-full w-full rounded-lg object-cover brightness-75"
      />
      <PlayCircleIcon
        strokeWidth={1.6}
        className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 md:h-12 md:w-8"
      />
    </div>
  ))}
</div>
    </div>
  )
}

export default TrailerSection
