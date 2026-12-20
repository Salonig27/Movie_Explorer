import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import MovieCard from "../components/MovieCard";
import HeroBanner from "../components/HeroBanner";

import {
  fetchTrendingMovies,
  searchMovies,
} from "../services/api";

import { fetchMovies } from "../redux/actions/movieActions";

function Home() {
  const dispatch = useDispatch();

  const movies = useSelector(
    (state: any) => state.movies.movies
  );

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    getMovies();
  }, []);

  const getMovies = async () => {
    const data = await fetchTrendingMovies();

    dispatch(fetchMovies(data));
  };

  const handleSearch = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim() === "") {
      getMovies();
    } else {
      const data = await searchMovies(value);

      dispatch(fetchMovies(data));
    }
  };

  return (
    <>
      <HeroBanner />

      <div className="container mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search movies..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      <div className="container py-4">
        <h1 className="mb-4">
          Trending Movies
        </h1>

        <div className="row g-4">
          {movies.map((movie: any) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={movie.id}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;