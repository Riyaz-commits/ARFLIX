import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movie_Id }) => {
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieTrailer(movie_Id);

  if (!trailerVideo?.key) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black md:aspect-auto md:h-screen">
      <iframe
        className="pointer-events-none h-full w-full scale-135 md:absolute md:top-1/2 md:left-1/2 md:h-[56.25vw] md:min-h-screen md:w-screen md:min-w-[177.77vh] md:-translate-x-1/2 md:-translate-y-1/2 md:scale-125"
        src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&loop=1&playlist=${trailerVideo.key}&controls=0&modestbranding=1&rel=0`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
};

export default VideoBackground;