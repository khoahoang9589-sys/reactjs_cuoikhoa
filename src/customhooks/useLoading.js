import { createContext, useContext } from 'react';

export const LoadingContext = createContext({
  isLoading: false,
  startLoading: () => {},
  stopLoading: () => {},
});

const useLoading = () => useContext(LoadingContext);

export default useLoading;
