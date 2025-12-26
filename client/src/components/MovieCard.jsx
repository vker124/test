import React from "react"
import { StarIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"
import timeFormat from "../lib/timeFormat"

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()

  const goToMovie = () => {
    navigate(`/movies/${movie._id}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex flex-col justify-between p-3 bg-gray-800 rounded-2xl transition duration-300 hover:-translate-y-1 w-64 text-left">
      <img
        onClick={goToMovie}
        src={movie.backdrop_path}
        alt={movie.title}
        className="h-52 w-full rounded-lg object-cover object-bottom cursor-pointer"
      />

      <p className="mt-2 w-full truncate font-semibold">
        {movie.title}
      </p>

      <p className="mt-2 w-full text-sm text-gray-400">
        {new Date(movie.release_date).getFullYear()} •{" "}
        {movie.genres?.slice(0, 2).map((gen) => gen.name).join(" | ") || "No Genre"} •{" "}
        {timeFormat(movie.runtime)}
      </p>

      <div className="mt-4 flex w-full items-center justify-between pb-3">
        <button
          onClick={goToMovie}
          className="cursor-pointer rounded-full bg-primary px-4 py-2 text-xs font-medium transition hover:bg-primary-dull"
        >
          Buy Tickets
        </button>

        <p className="mt-1 flex items-center gap-1 pr-1 text-sm text-gray-400">
          <StarIcon className="h-4 w-4 fill-primary text-primary" />
          {movie.vote_average?.toFixed(1)}
        </p>
      </div>
    </div>
  )
}

export default MovieCard
