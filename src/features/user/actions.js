import { SET_ERROR, SET_LOADING, SET_USERS } from "./consts";

export const setUsers = (payload) => ({
  type: SET_USERS,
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
