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
    <section>
      <h2>Pagination Demo</h2>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <label>
          Items per page:{" "}
          <select
            value={itemsPerPage}
            onChange={(e) => {
              const next = Number(e.target.value);
              setItemsPerPage(next);
              setPage(1); // reset to page 1 when page size changes
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </label>

        <div>Total Items: {items.length}</div>
      </div>

      <ol>
        {currentItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={prevPage} disabled={!canPrevPage}>
          Previous
        </button>

        <div>
          Page {currentPage} of {totalPages}
        </div>

        <button onClick={nextPage} disabled={!canNextPage}>
          Next
        </button>
      </div>

      <p style={{ marginTop: 12 }}>
        Showing items {items.length === 0 ? 0 : startIndex + 1} -{" "}
        {items.length === 0 ? 0 : endIndex + 1} (Total on this page:{" "}
        {itemsOnCurrentPage})
      </p>

      {/* Page buttons (jumping) */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
          <button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            disabled={pageNum === currentPage}
            style={{
              padding: "4px 8px",
              border: "1px solid #ccc",
              background: pageNum === currentPage ? "#ddd" : "white",
              cursor: pageNum === currentPage ? "default" : "pointer",
            }}
          >
            {pageNum}
          </button>
        ))}
      </div>
    </section>
  );
}