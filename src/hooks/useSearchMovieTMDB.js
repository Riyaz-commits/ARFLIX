// src/utils/searchMovieTMDB.js
import { API_OPTIONS } from "../utils/constants";

export const searchMovieTMDB = async (movieName) => {
  try {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movieName
      )}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS
    );
    const json = await data.json();

    if (!Array.isArray(json?.results) || json.results.length === 0) {
      return null;
    }

    const { id, title, poster_path, overview } = json.results[0];
    return { id, title, poster_path, overview };
  } catch (err) {
    console.error(`Failed to search TMDB for "${movieName}":`, err);
    return null;
  }
};