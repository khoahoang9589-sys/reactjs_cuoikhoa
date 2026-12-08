import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import { FiCalendar, FiTrash2, FiUsers } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FormField from '../../components/FormField';
import ImageUpload from '../../components/ImageUpload';
import useAuth from '../../customhooks/useAuth';
import { updateUserProfile } from '../../redux/reducers/authReducer';
import {
  deleteBookingThunk,
  getBookingsByUserThunk,
} from '../../redux/reducers/datPhongReducer';
import { getAllRoomsThunk } from '../../redux/reducers/phongReducer';
import {
  getUserByIdThunk,
  saveUserThunk,
  uploadAvatarThunk,
} from '../../redux/reducers/nguoiDungReducer';
import { confirmDelete } from '../../utils/confirm';
import {
  countNights,
  formatCurrency,
  formatDate,
  getInitials,
  parseDate,
  parseGender,
  toDateInputValue,
} from '../../utils/format';

const PHONE_PATTERN = /^(0|\+84)\d{9,10}$/;

const GENDER_OPTIONS = [
  { value: 'true', label: 'Nam' },
  { value: 'false', label: 'Nữ' },
];

const profileSchema = Yup.object({
  name: Yup.string().trim().min(2, 'Họ tên tối thiểu 2 ký tự').required('Vui lòng nhập họ tên'),
  email: Yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
  phone: Yup.string()
    .matches(PHONE_PATTERN, 'Số điện thoại không hợp lệ')
    .required('Vui lòng nhập số điện thoại'),
  birthday: Yup.string().required('Vui lòng chọn ngày sinh'),
});

const toProfileValues = (profile) => ({
  name: profile?.name || '',
  email: profile?.email || '',
  phone: profile?.phone || '',
  birthday: toDateInputValue(profile?.birthday),
  gender: String(parseGender(profile?.gender)),
});

