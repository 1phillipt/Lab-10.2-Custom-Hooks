import { useState } from "react";

interface UsePaginationOptions {
  totalItems: number;
  itemsPerPage?: number;
  initialPage?: number;
}

export function usePagination({
  totalItems,
  itemsPerPage = 10,
  initialPage = 1,
}: UsePaginationOptions) {
  // Total pages calculation
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  //current page state
  const [currentPage, setCurrentPage] = useState(() =>
    Math.min(Math.max(initialPage, 1), totalPages),
  );

  const setPage = (pageNumber: number) => {
    const safePage = Math.min(Math.max(pageNumber, 1), totalPages);
    setCurrentPage(safePage);
  };

  return {
    currentPage,
    totalPages,
    setPage,
  };
}
