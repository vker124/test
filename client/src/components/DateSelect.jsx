import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'

import BlurCircle from './BlurCircle'

const DateSelect = ({ dateTime = {} }) => {
  const navigate = useNavigate()

  const [selected, setSelected] = useState(null)

  const onBookHandler = () => {
    if (!selected) {
      return toast('Please select a date')
    }

    navigate(`/movies/${id}/${selected}`)
    scrollTo(0, 0)
  }

  return (
    <section id="dateSelect" className="mt-20">
      <div
        className="
          relative mx-auto max-w-6xl
          flex items-center justify-between gap-10
          rounded-2xl px-10 py-6
          bg-gradient-to-r
          from-[#1a070a]
          via-[#3b0d14]
          to-[#1a070a]
          backdrop-blur-md
          shadow-[0_0_60px_rgba(255,0,0,0.12)]
        "
      >
        <BlurCircle
          top="-90px"
          left="-90px"
          className="pointer-events-none opacity-60"
        />

        <BlurCircle
          top="70px"
          right="-70px"
          className="pointer-events-none opacity-50"
        />

        <div>
          <p className="mb-4 text-lg font-semibold text-white/90">
            Choose Date
          </p>

          <div className="flex items-center gap-6 text-sm text-white/80">
            <button
              aria-label="Previous dates"
              className="transition hover:text-white"
            >
              <ChevronLeftIcon />
            </button>

            <div className="flex gap-4">
              {Object.keys(dateTime).map((date) => (
                <button
                  key={date}
                  onClick={() => setSelected(date)}
                  className={`
                    flex flex-col items-center justify-center
                    h-14 w-14 aspect-square rounded-xl
                    cursor-pointer
                    transition-all duration-200
                    ${
                      selected === date
                        ? 'bg-primary text-white border border-primary/70 shadow-md'
                        : 'border border-white/10 text-white/80 hover:bg-white/10'
                    }
                  `}
                >
                  <span className="font-semibold">
                    {new Date(date).getDate()}
                  </span>

                  <span className="text-xs">
                    {new Date(date).toLocaleDateString('en-US', {
                      month: 'short',
                    })}
                  </span>
                </button>
              ))}
            </div>

            <button
              aria-label="Next dates"
              className="transition hover:text-white"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <button
          onClick={onBookHandler}
          className="
            bg-gradient-to-r from-[#ff4d4d] to-[#e63939]
            px-9 py-3
            rounded-xl
            text-white font-medium
            shadow-[0_4px_20px_rgba(255,77,77,0.35)]
            transition
            hover:brightness-110
          "
        >
          Book Now
        </button>
      </div>
    </section>
  )
}

export default DateSelect
