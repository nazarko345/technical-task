"use client";
import { useEffect } from "react";
import { useTrucksStore } from "@/lib/store/globalStore";
import css from "./LoadMoreBtn.module.css";

export default function LoadMoreBtn() {
  const { fetchTrucks, loading, hasMore, page } = useTrucksStore();

  useEffect(() => {
    fetchTrucks(1);
  }, [fetchTrucks]);

  const handleLoadMore = () => {
    if (hasMore) fetchTrucks(page + 1);
  };
  return (
    <button className={css.button} onClick={handleLoadMore} disabled={loading}>
      Load More
    </button>
  );
}
