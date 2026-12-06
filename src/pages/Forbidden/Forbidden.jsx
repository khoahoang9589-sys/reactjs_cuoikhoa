import { FiShield } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Forbidden = () => (
  <div className="container d-flex flex-column align-items-center justify-content-center text-center py-5">
    <FiShield size={56} className="text-danger mb-3" aria-hidden="true" />
    <h1 className="display-3 fw-bold text-muted mb-2">403</h1>
    <h2 className="h4 mb-2">Không có quyền truy cập</h2>
    <p className="text-muted mb-4">Bạn không có quyền truy cập khu vực quản trị này.</p>
    <Link to="/" className="btn btn-outline-primary rounded-pill px-4">
      Về trang chủ
    </Link>
  </div>
);

export default Forbidden;
