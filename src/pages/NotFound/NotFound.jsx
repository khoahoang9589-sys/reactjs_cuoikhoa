import { FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="container d-flex flex-column align-items-center justify-content-center text-center py-5">
    <FiAlertCircle size={56} className="text-warning mb-3" aria-hidden="true" />
    <h1 className="display-3 fw-bold text-muted mb-2">404</h1>
    <h2 className="h4 mb-2">Trang không tồn tại</h2>
    <p className="text-muted mb-4">Đường dẫn bạn truy cập không hợp lệ hoặc đã bị xóa.</p>
    <Link to="/" className="btn btn-primary rounded-pill px-4">
      Về trang chủ
    </Link>
  </div>
);

export default NotFound;
