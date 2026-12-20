import {
  ADD_FAVORITE,
  REMOVE_FAVORITE,
} from "../constants/actionTypes";

const initialState = {
  favorites: [],
};

export const favoriteReducer = (
  state = initialState,
  action: any
) => {
  switch (action.type) {
    case ADD_FAVORITE:
      const alreadyExists =
        state.favorites.find(
          (movie: any) =>
            movie.id === action.payload.id
        );

      if (alreadyExists) {
        return state;
      }

      return {
        ...state,
        favorites: [
          ...state.favorites,
          action.payload,
        ],
      };

    case REMOVE_FAVORITE:
      return {
        ...state,
        favorites: state.favorites.filter(
          (movie: any) =>
            movie.id !== action.payload
        ),
      };

    default:
      return state;
  }
};