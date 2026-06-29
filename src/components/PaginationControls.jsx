const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

function PaginationControls({ currentPage, totalPages, pageSize, onPageSizeChange, onPageChange }) {
  return (
    <div className="pagination">
      <div className="page-size">
        <label htmlFor="page-size-select">Rows per page</label>
        <select
          id="page-size-select"
          className="input"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
          {PAGE_SIZE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="page-controls">
        <button
          type="button"
          className="button secondary"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        <span>
          Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
        </span>
        <button
          type="button"
          className="button secondary"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default PaginationControls
