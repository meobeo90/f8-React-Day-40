import { useSelector } from "react-redux";

export function usePosts() {
  const data = useSelector((state) => state.post.items);
  return data;
}
export function usePostsLoading() {
  const isLoading = useSelector((state) => state.post.isLoading);
  return isLoading;
}
export function usePostsError() {
  const error = useSelector((state) => state.post.error);
  return error;
}
