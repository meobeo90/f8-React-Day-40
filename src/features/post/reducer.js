import { SET_ERROR, SET_ITEMS, SET_LOADING } from "./consts";

const initState = {
  items: [],
  isLoading: false,
  error: null,
};

function reducer(state = initState, action) {
  switch (action.type) {
    case SET_ITEMS:
      return {
        ...state,
        items: action.payload,
      };
    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    default:
      return state;
  }
}
export default reducer;
