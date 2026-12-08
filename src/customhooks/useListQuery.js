import { useCallback, useState } from 'react';

const useListQuery = () => {
  const [query, setQuery] = useState({ keyword: '', page: 1 });

  const search = useCallback((keyword) => setQuery({ keyword, page: 1 }), []);
  const changePage = useCallback((page) => setQuery((prev) => ({ ...prev, page })), []);

  return { ...query, search, changePage };
};

export default useListQuery;
