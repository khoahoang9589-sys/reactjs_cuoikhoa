import { useEffect, useMemo } from 'react';
import { FiCalendar, FiHome, FiMapPin, FiUsers } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getDashboardDataThunk } from '../../../redux/reducers/dashboardReducer';
import { formatDate, parseDate } from '../../../utils/format';

const MONTHS_IN_CHART = 6;

const STAT_CARDS = [
  { key: 'users', to: '/admin/nguoi-dung', label: 'Người dùng', icon: FiUsers, tone: 'stat-blue' },
  { key: 'locations', to: '/admin/vi-tri', label: 'Vị trí', icon: FiMapPin, tone: 'stat-green' },
  { key: 'rooms', to: '/admin/phong', label: 'Phòng thuê', icon: FiHome, tone: 'stat-amber' },
  { key: 'bookings', to: '/admin/dat-phong', label: 'Lượt đặt phòng', icon: FiCalendar, tone: 'stat-rose' },
];

const buildMonthlyBookings = (bookings) => {
  const now = new Date();
  const months = Array.from({ length: MONTHS_IN_CHART }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (MONTHS_IN_CHART - 1 - index), 1);
    return {
      key: `${date.getFullYear()}-${date.getMonth()}`,
      label: `T${date.getMonth() + 1}`,
      count: 0,
    };
  });

  bookings.forEach((booking) => {
    const date = parseDate(booking.ngayDen);
    const month = date && months.find((item) => item.key === `${date.getFullYear()}-${date.getMonth()}`);
    if (month) month.count += 1;
  });

  return months;
};

const Dashboard = () => {
  const dispatch = useDispatch();
  const { users, locations, rooms, bookings, isLoading, error } = useSelector(
    (state) => state.dashboardReducer,
  );

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getDashboardDataThunk(controller.signal));
    return () => controller.abort();
  }, [dispatch]);

  const counts = { users, locations, rooms, bookings };
  const monthly = useMemo(() => buildMonthlyBookings(bookings), [bookings]);
  const maxMonthly = Math.max(1, ...monthly.map((item) => item.count));
  const recentBookings = useMemo(() => [...bookings].sort((a, b) => b.id - a.id).slice(0, 5), [bookings]);
  const roomNames = useMemo(() => new Map(rooms.map((room) => [room.id, room.tenPhong])), [rooms]);
  const userNames = useMemo(() => new Map(users.map((user) => [user.id, user.name])), [users]);

  return (
    <div>
      <h1 className="h3 fw-bold mb-1">Bảng điều khiển</h1>
      <p className="text-muted mb-4">Tổng quan nhanh về hoạt động của hệ thống Airbnb.</p>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row g-3 mb-4">
        {STAT_CARDS.map(({ key, to, label, icon: Icon, tone }) => (
          <div key={key} className="col-6 col-xl-3">
            <Link to={to} className="stat-card text-decoration-none">
              <span className={`stat-icon ${tone}`}>
                <Icon size={22} aria-hidden="true" />
              </span>
              <span>
                <span className="stat-label">{label}</span>
                {isLoading ? (
                  <span className="skeleton-box d-block" style={{ height: '28px', width: '60px' }} />
                ) : (
                  <span className="stat-value">{counts[key].length.toLocaleString('en-US')}</span>
                )}
              </span>
            </Link>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-6">
          <section className="admin-panel p-3 p-md-4 h-100" aria-labelledby="chart-heading">
            <h2 id="chart-heading" className="h6 fw-bold mb-1">
              Lượt đặt phòng theo tháng
            </h2>
            <p className="small text-muted mb-4">{MONTHS_IN_CHART} tháng gần nhất (theo ngày nhận phòng)</p>
            <div className="bar-chart" role="img" aria-label="Biểu đồ số lượt đặt phòng theo tháng">
              {monthly.map((item) => (
                <div key={item.key} className="bar-chart-col">
                  <span className="bar-chart-value">{item.count}</span>
                  <div
                    className="bar-chart-bar"
                    style={{ height: `${(item.count / maxMonthly) * 100}%` }}
                  />
                  <span className="bar-chart-label">{item.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-12 col-xl-6">
          <section className="admin-panel p-3 p-md-4 h-100" aria-labelledby="recent-heading">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 id="recent-heading" className="h6 fw-bold mb-0">
                Đặt phòng gần đây
              </h2>
              <Link to="/admin/dat-phong" className="small">
                Xem tất cả
              </Link>
            </div>
            {!isLoading && recentBookings.length === 0 && (
              <p className="text-muted small mb-0">Chưa có lượt đặt phòng nào.</p>
            )}
            <ul className="list-unstyled mb-0">
              {recentBookings.map((booking) => (
                <li key={booking.id} className="recent-item">
                  <div className="min-w-0">
                    <div className="fw-semibold text-truncate">
                      {roomNames.get(booking.maPhong) || `Phòng #${booking.maPhong}`}
                    </div>
                    <div className="small text-muted text-truncate">
                      {userNames.get(booking.maNguoiDung) || `Người dùng #${booking.maNguoiDung}`}
                    </div>
                  </div>
                  <div className="small text-muted text-end text-nowrap">
                    {formatDate(booking.ngayDen)}
                    <br />→ {formatDate(booking.ngayDi)}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
