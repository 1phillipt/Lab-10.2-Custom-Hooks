import { useMemo, useState } from "react";
import { usePagination } from "../hooks/usePagination";

export default function Pagination() {
  // Fake dataset 
  const totalItems = 123;

  // Creating array
const items = useMemo(
  () => Array.from({ length: totalItems }, (_, i) => `Item ${i + 1}`),
  []
);

  // Let user change items per page
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const {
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
  } = usePagination({
    totalItems: items.length,
    itemsPerPage,
    initialPage: 1,
  });

  // Get the slice for the current page
  const currentItems = items.slice(startIndex, endIndex + 1);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Pagination Demo</h2>

      <div className="flex justify-between items-center">
        <label className="text-sm">
          Items per page:{" "}
          <select
            className="ml-1 border border-gray-300 rounded px-2 py-1"
            value={itemsPerPage}
            onChange={(e) => {
              const next = Number(e.target.value);
              setItemsPerPage(next);
              setPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </label>

        <div className="text-sm text-gray-600">Total Items: {items.length}</div>
      </div>

      <ol className="list-decimal list-inside text-left space-y-1">
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>

      <div className="flex justify-between items-center">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={prevPage}
          disabled={!canPrevPage}
        >
          Previous
        </button>

        <div className="text-sm font-medium">
          Page {currentPage} of {totalPages}
        </div>

        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={nextPage}
          disabled={!canNextPage}
        >
          Next
        </button>
      </div>

      <p className="mt-3 text-sm text-gray-500">
        Showing items {items.length === 0 ? 0 : startIndex + 1} -{" "}
        {items.length === 0 ? 0 : endIndex + 1} (Total on this page:{" "}
        {itemsOnCurrentPage})
      </p>

      {/* Page buttons (jumping) */}
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            disabled={pageNum === currentPage}
            className={`px-2 py-1 border rounded text-sm ${
              pageNum === currentPage
                ? "bg-gray-300 cursor-default"
                : "bg-white hover:bg-gray-100 cursor-pointer"
            }`}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </section>
  );
}