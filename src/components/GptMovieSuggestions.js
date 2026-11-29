import { useState } from "react";
import { useSelector } from "react-redux";
import { IMG_CDN_URL } from "../utils/constants";

const GptMovieSuggestions = () => {
  const { movieNames, movieResults } = useSelector((store) => store.gpt);
  const [activeCard, setActiveCard] = useState(null);

  if (!Array.isArray(movieNames) || !Array.isArray(movieResults)) return null;

  const toggleCard = (key) => {
    setActiveCard((prev) => (prev === key ? null : key));
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 m-3 sm:m-4 md:mx-8 bg-black/65 backdrop-blur-sm text-white rounded-xl border border-white/10 shadow-2xl">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-6">
        {movieNames.map((movieName, index) => {
          const rawResult = movieResults[index];
          const movie = Array.isArray(rawResult) ? rawResult[0] : rawResult;

          if (!movie || !movie.poster_path) return null;

          const cardKey = movie.id || movieName;
          const isOpen = activeCard === cardKey;

          return (
            <div key={cardKey} className="flex flex-col space-y-1.5 sm:space-y-2">
              <h3 className="text-xs sm:text-sm md:text-base font-semibold truncate">
                {movie.title || movieName}
              </h3>

              {/* Poster in front, Overview behind (tap on mobile, hover on desktop) */}
              <div
                onClick={() => toggleCard(cardKey)}
                className="group relative aspect-[2/3] w-full rounded-lg overflow-hidden bg-neutral-900 shadow-lg cursor-pointer select-none"
              >
                {/* Back layer: Overview */}
                <div className="absolute inset-0 p-2.5 sm:p-3 overflow-y-auto text-[11px] sm:text-xs md:text-sm text-neutral-200 leading-relaxed bg-black/90">
                  {movie.overview || "No overview available."}
                </div>

                {/* Front layer: Poster */}
                <img
                  src={IMG_CDN_URL + movie.poster_path}
                  alt={movie.title || movieName}
                  className={`relative z-10 h-full w-full object-cover transition-opacity duration-300 md:group-hover:opacity-15 ${
                    isOpen ? "opacity-15" : "opacity-100"
                  }`}
                />

                {/* Subtle mobile hint badge */}
                {!isOpen && (
                  <span className="md:hidden absolute bottom-2 right-2 z-20 px-1.5 py-0.5 text-[10px] font-medium rounded bg-black/75 text-white/90 border border-white/15">
                    Tap for info
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GptMovieSuggestions;