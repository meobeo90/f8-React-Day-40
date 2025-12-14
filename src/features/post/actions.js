import { SET_ERROR, SET_ITEMS, SET_LOADING } from "./consts";

export const setItems = (payload) => ({
  type: SET_ITEMS,
  payload,
});

export const setLoading = (payload) => ({
  type: SET_LOADING,
  payload,
});

export const setError = (payload) => ({
  type: SET_ERROR,
  payload,
});
