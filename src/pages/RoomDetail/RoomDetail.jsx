import { Link } from 'react-router-dom';
import useRouting from '../../customhooks/useRouting';

const RoomDetail = () => {
  const { params } = useRouting();

  return (
    <div className="container py-5">
      <div className="app-section mx-auto text-center py-5">
        <h1 className="h3 fw-bold mb-2">Chi tiết phòng #{params.id}</h1>
        <p className="text-muted mb-4">
          Màn hình này sẽ hiển thị ảnh phòng, tiện ích, form đặt phòng và bình luận.
        </p>
        <Link to="/" className="btn btn-outline-primary rounded-pill px-4">
          Quay lại trang chủ
        </Link>
      </div>
    </div>
  );
};

export default RoomDetail;
