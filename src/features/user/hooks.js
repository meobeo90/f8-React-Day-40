import { useSelector } from "react-redux";

export function useUsers() {
  const data = useSelector((state) => state.user.list);
  return data;
}
export function useUsersLoading() {
  const isLoading = useSelector((state) => state.user.isLoading);
  return isLoading;
}
export function useUsersError() {
  const error = useSelector((state) => state.user.error);
  return error;
}
