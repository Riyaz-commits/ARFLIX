import { useSelector } from 'react-redux';
import MovieList from './MovieList'

const SecondaryContainer = () => {

  const movies = useSelector((store) => store.movies);

  return (
    <div className='-mt-14 relative z-0 bg-black'>

      <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
      <MovieList title={"Riyaz Suggestions"} movies={movies.popularMovies} />
      <MovieList title={"Must Watch"} movies={movies.mustWatchMovies} />
      <MovieList title={"Horror"} movies={movies.nowPlayingMovies} />

    </div>
  )
}

export default SecondaryContainer;