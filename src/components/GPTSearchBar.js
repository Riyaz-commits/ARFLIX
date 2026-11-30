import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import lang from "../utils/langugaeConstants";
import ai from "../utils/gemini";
import { searchMovieTMDB } from "../hooks/useSearchMovieTMDB";
import { addGeminiMovieResult } from "../utils/gptSlice";


const GPTSearchBar = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);
  const langKey = useSelector((store) => store.config?.lang || "en");
  const handleGptSearchClick = async () => {
    const query = searchText.current.value.trim();
    if (!query) return;
    const gptQuery =
      "Act as a movie recommendation system and suggest some movies for the query: " +
      query +
      ". Only give me names of 10 movies, comma separated like the example result given ahead. Example Result: TROY, 300, Avengers, RRR, Herapheri";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: gptQuery,
        config: {
          maxOutputTokens: 40,
          thinkingConfig: {
            thinkingLevel: "MINIMAL",
          },
        }
      });
      const rawText = response.text || "";
      const movieList = rawText
        .split(",")
        .map((movie) => movie.trim())
        .filter(Boolean);

      console.log(movieList);

      const gptMovieSuggestions = movieList.map((movie) => searchMovieTMDB(movie))

      const tmdbResults = await Promise.all(gptMovieSuggestions)

      console.log(tmdbResults)
      dispatch(addGeminiMovieResult({ movieNames: movieList, movieResults: tmdbResults, }))
    } catch (error) {
      console.error("Gemini search error:", error);
    }
  };

  return (
    <div className="pt-[35%] sm:pt-[20%] md:pt-[12%] flex justify-center px-4">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full md:w-1/2 bg-black/90 grid grid-cols-12 rounded-lg border border-white/15 shadow-2xl"
      >
        <input
          ref={searchText}
          type="text"
          className="col-span-9 p-3.5 md:p-4 m-2 md:m-3 rounded-md text-black placeholder-neutral-400 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-red-600 bg-green-50"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          type="button"
          onClick={handleGptSearchClick}
          className="col-span-3 m-2 md:m-3 py-2 px-3 md:px-4 bg-red-700 hover:bg-red-800 active:scale-95 text-white font-semibold text-sm md:text-base rounded-md cursor-pointer transition"
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GPTSearchBar;