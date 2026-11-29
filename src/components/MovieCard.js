import React from 'react'
import { IMG_CDN_URL } from '../utils/constants'

export const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null;

  return (
    <div className="relative shrink-0 w-[42%] sm:w-[30%] md:w-[calc((100%-5rem)/6)] rounded-md overflow-hidden cursor-pointer select-none transition-all duration-300 ease-out active:scale-95 md:active:scale-100 md:hover:scale-110 md:hover:-translate-y-2 md:hover:z-30 md:hover:shadow-2xl md:hover:shadow-black md:hover:ring-2 md:hover:ring-white/80 md:group-hover:opacity-60 md:hover:!opacity-100">
      <img
        className="w-full h-full object-cover transition-transform duration-300 ease-out md:hover:scale-105"
        alt="Movie Card"
        src={IMG_CDN_URL + posterPath}
        draggable="false"
      />
    </div>
  )
}