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


  const nextPage = () => setPage(currentPage + 1);
  const prevPage = () => setPage(currentPage - 1);

  const canNextPage = currentPage < totalPages;
  const canPrevPage = currentPage > 1;

  const startIndex = (currentPage - 1) * itemsPerPage;

  const endIndex = Math.min(
    startIndex + itemsPerPage - 1,
    totalItems - 1
  );

  const itemsOnCurrentPage =
    totalItems === 0 ? 0 : endIndex - startIndex + 1;

  return {
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
  };
}
