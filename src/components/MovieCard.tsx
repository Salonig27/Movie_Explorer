import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/actions/favoriteActions";

function MovieCard({ movie }: any) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state: any) => state.favorites.favorites
  );

  const isFavorite = favorites.some(
    (fav: any) => fav.id === movie.id
  );

  return (
    <div className="card bg-dark text-white h-100 shadow">
      <img
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        className="card-img-top"
        alt={movie.title}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">
          {movie.title}
        </h5>

        <p>
           {movie.vote_average}
        </p>

        <div className="mt-auto d-flex align-items-center justify-content-center gap-2">
          <Link
            to={`/movie/${movie.id}`}
            className="btn btn-primary btn-sm"
          >
            Details
          </Link>

            <button
                className="btn bg-white d-flex align-items-center justify-content-center"
                style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                }}
                onClick={() => {
                    if (isFavorite) {
                    dispatch(removeFavorite(movie.id));
                    } else {
                    dispatch(addFavorite(movie));
                    }
                }}
                >
                <i
                    className={`bi ${
                    isFavorite
                        ? "bi-heart-fill text-danger"
                        : "bi-heart text-dark"
                    }`}
                    style={{ fontSize: "1.2rem" }}
                ></i>
            </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;