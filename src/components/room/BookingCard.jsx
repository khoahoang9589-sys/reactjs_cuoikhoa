import DatePicker, { registerLocale } from 'react-datepicker';
import { useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addDays, startOfDay } from 'date-fns';
import { vi } from 'date-fns/locale';
import useAuth from '../../customhooks/useAuth';
import useIsMobile from '../../customhooks/useIsMobile';
import useRouting from '../../customhooks/useRouting';
import { saveBookingThunk } from '../../redux/reducers/datPhongReducer';
import { hasOverlap, toBookingIntervals } from '../../utils/booking';
import { countNights, formatCurrency, formatDate } from '../../utils/format';

import 'react-datepicker/dist/react-datepicker.css';

registerLocale('vi', vi);

const BookingCard = ({ room, bookings, onBooked }) => {
  const dispatch = useDispatch();
  const isMobile = useIsMobile();
  const { user, isAuthenticated } = useAuth();
  const { navigate, location } = useRouting();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [guests, setGuests] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const endPickerRef = useRef(null);

  const today = useMemo(() => startOfDay(new Date()), []);
  const intervals = useMemo(() => toBookingIntervals(bookings), [bookings]);
  const upcomingIntervals = useMemo(
    () =>
      intervals
        .filter(({ end }) => end >= today)
        .sort((a, b) => a.start - b.start),
    [intervals, today],
  );

  const nights = countNights(startDate, endDate);
  const total = nights * Number(room.giaTien || 0);
  const maxGuests = Math.max(1, Number(room.khach) || 1);

  const isCheckInAvailable = (date) => !hasOverlap(date, addDays(date, 1), intervals);
  const isCheckOutAvailable = (date) =>
    Boolean(startDate) && date > startDate && !hasOverlap(startDate, date, intervals);

  const handleStartChange = (date) => {
    setStartDate(date);
    if (endDate && (endDate <= date || hasOverlap(date, endDate, intervals))) {
      setEndDate(null);
    }
    setTimeout(() => endPickerRef.current?.setOpen(true), 0);
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      toast.info('Vui lòng đăng nhập để đặt phòng.');
      navigate('/dang-nhap', { state: { from: location } });
      return;
    }
    if (nights < 1) {
      toast.warning('Vui lòng chọn ngày nhận phòng và ngày trả phòng.');
      return;
    }

    setIsSubmitting(true);
    const result = await dispatch(
      saveBookingThunk({
        values: {
          maPhong: room.id,
          ngayDen: startDate.toISOString(),
          ngayDi: endDate.toISOString(),
          soLuongKhach: guests,
          maNguoiDung: user.id,
        },
      }),
    );
    setIsSubmitting(false);

    if (!result.ok) {
      toast.error(result.message);
      return;
    }

    toast.success('Đặt phòng thành công!');
    setStartDate(null);
    setEndDate(null);
    setGuests(1);
    onBooked();
  };

  return (
    <aside className="booking-card" aria-label="Đặt phòng">
      <div className="d-flex align-items-baseline gap-1 mb-3">
        <span className="h4 fw-bold mb-0">{formatCurrency(room.giaTien)}</span>
        <span className="text-muted">/ đêm</span>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-6">
          <label htmlFor="booking-start" className="form-label small fw-semibold">
            Nhận phòng
          </label>
          <DatePicker
            id="booking-start"
            locale="vi"
            dateFormat="dd/MM/yyyy"
            placeholderText="Chọn ngày"
            className="form-control"
            wrapperClassName="w-100"
            selected={startDate}
            onChange={handleStartChange}
            minDate={today}
            filterDate={isCheckInAvailable}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            withPortal={isMobile}
            calendarStartDay={1}
            autoComplete="off"
          />
        </div>
        <div className="col-6">
          <label htmlFor="booking-end" className="form-label small fw-semibold">
            Trả phòng
          </label>
          <DatePicker
            id="booking-end"
            ref={endPickerRef}
            locale="vi"
            dateFormat="dd/MM/yyyy"
            placeholderText={startDate ? 'Chọn ngày' : 'Chọn ngày nhận trước'}
            className="form-control"
            wrapperClassName="w-100"
            selected={endDate}
            onChange={setEndDate}
            openToDate={startDate ? addDays(startDate, 1) : today}
            minDate={startDate ? addDays(startDate, 1) : today}
            filterDate={isCheckOutAvailable}
            disabled={!startDate}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            withPortal={isMobile}
            calendarStartDay={1}
            autoComplete="off"
          />
        </div>
      </div>

      {upcomingIntervals.length > 0 && (
        <div className="booked-notice mb-3">
          <span className="small fw-semibold d-block mb-1">Các ngày đã có người đặt</span>
          <ul className="list-unstyled small text-muted mb-0">
            {upcomingIntervals.slice(0, 4).map(({ start, end }) => (
              <li key={start.getTime()}>
                {formatDate(start)} → {formatDate(end)}
              </li>
            ))}
            {upcomingIntervals.length > 4 && <li>và {upcomingIntervals.length - 4} khoảng khác...</li>}
          </ul>
        </div>
      )}

      <label htmlFor="booking-guests" className="form-label small fw-semibold">
        Số lượng khách (tối đa {maxGuests})
      </label>
      <select
        id="booking-guests"
        className="form-select mb-3"
        value={guests}
        onChange={(event) => setGuests(Number(event.target.value))}
      >
        {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
          <option key={count} value={count}>
            {count} khách
          </option>
        ))}
      </select>

      <button
        type="button"
        className="btn btn-primary w-100 btn-lg"
        onClick={handleSubmit}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Đang xử lý...' : 'Đặt phòng'}
      </button>

      {nights > 0 && (
        <dl className="booking-total mt-3 mb-0">
          <div>
            <dt className="fw-normal">
              {formatCurrency(room.giaTien)} x {nights} đêm
            </dt>
            <dd>{formatCurrency(total)}</dd>
          </div>
          <div className="booking-total-final">
            <dt>Tổng cộng</dt>
            <dd>{formatCurrency(total)}</dd>
          </div>
        </dl>
      )}
    </aside>
  );
};

export default BookingCard;
