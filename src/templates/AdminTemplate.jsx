import { useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { Outlet } from 'react-router-dom';
import { toast } from 'react-toastify';
import Sidebar from '../components/Sidebar';
import useAuth from '../customhooks/useAuth';
import useIsMobile from '../customhooks/useIsMobile';
import useRouting from '../customhooks/useRouting';

const PAGE_TITLES = {
  '/admin': 'Tổng quan quản trị',
  '/admin/nguoi-dung': 'Quản lý người dùng',
  '/admin/vi-tri': 'Quản lý vị trí',
  '/admin/phong': 'Quản lý phòng thuê',
  '/admin/dat-phong': 'Quản lý đặt phòng',
};

const AdminTemplate = () => {
  const isMobile = useIsMobile();
  const { user, logout } = useAuth();
  const { location, navigate } = useRouting();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }

  const pageTitle = PAGE_TITLES[location.pathname] || 'Quản trị hệ thống';

  const handleLogout = () => {
    logout();
    toast.info('Bạn đã đăng xuất.');
    navigate('/dang-nhap');
  };

  return (
    <div className="app-shell">
      <Sidebar
        collapsed={isMobile ? false : collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onCollapse={isMobile ? undefined : () => setCollapsed((prev) => !prev)}
        onLogout={handleLogout}
        userName={user?.name || user?.email || 'Admin'}
      />

      <div className="app-right">
        <header className="app-header">
          <button
            type="button"
            className="app-header-toggle d-md-none"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
          >
            <FiMenu size={18} aria-hidden="true" />
          </button>
          <div className="app-header-title text-truncate" aria-live="polite">
            {pageTitle}
          </div>
        </header>

        <main className="app-main">
          <div className="app-page-wrap">
            <Outlet />
          </div>
        </main>

        <footer className="app-footer">
          <span>Airbnb Admin Panel · Khoa & Trung</span>
        </footer>
      </div>
    </div>
  );
};

export default AdminTemplate;
