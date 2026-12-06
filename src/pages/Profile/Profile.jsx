import useAuth from '../../customhooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="container py-5">
      <div className="app-section mx-auto">
        <h1 className="h3 fw-bold mb-3">Thông tin cá nhân</h1>
        <div className="row g-3 small">
          <div className="col-12 col-md-6">
            <span className="text-muted d-block">Họ và tên</span>
            <strong>{user?.name || '—'}</strong>
          </div>
          <div className="col-12 col-md-6">
            <span className="text-muted d-block">Email</span>
            <strong>{user?.email || '—'}</strong>
          </div>
          <div className="col-12 col-md-6">
            <span className="text-muted d-block">Số điện thoại</span>
            <strong>{user?.phone || '—'}</strong>
          </div>
          <div className="col-12 col-md-6">
            <span className="text-muted d-block">Vai trò</span>
            <strong>{user?.role || 'USER'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
