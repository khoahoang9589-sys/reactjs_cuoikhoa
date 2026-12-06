import { useCallback, useEffect } from 'react';
import { FiAlertTriangle, FiMapPin, FiRefreshCw } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '../../components/Pagination';
import SearchBox from '../../components/SearchBox';
import { DEFAULT_PAGE_SIZE } from '../../constants/appConstants';
import useRouting from '../../customhooks/useRouting';
import {
  getViTriPhanTrangThunk,
  setSelectedLocation,
} from '../../redux/reducers/viTriReducer';

const FALLBACK_LOCATION_IMG =
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=70';

const LocationSkeletonGrid = () => (
  <div className="row g-4" aria-label="Đang tải danh sách địa điểm">
    {Array.from({ length: DEFAULT_PAGE_SIZE }, (_, idx) => (
      <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg-3">
        <div className="location-card p-3">
          <div className="skeleton-box mb-3" style={{ height: '170px' }} />
          <div className="skeleton-box mb-2" style={{ height: '18px', width: '70%' }} />
          <div className="skeleton-box" style={{ height: '14px', width: '50%' }} />
        </div>
      </div>
    ))}
  </div>
);

const HomePage = () => {
  const dispatch = useDispatch();
  const { navigate, searchParams, setSearchParams } = useRouting();
  const { locations, pageIndex, pageSize, totalRow, isLoading, error } = useSelector(
    (state) => state.viTriReducer,
  );

  const keyword = searchParams.get('keyword') || '';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const fetchLocations = useCallback(
    (signal) =>
      dispatch(
        getViTriPhanTrangThunk(
          {
            pageIndex: currentPage,
            pageSize: DEFAULT_PAGE_SIZE,
            keyword,
          },
          signal,
        ),
      ),
    [dispatch, currentPage, keyword],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchLocations(controller.signal);
    return () => controller.abort();
  }, [fetchLocations]);

  const handleSearch = (nextKeyword) => {
    const params = {};
    if (nextKeyword) params.keyword = nextKeyword;
    setSearchParams(params);
  };

  const handlePageChange = (nextPage) => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (nextPage > 1) params.page = String(nextPage);
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLocation = (locationItem) => {
    dispatch(setSelectedLocation(locationItem));
    navigate(`/phong-thue/vi-tri/${locationItem.id}`);
  };

  const handleCardKeyDown = (event, locationItem) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelectLocation(locationItem);
    }
  };

  return (
    <>
      <section className="home-hero py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-8 mx-auto text-center">
              <h1 className="display-6 fw-bold mb-3">
                Khám phá điểm đến tiếp theo của bạn
              </h1>
              <p className="text-muted mb-4">
                Tìm kiếm chỗ ở độc đáo tại các thành phố du lịch nổi tiếng trên khắp Việt Nam và thế giới.
              </p>
              <div className="mx-auto" style={{ maxWidth: '540px' }}>
                <SearchBox
                  initialValue={keyword}
                  onSearch={handleSearch}
                  placeholder="Nhập tên địa điểm hoặc tỉnh thành..."
                  ariaLabel="Tìm kiếm vị trí theo từ khóa"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="locations-heading">
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4">
          <div>
            <h2 id="locations-heading" className="h4 fw-bold mb-1">
              {keyword ? `Kết quả cho "${keyword}"` : 'Khám phá những điểm đến gần đây'}
            </h2>
            {!isLoading && !error && (
              <p className="small text-muted mb-0">
                {totalRow > 0 ? `Tìm thấy ${totalRow} địa điểm phù hợp` : 'Không có địa điểm phù hợp'}
              </p>
            )}
          </div>
          {keyword && (
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary rounded-pill align-self-start"
              onClick={() => handleSearch('')}
            >
              Xem tất cả địa điểm
            </button>
          )}
        </div>

        {isLoading && <LocationSkeletonGrid />}

        {!isLoading && error && (
          <div className="alert alert-danger d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3" role="alert">
            <div className="d-flex align-items-center gap-2">
              <FiAlertTriangle size={20} aria-hidden="true" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
              onClick={() => fetchLocations()}
            >
              <FiRefreshCw size={14} aria-hidden="true" />
              <span>Thử lại</span>
            </button>
          </div>
        )}

        {!isLoading && !error && locations.length === 0 && (
          <div className="app-section mx-auto text-center py-5">
            <FiMapPin size={40} className="text-muted mb-3" aria-hidden="true" />
            <h3 className="h5 fw-semibold mb-2">Không tìm thấy địa điểm nào</h3>
            <p className="text-muted small mb-3">
              Hãy thử tìm kiếm bằng từ khóa khác hoặc quay lại danh sách đầy đủ.
            </p>
            {keyword && (
              <button
                type="button"
                className="btn btn-primary btn-sm rounded-pill px-4"
                onClick={() => handleSearch('')}
              >
                Xóa bộ lọc tìm kiếm
              </button>
            )}
          </div>
        )}

        {!isLoading && !error && locations.length > 0 && (
          <>
            <div className="row g-4">
              {locations.map((item) => (
                <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                  <article
                    className="location-card d-flex flex-column"
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectLocation(item)}
                    onKeyDown={(event) => handleCardKeyDown(event, item)}
                  >
                    <div className="location-card-media">
                      <img
                        src={item.hinhAnh || FALLBACK_LOCATION_IMG}
                        alt={`${item.tenViTri}, ${item.tinhThanh}`}
                        className="location-card-img"
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.src = FALLBACK_LOCATION_IMG;
                        }}
                      />
                      {item.quocGia && (
                        <span className="location-card-badge">{item.quocGia}</span>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="h6 fw-semibold mb-1 text-truncate" title={item.tenViTri}>
                        {item.tenViTri}
                      </h3>
                      <p className="small text-muted mb-0 d-flex align-items-center gap-1 text-truncate">
                        <FiMapPin size={13} className="flex-shrink-0" aria-hidden="true" />
                        <span className="text-truncate">{item.tinhThanh}</span>
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>

            <Pagination
              currentPage={pageIndex}
              totalRow={totalRow}
              pageSize={pageSize}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </section>
    </>
  );
};

export default HomePage;
