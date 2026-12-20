import { useSelector, useDispatch } from "react-redux";

import MovieCard from "../components/MovieCard";

import { removeFavorite } from "../redux/actions/favoriteActions";

function Favorites() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state: any) => state.favorites.favorites
  );

  return (
    <div className="container py-4">
      <h1 className="mb-4">
        Favorite Movies
      </h1>

      {favorites.length === 0 ? (
        <h4>No favorites added</h4>
      ) : (
        <div className="row g-4">
          {favorites.map((movie: any) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={movie.id}
            >
              <div className="position-relative">
                <MovieCard movie={movie} />

                <button
                  className="btn btn-danger btn-sm position-absolute top-0 end-0"
                  onClick={() =>
                    dispatch(removeFavorite(movie.id))
                  }
                >
                  X
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;