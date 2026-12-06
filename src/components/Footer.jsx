import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="client-footer py-4 mt-5">
      <div className="container">
        <div className="row g-4 pb-3 border-bottom">
          <div className="col-12 col-md-4">
            <h2 className="h6 fw-semibold mb-2">Hỗ trợ</h2>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Trung tâm trợ giúp
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Chính sách hủy phòng
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  An toàn khi lưu trú
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h2 className="h6 fw-semibold mb-2">Đón tiếp khách</h2>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Cho thuê chỗ ở trên Airbnb
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Tài nguyên đón tiếp khách
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Diễn đàn cộng đồng
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h2 className="h6 fw-semibold mb-2">Airbnb</h2>
            <ul className="list-unstyled small mb-0 d-flex flex-column gap-1">
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Trang tin tức
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Tính năng mới
                </Link>
              </li>
              <li>
                <Link to="/" className="text-decoration-none text-muted">
                  Cơ hội nghề nghiệp
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small gap-2">
          <span>© {year} Airbnb Clone — Dự án cuối khóa ReactJS (Khoa & Trung)</span>
          <span className="text-muted">Tiếng Việt (VN) · USD</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
