import { useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

const SearchBox = ({
  initialValue = '',
  placeholder = 'Tìm kiếm địa điểm, tỉnh thành...',
  onSearch,
  className = '',
  ariaLabel = 'Tìm kiếm địa điểm',
}) => {
  const [value, setValue] = useState(initialValue);
  const [prevInitial, setPrevInitial] = useState(initialValue);

  if (initialValue !== prevInitial) {
    setPrevInitial(initialValue);
    setValue(initialValue);
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(value.trim());
  };

  const handleClear = () => {
    setValue('');
    onSearch?.('');
  };

  return (
    <form className={`search-pill ${className}`} onSubmit={handleSubmit} role="search">
      <input
        type="search"
        className="search-pill-input"
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="btn btn-sm btn-link text-muted p-1 me-1"
          onClick={handleClear}
          aria-label="Xóa từ khóa tìm kiếm"
        >
          <FiX size={16} aria-hidden="true" />
        </button>
      )}
      <button type="submit" className="search-pill-btn" aria-label="Tìm kiếm">
        <FiSearch size={16} aria-hidden="true" />
      </button>
    </form>
  );
};

export default SearchBox;
