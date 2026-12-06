import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';

const useRouting = () => {
  const location = useLocation();
  const params = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  return {
    location,
    params,
    navigate,
    searchParams,
    setSearchParams,
  };
};

export default useRouting;
