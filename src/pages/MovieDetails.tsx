import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function MovieDetails() {
  const { id } = useParams();

  const movies = useSelector(
    (state: any) => state.movies.movies
  );

  const movie = movies.find(
    (m: any) => m.id === Number(id)
  );

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-4">
          <img
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-8">
          <h1>{movie.title}</h1>

          <p className="mt-3">
            {movie.overview}
          </p>

          <p>
            Rating:
            {" "}
            {movie.vote_average}
          </p>

          <p>
            Release:
            {" "}
            {movie.release_date}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;