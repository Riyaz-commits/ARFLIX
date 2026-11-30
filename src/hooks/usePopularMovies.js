import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addpopularMovies } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();
  const popularMovies = useSelector((store) => store.movies?.popularMovies);

  useEffect(() => {
    if (popularMovies) return;

    const getPopularMovies = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/popular",
          API_OPTIONS
        );
        const json = await data.json();
        dispatch(addpopularMovies(json.results));
      } catch (err) {
        console.error(err);
      }
    };

    getPopularMovies();
  }, [popularMovies, dispatch]);
};

export default usePopularMovies;