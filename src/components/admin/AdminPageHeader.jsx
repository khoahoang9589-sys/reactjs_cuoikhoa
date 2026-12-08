import { FiPlus } from 'react-icons/fi';
import SearchBox from '../SearchBox';

const AdminPageHeader = ({
  title,
  description,
  searchPlaceholder,
  searchLabel,
  onSearch,
  onCreate,
  createLabel,
  extraAction,
}) => (
  <div className="admin-page-header">
    <div className="flex-grow-1">
      <h1 className="h4 fw-bold mb-1">{title}</h1>
      <p className="text-muted small mb-0">{description}</p>
    </div>
    <div className="admin-page-tools">
      <SearchBox
        className="admin-search"
        placeholder={searchPlaceholder}
        ariaLabel={searchLabel}
        onSearch={onSearch}
      />
      {extraAction}
      {onCreate && (
        <button
          type="button"
          className="btn btn-primary d-inline-flex align-items-center gap-2 text-nowrap"
          onClick={onCreate}
        >
          <FiPlus aria-hidden="true" />
          <span>{createLabel}</span>
        </button>
      )}
    </div>
  </div>
);

export default AdminPageHeader;