const ProfileForm = ({ profile, onSaved }) => {
  const dispatch = useDispatch();
  const [avatarFile, setAvatarFile] = useState(null);

  const formik = useFormik({
    initialValues: toProfileValues(profile),
    validationSchema: profileSchema,
    onSubmit: async (values) => {
      const payload = {
        ...values,
        name: values.name.trim(),
        gender: parseGender(values.gender),
        role: profile.role,
      };

      const saved = await dispatch(saveUserThunk({ id: profile.id, values: payload }));
      if (!saved.ok) {
        toast.error(saved.message);
        return;
      }

      if (avatarFile) {
        const uploaded = await dispatch(uploadAvatarThunk(avatarFile));
        if (!uploaded.ok) toast.error(uploaded.message);
        setAvatarFile(null);
      }

      toast.success('Cập nhật thông tin thành công!');
      onSaved();
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <ImageUpload
        label="Ảnh đại diện"
        shape="round"
        currentUrl={profile.avatar}
        onChange={setAvatarFile}
      />
      <div className="row">
        <FormField formik={formik} name="name" label="Họ và tên" className="col-12 col-md-6 mb-3" />
        <FormField formik={formik} name="email" type="email" label="Email" className="col-12 col-md-6 mb-3" />
        <FormField formik={formik} name="phone" type="tel" label="Số điện thoại" className="col-12 col-md-6 mb-3" />
        <FormField formik={formik} name="birthday" type="date" label="Ngày sinh" className="col-12 col-md-6 mb-3" />
        <FormField
          formik={formik}
          name="gender"
          as="select"
          label="Giới tính"
          options={GENDER_OPTIONS}
          className="col-12 col-md-6 mb-3"
        />
        <div className="col-12 col-md-6 mb-3">
          <span className="form-label small fw-semibold d-block">Vai trò</span>
          <span className="badge text-bg-secondary fs-6">{profile.role || 'USER'}</span>
        </div>
      </div>
      <div className="text-end">
        <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={formik.isSubmitting}>
          {formik.isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
        </button>
      </div>
    </form>
  );
};

const BookingHistory = ({ userId }) => {
  const dispatch = useDispatch();
  const { userBookings, isLoading } = useSelector((state) => state.datPhongReducer);
  const allRooms = useSelector((state) => state.phongReducer.allRooms);

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getBookingsByUserThunk(userId, controller.signal));
    dispatch(getAllRoomsThunk(controller.signal));
    return () => controller.abort();
  }, [dispatch, userId]);

  const handleCancel = async (booking) => {
    if (!(await confirmDelete('lượt đặt phòng này'))) return;

    const result = await dispatch(deleteBookingThunk(booking.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã hủy đặt phòng.');
    dispatch(getBookingsByUserThunk(userId));
  };

  if (!isLoading && userBookings.length === 0) {
    return (
      <div className="text-center text-muted py-5">
        <FiCalendar size={36} className="mb-2" aria-hidden="true" />
        <p className="mb-3">Bạn chưa có chuyến đi nào.</p>
        <Link to="/" className="btn btn-primary btn-sm rounded-pill px-4">
          Bắt đầu khám phá
        </Link>
      </div>
    );
  }

  return (
    <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
      {[...userBookings].reverse().map((booking) => {
        const room = allRooms.find((item) => item.id === booking.maPhong);
        const nights = countNights(parseDate(booking.ngayDen), parseDate(booking.ngayDi));

        return (
          <li key={booking.id} className="trip-card">
            {room?.hinhAnh ? (
              <img src={room.hinhAnh} alt={room.tenPhong} className="trip-card-img" loading="lazy" />
            ) : (
              <div className="trip-card-img trip-card-img--empty" aria-hidden="true" />
            )}
            <div className="flex-grow-1 min-w-0">
              <Link to={`/phong-thue/${booking.maPhong}`} className="fw-semibold text-reset">
                {room?.tenPhong || `Phòng #${booking.maPhong}`}
              </Link>
              <div className="small text-muted mt-1">
                {formatDate(booking.ngayDen)} → {formatDate(booking.ngayDi)}
                {nights > 0 && ` · ${nights} đêm`}
              </div>
              <div className="small text-muted d-flex align-items-center gap-1">
                <FiUsers aria-hidden="true" />
                <span>{booking.soLuongKhach} khách</span>
              </div>
              {room && nights > 0 && (
                <div className="fw-semibold text-primary mt-1">
                  {formatCurrency(room.giaTien * nights)}
                </div>
              )}
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger align-self-start d-inline-flex align-items-center gap-1"
              onClick={() => handleCancel(booking)}
            >
              <FiTrash2 aria-hidden="true" />
              <span className="d-none d-sm-inline">Hủy</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useAuth();
  const selectedUser = useSelector((state) => state.nguoiDungReducer.selectedUser);

  const profile = selectedUser?.id === user.id ? selectedUser : null;

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getUserByIdThunk(user.id, controller.signal));
    return () => controller.abort();
  }, [dispatch, user.id]);

  const refreshProfile = async () => {
    const result = await dispatch(getUserByIdThunk(user.id));
    if (result.ok) {
      const { name, email, phone, avatar } = result.content;
      dispatch(updateUserProfile({ name, email, phone, avatar }));
    }
  };

  return (
    <div className="container py-4 py-md-5">
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <div className="app-section profile-summary text-center">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="Ảnh đại diện" className="profile-avatar" />
            ) : (
              <span className="profile-avatar avatar-fallback" aria-hidden="true">
                {getInitials(profile?.name || user.name)}
              </span>
            )}
            <h1 className="h4 fw-bold mt-3 mb-1">{profile?.name || user.name}</h1>
            <p className="text-muted mb-2">{profile?.email || user.email}</p>
            <span className="badge rounded-pill text-bg-light border">{user.role || 'USER'}</span>
          </div>
        </div>

        <div className="col-12 col-lg-8">
          <div className="app-section" style={{ maxWidth: 'none' }}>
            <Tabs defaultActiveKey="info" className="mb-4" fill>
              <Tab eventKey="info" title="Thông tin cá nhân">
                {profile ? (
                  <ProfileForm profile={profile} onSaved={refreshProfile} />
                ) : (
                  <div className="skeleton-box" style={{ height: '320px' }} aria-label="Đang tải hồ sơ" />
                )}
              </Tab>
              <Tab eventKey="bookings" title="Phòng đã đặt" mountOnEnter>
                <BookingHistory userId={user.id} />
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
