import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const buildPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('...');
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < totalPages - 1) pages.push('...');
  pages.push(totalPages);

  return pages;
};

const Pagination = ({ currentPage, totalRow, pageSize, onPageChange }) => {
  const totalPages = Math.ceil((totalRow || 0) / (pageSize || 1));

  if (totalPages <= 1) return null;

  const pageItems = buildPageNumbers(currentPage, totalPages);

  return (
    <nav aria-label="Phân trang danh sách" className="d-flex justify-content-center mt-4">
      <ul className="pagination mb-0">
        <li className={`page-item ${currentPage <= 1 ? 'disabled' : ''}`}>
          <button
            type="button"
            className="page-link d-inline-flex align-items-center"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Trang trước"
          >
            <FiChevronLeft size={16} aria-hidden="true" />
          </button>
        </li>

        {pageItems.map((item, idx) =>
          item === '...' ? (
            <li key={`ellipsis-${idx}`} className="page-item disabled">
              <span className="page-link">...</span>
            </li>
          ) : (
            <li key={item} className={`page-item ${item === currentPage ? 'active' : ''}`}>
              <button
                type="button"
                className="page-link"
                onClick={() => onPageChange(item)}
                aria-current={item === currentPage ? 'page' : undefined}
              >
                {item}
              </button>
            </li>
          ),
        )}

        <li className={`page-item ${currentPage >= totalPages ? 'disabled' : ''}`}>
          <button
            type="button"
            className="page-link d-inline-flex align-items-center"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Trang sau"
          >
            <FiChevronRight size={16} aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
