import {
  ADD_FAVORITE,
  REMOVE_FAVORITE,
} from "../constants/actionTypes";

export const addFavorite = (movie: any) => {
  return {
    type: ADD_FAVORITE,
    payload: movie,
  };
};

export const removeFavorite = (id: number) => {
  return {
    type: REMOVE_FAVORITE,
    payload: id,
  };
};