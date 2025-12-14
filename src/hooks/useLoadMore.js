import { useMemo, useState } from "react";

export function useLoadMore(data = [], pageSize = 10) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const visibleData = useMemo(
    () => data.slice(0, visibleCount),
    [data, visibleCount]
  );
  const canLoadMore = visibleCount < data.length;
  const loadMore = () => {
    setVisibleCount((prev) => prev + pageSize);
  };
  return {
    visibleData,
    canLoadMore,
    loadMore,
  };
}
