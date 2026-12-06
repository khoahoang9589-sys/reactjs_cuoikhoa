import { FiCalendar, FiHome, FiMapPin, FiUsers } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ADMIN_MODULES = [
  {
    to: '/admin/nguoi-dung',
    title: 'Quản lý người dùng',
    desc: 'Tìm kiếm, thêm quản trị viên, cập nhật thông tin người dùng.',
    icon: FiUsers,
  },
  {
    to: '/admin/vi-tri',
    title: 'Quản lý vị trí',
    desc: 'Quản lý danh mục vị trí, tỉnh thành và hình ảnh địa điểm.',
    icon: FiMapPin,
  },
  {
    to: '/admin/phong',
    title: 'Quản lý phòng thuê',
    desc: 'Thêm, sửa, xóa phòng thuê và gắn vị trí tương ứng.',
    icon: FiHome,
  },
  {
    to: '/admin/dat-phong',
    title: 'Quản lý đặt phòng',
    desc: 'Theo dõi, chỉnh sửa hoặc hủy các lượt đặt phòng.',
    icon: FiCalendar,
  },
];

const Dashboard = () => (
  <div>
    <h1 className="h3 fw-bold mb-2">Bảng điều khiển quản trị</h1>
    <p className="text-muted mb-4">
      Chọn một phân hệ quản lý bên dưới hoặc từ thanh điều hướng bên trái.
    </p>

    <div className="row g-3">
      {ADMIN_MODULES.map(({ to, title, desc, icon: Icon }) => (
        <div key={to} className="col-12 col-md-6 col-xl-3">
          <Link to={to} className="text-decoration-none text-reset">
            <div className="app-section h-100">
              <div className="d-inline-flex align-items-center justify-content-center rounded-3 p-2 mb-3 bg-primary text-white">
                <Icon size={20} aria-hidden="true" />
              </div>
              <h2 className="h6 fw-bold mb-1">{title}</h2>
              <p className="small text-muted mb-0">{desc}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default Dashboard;
