import { useEffect } from "react";
import {
  actions,
  usePosts,
  usePostsError,
  usePostsLoading,
} from "@/features/post";
import { useDispatch } from "react-redux";
import { getPosts } from "./services";

export function useFetchPost() {
  const data = usePosts();
  const isLoading = usePostsLoading();
  const error = usePostsError();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchPosts = async () => {
      dispatch(actions.setLoading(true));
      dispatch(actions.setError(null));
      try {
        const response = await getPosts();
        dispatch(actions.setItems(response));
      } catch (error) {
        dispatch(actions.setError("The posts could not be loaded."));
      } finally {
        dispatch(actions.setLoading(false));
      }
    };
    fetchPosts();
  }, [dispatch]);
  return { data, isLoading, error };
}
