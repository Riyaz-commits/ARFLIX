import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addMustWatchMovies } from "../utils/moviesSlice";

const useMustWatchMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getMustWatchMovies = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/top_rated",
          API_OPTIONS
        );
        const json = await data.json();
        console.log(json.results)
        dispatch(addMustWatchMovies(json.results));
      } catch (err) {
        console.error(err);
      }
    };

    getMustWatchMovies();
  }, [dispatch]);
};

export default useMustWatchMovies;