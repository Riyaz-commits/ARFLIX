import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  if (!movies || movies.length === 0) return null;

  const mainMovie = movies[0];
  const { original_title, overview, id } = mainMovie;

  return (
    <div className="relative w-full overflow-hidden bg-black pt-14 md:pt-0">
      <VideoTitle title={original_title} overview={overview} />
      <VideoBackground movie_Id={id} />
    </div>
  );
};

export default MainContainer;