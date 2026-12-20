const initialState = {
  movies: [],
};

export const movieReducer = (
  state = initialState,
  action: any
) => {
  switch (action.type) {
    case "FETCH_MOVIES":
      return {
        ...state,
        movies: action.payload,
      };

    default:
      return state;
  }
};