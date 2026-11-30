import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addMustWatchMovies } from "../utils/moviesSlice";

const useMustWatchMovies = () => {
  const dispatch = useDispatch();
  const mustWatchMovies = useSelector((store) => store.movies?.mustWatchMovies);

  useEffect(() => {
    if (mustWatchMovies) return;

    const getMustWatchMovies = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/top_rated",
          API_OPTIONS
        );
        const json = await data.json();
        dispatch(addMustWatchMovies(json.results));
      } catch (err) {
        console.error(err);
      }
    };

    getMustWatchMovies();
  }, [mustWatchMovies, dispatch]);
};

export default useMustWatchMovies;