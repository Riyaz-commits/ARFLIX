import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useMustWatchMovies from "../hooks/useMustWatchMovies";
import GPTSearch from "./GPTSearch";
import { useSelector } from "react-redux";

const Browse = () => {
  const showGptSearch = useSelector(store => store.gpt.showGptSearch)
  useNowPlayingMovies();
  usePopularMovies();
  useMustWatchMovies()

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black pt-14 md:pt-0">
      <Header />

      {showGptSearch ? (<GPTSearch />) :
        (<>
          <MainContainer />
          <SecondaryContainer />
        </>
        )
      }
    </div>
  );
};

export default Browse;