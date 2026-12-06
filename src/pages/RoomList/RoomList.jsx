import { Link } from 'react-router-dom';
import useRouting from '../../customhooks/useRouting';

const RoomList = () => {
  const { params } = useRouting();

  return (
    <div className="container py-5">
      <div className="app-section mx-auto text-center py-5">
        <h1 className="h3 fw-bold mb-2">Danh sách phòng theo vị trí #{params.maViTri}</h1>
        <p className="text-muted mb-4">
          Màn hình này sẽ hiển thị danh sách phòng thuê của khu vực đã chọn.
        </p>
        <Link to="/" className="btn btn-outline-primary rounded-pill px-4">
          Quay lại trang chủ
        </Link>
      </div>
    </div>
  );
};

export default RoomList;
