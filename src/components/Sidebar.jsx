import { FaAirbnb } from 'react-icons/fa6';
import {
  FiArrowLeft,
  FiCalendar,
  FiGrid,
  FiHome,
  FiLogOut,
  FiMapPin,
  FiUsers,
} from 'react-icons/fi';
import { TbLayoutSidebarLeftCollapse, TbLayoutSidebarLeftExpand } from 'react-icons/tb';
import { Link, NavLink } from 'react-router-dom';
import ThemeSelector from './ThemeSelector';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', icon: FiGrid, label: 'Tổng quan', end: true },
  { to: '/admin/nguoi-dung', icon: FiUsers, label: 'Người dùng' },
  { to: '/admin/vi-tri', icon: FiMapPin, label: 'Vị trí' },
  { to: '/admin/phong', icon: FiHome, label: 'Phòng thuê' },
  { to: '/admin/dat-phong', icon: FiCalendar, label: 'Đặt phòng' },
];

const Sidebar = ({ collapsed, mobileOpen, onClose, onLogout, userName, onCollapse }) => (
  <>
    <aside
      className={[
        'sidebar',
        collapsed ? 'sidebar--collapsed' : '',
        mobileOpen ? 'sidebar--mobile-open' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Điều hướng quản trị"
    >
      <div className="sidebar-header">
        <Link to="/" className="sidebar-logo-wrap" onClick={onClose}>
          <FaAirbnb size={24} aria-hidden="true" />
          <span>Airbnb Admin</span>
        </Link>

        {onCollapse && (
          <button
            type="button"
            className="sidebar-collapse-btn d-none d-md-flex"
            onClick={onCollapse}
            aria-label={collapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
            title={collapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
          >
            {collapsed ? (
              <TbLayoutSidebarLeftExpand size={18} aria-hidden="true" />
            ) : (
              <TbLayoutSidebarLeftCollapse size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      <nav aria-label="Menu quản trị" className="sidebar-nav">
        {ADMIN_NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
          <div key={to} className="sidebar-nav-item">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => `sidebar-nav-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
              title={collapsed ? label : undefined}
            >
              <span className="sidebar-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="sidebar-label">{label}</span>
            </NavLink>
          </div>
        ))}

        <div className="sidebar-nav-item mt-auto pt-2 border-top">
          <NavLink
            to="/"
            className="sidebar-nav-link"
            onClick={onClose}
            title={collapsed ? 'Về trang khách' : undefined}
          >
            <span className="sidebar-icon">
              <FiArrowLeft size={18} aria-hidden="true" />
            </span>
            <span className="sidebar-label">Về trang khách</span>
          </NavLink>
        </div>
      </nav>

      <div className="sidebar-theme-selector">
        <ThemeSelector iconOnly={collapsed} />
      </div>

      {!collapsed && (
        <div className="sidebar-footer">
          <span className="small text-muted text-truncate" title={userName}>
            {userName || 'Quản trị viên'}
          </span>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2"
            onClick={onLogout}
          >
            <FiLogOut size={14} aria-hidden="true" />
            <span>Đăng xuất</span>
          </button>
        </div>
      )}
    </aside>

    {mobileOpen && (
      <button
        type="button"
        className="sidebar-backdrop"
        aria-label="Đóng menu điều hướng"
        onClick={onClose}
      />
    )}
  </>
);

export default Sidebar;
