import { FiEdit2, FiInbox, FiTrash2 } from 'react-icons/fi';

const SKELETON_ROWS = 5;

export const RowActions = ({ onEdit, onDelete, disableDelete = false }) => (
  <div className="d-flex gap-1 justify-content-end">
    <button
      type="button"
      className="btn btn-sm btn-outline-secondary action-btn"
      onClick={onEdit}
      aria-label="Chỉnh sửa"
      title="Chỉnh sửa"
    >
      <FiEdit2 aria-hidden="true" />
    </button>
    <button
      type="button"
      className="btn btn-sm btn-outline-danger action-btn"
      onClick={onDelete}
      disabled={disableDelete}
      aria-label="Xóa"
      title={disableDelete ? 'Không thể xóa chính bạn' : 'Xóa'}
    >
      <FiTrash2 aria-hidden="true" />
    </button>
  </div>
);

const AdminTable = ({ columns, rows, isLoading, error, emptyMessage = 'Chưa có dữ liệu.', onRetry }) => {
  const showSkeleton = isLoading && rows.length === 0;

  return (
    <div className="admin-panel">
      {error && !isLoading && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center m-3" role="alert">
          <span>{error}</span>
          {onRetry && (
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRetry}>
              Thử lại
            </button>
          )}
        </div>
      )}

      <div className="table-responsive">
        <table className="table admin-table align-middle mb-0">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} className={column.headerClassName}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {showSkeleton &&
              Array.from({ length: SKELETON_ROWS }, (_, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      <div className="skeleton-box" style={{ height: '18px' }} />
                    </td>
                  ))}
                </tr>
              ))}

            {!showSkeleton &&
              rows.map((row, index) => (
                <tr key={row.id ?? index} className={isLoading ? 'opacity-50' : ''}>
                  {columns.map((column) => (
                    <td key={column.key} className={column.className} data-label={column.header}>
                      {column.render ? column.render(row, index) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!isLoading && !error && rows.length === 0 && (
        <div className="text-center text-muted py-5">
          <FiInbox size={36} className="mb-2" aria-hidden="true" />
          <div>{emptyMessage}</div>
        </div>
      )}
    </div>
  );
};

export default AdminTable;
