import { SET_ERROR, SET_LOADING, SET_USERS } from "./consts";

const initState = {
  list: [],
  isLoading: false,
  error: null,
};

function reducer(state = initState, action) {
  switch (action.type) {
    case SET_USERS:
      return {
        ...state,
        list: action.payload,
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
