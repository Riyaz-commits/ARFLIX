import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addpopularMovies } from "../utils/moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const getPopularMovies = async () => {
      try {
        const data = await fetch(
          "https://api.themoviedb.org/3/movie/popular",
          API_OPTIONS
        );
        const json = await data.json();
        console.log(json.results)
        dispatch(addpopularMovies(json.results));
      } catch (err) {
        console.error(err);
      }
    };

    getPopularMovies();
  }, [dispatch]);
};

export default usePopularMovies;