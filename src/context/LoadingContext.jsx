import { useCallback, useEffect, useState } from 'react';
import { LoadingContext } from '../customhooks/useLoading';

const LoadingProvider = ({ children }) => {
  const [pendingCount, setPendingCount] = useState(0);

  const startLoading = useCallback(() => {
    setPendingCount((count) => count + 1);
  }, []);

  const stopLoading = useCallback(() => {
    setPendingCount((count) => Math.max(0, count - 1));
  }, []);

  useEffect(() => {
    window.addEventListener('api-request-start', startLoading);
    window.addEventListener('api-request-end', stopLoading);

    return () => {
      window.removeEventListener('api-request-start', startLoading);
      window.removeEventListener('api-request-end', stopLoading);
    };
  }, [startLoading, stopLoading]);

  return (
    <LoadingContext.Provider value={{ isLoading: pendingCount > 0, startLoading, stopLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export default LoadingProvider;
