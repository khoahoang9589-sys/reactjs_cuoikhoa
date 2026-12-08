import { useEffect, useMemo, useState } from 'react';
import { FiAlertTriangle, FiArrowLeft, FiHome, FiMapPin } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Pagination from '../../components/Pagination';
import RoomCard from '../../components/RoomCard';
import SearchBox from '../../components/SearchBox';
import { DEFAULT_PAGE_SIZE } from '../../constants/appConstants';
import useRouting from '../../customhooks/useRouting';
import { getRoomsByLocationThunk } from '../../redux/reducers/phongReducer';
import { getViTriByIdThunk } from '../../redux/reducers/viTriReducer';

const SORT_OPTIONS = [
  { value: 'default', label: 'Mặc định' },
  { value: 'priceAsc', label: 'Giá thấp đến cao' },
  { value: 'priceDesc', label: 'Giá cao đến thấp' },
  { value: 'guestDesc', label: 'Sức chứa nhiều nhất' },
];

const SORTERS = {
  default: () => 0,
  priceAsc: (a, b) => a.giaTien - b.giaTien,
  priceDesc: (a, b) => b.giaTien - a.giaTien,
  guestDesc: (a, b) => b.khach - a.khach,
};

const RoomSkeletonGrid = () => (
  <div className="row g-4" aria-label="Đang tải danh sách phòng">
    {Array.from({ length: DEFAULT_PAGE_SIZE }, (_, index) => (
      <div key={index} className="col-12 col-sm-6 col-lg-4 col-xl-3">
        <div className="room-card p-3">
          <div className="skeleton-box mb-3" style={{ height: '170px' }} />
          <div className="skeleton-box mb-2" style={{ height: '18px', width: '80%' }} />
          <div className="skeleton-box" style={{ height: '14px', width: '55%' }} />
        </div>
      </div>
    ))}
  </div>
);

const RoomList = () => {
  const dispatch = useDispatch();
  const { params, navigate } = useRouting();
  const { maViTri } = params;

  const { rooms, isLoading, error } = useSelector((state) => state.phongReducer);
  const selectedLocation = useSelector((state) => state.viTriReducer.selectedLocation);

  const [keyword, setKeyword] = useState('');
  const [sortKey, setSortKey] = useState('default');
  const [page, setPage] = useState(1);

  const location = String(selectedLocation?.id) === String(maViTri) ? selectedLocation : null;

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getRoomsByLocationThunk(maViTri, controller.signal));
    dispatch(getViTriByIdThunk(maViTri, controller.signal));
    return () => controller.abort();
  }, [dispatch, maViTri]);

  const filteredRooms = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    return rooms
      .filter((room) => !normalized || room.tenPhong?.toLowerCase().includes(normalized))
      .sort(SORTERS[sortKey]);
  }, [rooms, keyword, sortKey]);

  const visibleRooms = filteredRooms.slice(
    (page - 1) * DEFAULT_PAGE_SIZE,
    page * DEFAULT_PAGE_SIZE,
  );

  const handleSearch = (nextKeyword) => {
    setKeyword(nextKeyword);
    setPage(1);
  };

  const handleSortChange = (event) => {
    setSortKey(event.target.value);
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRoom = (room) => navigate(`/phong-thue/${room.id}`);

  return (
    <>
      <section className="home-hero py-4 py-md-5">
        <div className="container">
          <Link to="/" className="back-link d-inline-flex align-items-center gap-1 mb-3">
            <FiArrowLeft aria-hidden="true" />
            <span>Tất cả địa điểm</span>
          </Link>
          <div className="row align-items-end g-3">
            <div className="col-12 col-lg-7">
              <h1 className="fw-bold h2 mb-2">
                {location ? `Chỗ ở tại ${location.tenViTri}` : 'Chỗ ở theo khu vực'}
              </h1>
              {location && (
                <p className="text-muted mb-0 d-flex align-items-center gap-1">
                  <FiMapPin aria-hidden="true" />
                  <span>
                    {[location.tinhThanh, location.quocGia].filter(Boolean).join(', ')}
                  </span>
                </p>
              )}
            </div>
            <div className="col-12 col-lg-5">
              <SearchBox
                placeholder="Tìm theo tên phòng..."
                ariaLabel="Tìm phòng theo tên"
                onSearch={handleSearch}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4 py-md-5" aria-labelledby="room-list-heading">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
          <h2 id="room-list-heading" className="h5 fw-bold mb-0">
            {isLoading ? 'Đang tìm phòng...' : `${filteredRooms.length} chỗ ở phù hợp`}
          </h2>
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="room-sort" className="small text-muted text-nowrap mb-0">
              Sắp xếp
            </label>
            <select
              id="room-sort"
              className="form-select form-select-sm rounded-pill"
              value={sortKey}
              onChange={handleSortChange}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading && <RoomSkeletonGrid />}

        {!isLoading && error && (
          <div className="alert alert-danger d-flex align-items-center gap-2" role="alert">
            <FiAlertTriangle aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!isLoading && !error && filteredRooms.length === 0 && (
          <div className="app-section mx-auto text-center py-5">
            <FiHome size={40} className="text-muted mb-3" aria-hidden="true" />
            <h3 className="h5 fw-semibold mb-2">Chưa có phòng phù hợp</h3>
            <p className="text-muted small mb-3">
              {keyword
                ? 'Hãy thử tìm bằng từ khóa khác.'
                : 'Khu vực này hiện chưa có phòng cho thuê.'}
            </p>
            <Link to="/" className="btn btn-primary btn-sm rounded-pill px-4">
              Khám phá địa điểm khác
            </Link>
          </div>
        )}

        {!isLoading && !error && visibleRooms.length > 0 && (
          <>
            <div className="row g-4">
              {visibleRooms.map((room) => (
                <div key={room.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
                  <RoomCard room={room} onSelect={handleSelectRoom} />
                </div>
              ))}
            </div>
            <Pagination
              currentPage={page}
              totalRow={filteredRooms.length}
              pageSize={DEFAULT_PAGE_SIZE}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>
    </>
  );
};

export default RoomList;
