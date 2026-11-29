import GptMovieSuggestions from "./GptMovieSuggestions";
import GPTSearchBar from "./GPTSearchBar";
import bgImage from "../img/netflix.jpg";

const GPTSearch = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <div className="fixed inset-0 z-0">
        <img
          src={bgImage}
          alt="Netflix Background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10">
        <GPTSearchBar />
        <GptMovieSuggestions />
      </div>
    </div>
  );
};

export default GPTSearch;