import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getUsers } from "./services";
import {
  actions,
  useUsers,
  useUsersError,
  useUsersLoading,
} from "@/features/user";

export function useFetchUser() {
  const data = useUsers();
  const isLoading = useUsersLoading();
  const error = useUsersError();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUsers = async () => {
      dispatch(actions.setLoading(true));
      dispatch(actions.setError(null));
      try {
        const response = await getUsers();
        dispatch(actions.setUsers(response));
      } catch (error) {
        dispatch(actions.setError("The Users could not be loaded."));
      } finally {
        dispatch(actions.setLoading(false));
      }
    };
    fetchUsers();
  }, [dispatch]);
  return { data, isLoading, error };
}
