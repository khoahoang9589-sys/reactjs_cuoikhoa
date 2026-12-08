import { useCallback, useEffect, useMemo } from 'react';
import { FiAlertTriangle, FiArrowLeft, FiMapPin } from 'react-icons/fi';
import { LuBath, LuBedDouble, LuDoorOpen, LuUsers } from 'react-icons/lu';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BookingCard from '../../components/room/BookingCard';
import ReviewSection from '../../components/room/ReviewSection';
import RoomAmenities from '../../components/room/RoomAmenities';
import RoomGallery from '../../components/room/RoomGallery';
import useRouting from '../../customhooks/useRouting';
import { getAllBookingsThunk } from '../../redux/reducers/datPhongReducer';
import { getRoomDetailThunk } from '../../redux/reducers/phongReducer';
import { getViTriByIdThunk } from '../../redux/reducers/viTriReducer';

const RoomDetailSkeleton = () => (
  <div className="container py-4" aria-label="Đang tải thông tin phòng">
    <div className="skeleton-box mb-3" style={{ height: '36px', width: '50%' }} />
    <div className="skeleton-box mb-4" style={{ height: '420px' }} />
    <div className="skeleton-box" style={{ height: '200px' }} />
  </div>
);

const RoomDetail = () => {
  const dispatch = useDispatch();
  const { params } = useRouting();
  const roomId = params.id;

  const { roomDetail, isLoading, error } = useSelector((state) => state.phongReducer);
  const bookings = useSelector((state) => state.datPhongReducer.bookings);
  const selectedLocation = useSelector((state) => state.viTriReducer.selectedLocation);

  const room = String(roomDetail?.id) === String(roomId) ? roomDetail : null;
  const location =
    room && String(selectedLocation?.id) === String(room.maViTri) ? selectedLocation : null;

  const roomBookings = useMemo(
    () => bookings.filter((booking) => String(booking.maPhong) === String(roomId)),
    [bookings, roomId],
  );

  const reloadBookings = useCallback(
    (signal) => dispatch(getAllBookingsThunk(signal, { skipLoading: true })),
    [dispatch],
  );

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getRoomDetailThunk(roomId, controller.signal));
    reloadBookings(controller.signal);
    return () => controller.abort();
  }, [dispatch, roomId, reloadBookings]);

  const locationId = room?.maViTri;
  useEffect(() => {
    if (!locationId) return undefined;
    const controller = new AbortController();
    dispatch(getViTriByIdThunk(locationId, controller.signal));
    return () => controller.abort();
  }, [dispatch, locationId]);

  if (error && !room) {
    return (
      <div className="container py-5">
        <div className="app-section mx-auto text-center py-5">
          <FiAlertTriangle size={40} className="text-danger mb-3" aria-hidden="true" />
          <h1 className="h4 fw-bold mb-2">Không tìm thấy phòng</h1>
          <p className="text-muted mb-4">{error}</p>
          <Link to="/" className="btn btn-primary rounded-pill px-4">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading || !room) return <RoomDetailSkeleton />;

  const stats = [
    { icon: LuUsers, label: 'khách', value: room.khach },
    { icon: LuDoorOpen, label: 'phòng ngủ', value: room.phongNgu },
    { icon: LuBedDouble, label: 'giường', value: room.giuong },
    { icon: LuBath, label: 'phòng tắm', value: room.phongTam },
  ];

  return (
    <div className="container py-4 py-md-5">
      <Link
        to={room.maViTri ? `/phong-thue/vi-tri/${room.maViTri}` : '/'}
        className="back-link d-inline-flex align-items-center gap-1 mb-3"
      >
        <FiArrowLeft aria-hidden="true" />
        <span>Quay lại danh sách</span>
      </Link>

      <h1 className="h2 fw-bold mb-2">{room.tenPhong}</h1>
      {location && (
        <p className="text-muted d-flex align-items-center gap-1 mb-3">
          <FiMapPin aria-hidden="true" />
          <span>
            {[location.tenViTri, location.tinhThanh, location.quocGia].filter(Boolean).join(', ')}
          </span>
        </p>
      )}

      <RoomGallery
        roomName={room.tenPhong}
        roomImage={room.hinhAnh}
        locationImage={location?.hinhAnh}
      />

      <div className="row g-4 g-xl-5 mt-1">
        <div className="col-12 col-lg-7 col-xl-8">
          <section className="detail-block" aria-label="Thông tin chung">
            <ul className="room-stats list-unstyled mb-0">
              {stats.map(({ icon: Icon, label, value }) => (
                <li key={label}>
                  <Icon size={22} aria-hidden="true" />
                  <span>
                    <strong>{value}</strong> {label}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-block" aria-labelledby="description-heading">
            <h2 id="description-heading" className="h4 fw-bold mb-3">
              Mô tả
            </h2>
            <p className="room-description mb-0">{room.moTa || 'Chủ nhà chưa cung cấp mô tả.'}</p>
          </section>

          <section className="detail-block" aria-labelledby="amenities-heading">
            <h2 id="amenities-heading" className="h4 fw-bold mb-3">
              Tiện nghi
            </h2>
            <RoomAmenities room={room} />
          </section>

          <ReviewSection roomId={roomId} />
        </div>

        <div className="col-12 col-lg-5 col-xl-4">
          <BookingCard room={room} bookings={roomBookings} onBooked={() => reloadBookings()} />
        </div>
      </div>
    </div>
  );
};

export default RoomDetail;
