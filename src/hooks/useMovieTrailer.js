import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movie_Id) => {
  const dispatch = useDispatch();
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useEffect(() => {
    if (!movie_Id || trailerVideo) return;

    const getMovieVideos = async () => {
      try {
        const data = await fetch(
          `https://api.themoviedb.org/3/movie/${movie_Id}/videos?language=en-US`,
          API_OPTIONS
        );
        const json = await data.json();

        if (!Array.isArray(json?.results)) {
          console.error("TMDB API Error:", json);
          return;
        }

        const filterTrailer = json.results.filter(
          (video) => video.type === "Trailer"
        );
        const trailer = filterTrailer.length
          ? filterTrailer[0]
          : json.results[0];

        dispatch(addTrailerVideo(trailer));
      } catch (err) {
        console.error("Failed to fetch trailer:", err);
      }
    };

    getMovieVideos();
  }, [movie_Id, trailerVideo, dispatch]);
};

export default useMovieTrailer;