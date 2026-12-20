import { FETCH_MOVIES } from "../constants/actionTypes";

export const fetchMovies = (movies: any) => {
  return {
    type: FETCH_MOVIES,
    payload: movies,
  };
};