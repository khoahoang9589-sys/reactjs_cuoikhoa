import { useEffect, useRef, useState } from 'react';
import { FaAirbnb } from 'react-icons/fa6';
import { FiChevronDown, FiLogOut, FiMoon, FiShield, FiSun, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import useAuth from '../customhooks/useAuth';
import useRouting from '../customhooks/useRouting';
import useTheme from '../customhooks/useTheme';
import SearchBox from './SearchBox';

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { navigate, searchParams, location } = useRouting();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const currentKeyword = location.pathname === '/' ? searchParams.get('keyword') || '' : '';

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearch = (keyword) => {
    const query = keyword ? `?keyword=${encodeURIComponent(keyword)}` : '';
    navigate(`/${query}`);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    toast.info('Bạn đã đăng xuất.');
    navigate('/');
  };

  const isDark = theme === 'dark';

  return (
    <header className="client-header">
      <div className="container client-header-inner d-flex align-items-center justify-content-between gap-3 py-2">
        <Link to="/" className="brand-logo flex-shrink-0" aria-label="Airbnb Trang chủ">
          <FaAirbnb size={30} aria-hidden="true" />
          <span className="d-none d-sm-inline">airbnb</span>
        </Link>

        <div className="d-none d-md-block flex-grow-1" style={{ maxWidth: '420px' }}>
          <SearchBox
            initialValue={currentKeyword}
            onSearch={handleSearch}
            placeholder="Tìm điểm đến nổi bật..."
            ariaLabel="Tìm kiếm địa điểm trên thanh điều hướng"
          />
        </div>

        <nav aria-label="Điều hướng người dùng" className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center justify-content-center"
            style={{ width: '38px', height: '38px' }}
            onClick={toggleTheme}
            aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            title={isDark ? 'Giao diện sáng' : 'Giao diện tối'}
          >
            {isDark ? <FiSun size={16} aria-hidden="true" /> : <FiMoon size={16} aria-hidden="true" />}
          </button>

          {!isAuthenticated ? (
            <div className="d-flex align-items-center gap-2">
              <Link to="/dang-nhap" className="btn btn-sm btn-outline-primary rounded-pill px-3">
                Đăng nhập
              </Link>
              <Link to="/dang-ky" className="btn btn-sm btn-primary rounded-pill px-3">
                Đăng ký
              </Link>
            </div>
          ) : (
            <div className="user-menu" ref={menuRef}>
              <button
                type="button"
                className="user-menu-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-haspopup="true"
                aria-expanded={menuOpen}
              >
                <span className="user-menu-avatar">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name || 'Avatar người dùng'} />
                  ) : (
                    <FiUser size={15} aria-hidden="true" />
                  )}
                </span>
                <span className="user-menu-name d-none d-sm-inline">
                  {user?.name || user?.email}
                </span>
                <FiChevronDown
                  size={14}
                  className={`user-menu-arrow ${menuOpen ? 'open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {menuOpen && (
                <div className="user-menu-dropdown">
                  <div className="user-menu-info">
                    <span className="user-menu-info-name">{user?.name || 'Người dùng'}</span>
                    <span className="user-menu-info-role">
                      {isAdmin ? 'Quản trị viên' : 'Thành viên'}
                    </span>
                  </div>

                  <div className="user-menu-divider" />

                  <Link
                    to="/thong-tin-ca-nhan"
                    className="user-menu-item"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FiUser size={15} aria-hidden="true" />
                    <span>Thông tin cá nhân</span>
                  </Link>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="user-menu-item"
                      onClick={() => setMenuOpen(false)}
                    >
                      <FiShield size={15} aria-hidden="true" />
                      <span>Quản trị hệ thống</span>
                    </Link>
                  )}

                  <div className="user-menu-divider" />

                  <button
                    type="button"
                    className="user-menu-item user-menu-item--danger"
                    onClick={handleLogout}
                  >
                    <FiLogOut size={15} aria-hidden="true" />
                    <span>Đăng xuất</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
