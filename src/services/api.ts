import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const fetchTrendingMovies = async () => {
  const response = await api.get(
    `/trending/movie/day?api_key=${API_KEY}`
  );

  return response.data.results;
};

export const searchMovies = async (
  query: string
) => {
  const response = await api.get(
    `/search/movie?api_key=${API_KEY}&query=${query}`
  );

  return response.data.results;
};