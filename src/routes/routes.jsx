import { Suspense, lazy, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import Loading from '../components/Loading';
import { USER_ROLES } from '../constants/appConstants';
import { logoutSuccess } from '../redux/reducers/authReducer';
import AdminTemplate from '../templates/AdminTemplate';
import HomeTemplate from '../templates/HomeTemplate';
import ProtectedRoute from './ProtectedRoute';

const HomePage = lazy(() => import('../pages/HomePage/HomePage'));
const RoomList = lazy(() => import('../pages/RoomList/RoomList'));
const RoomDetail = lazy(() => import('../pages/RoomDetail/RoomDetail'));
const Login = lazy(() => import('../pages/Login/Login'));
const Register = lazy(() => import('../pages/Register/Register'));
const Profile = lazy(() => import('../pages/Profile/Profile'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard/Dashboard'));
const UserManagement = lazy(() => import('../pages/admin/UserManagement/UserManagement'));
const LocationManagement = lazy(() => import('../pages/admin/LocationManagement/LocationManagement'));
const RoomManagement = lazy(() => import('../pages/admin/RoomManagement/RoomManagement'));
const BookingManagement = lazy(() => import('../pages/admin/BookingManagement/BookingManagement'));
const Forbidden = lazy(() => import('../pages/Forbidden/Forbidden'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleExpired = () => {
      dispatch(logoutSuccess());
    };
    window.addEventListener('auth-session-expired', handleExpired);
    return () => window.removeEventListener('auth-session-expired', handleExpired);
  }, [dispatch]);

  return (
    <Suspense fallback={<Loading inline message="Đang tải trang..." />}>
      <Routes>
        <Route path="/" element={<HomeTemplate />}>
          <Route index element={<HomePage />} />
          <Route path="phong-thue/vi-tri/:maViTri" element={<RoomList />} />
          <Route path="phong-thue/:id" element={<RoomDetail />} />
          <Route path="dang-nhap" element={<Login />} />
          <Route path="dang-ky" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route path="thong-tin-ca-nhan" element={<Profile />} />
          </Route>

          <Route path="403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route element={<ProtectedRoute requiredRole={USER_ROLES.ADMIN} />}>
          <Route path="/admin" element={<AdminTemplate />}>
            <Route index element={<Dashboard />} />
            <Route path="nguoi-dung" element={<UserManagement />} />
            <Route path="vi-tri" element={<LocationManagement />} />
            <Route path="phong" element={<RoomManagement />} />
            <Route path="dat-phong" element={<BookingManagement />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
