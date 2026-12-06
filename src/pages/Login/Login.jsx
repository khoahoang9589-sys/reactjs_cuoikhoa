import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { FiEye, FiEyeOff, FiLogIn } from 'react-icons/fi';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { USER_ROLES } from '../../constants/appConstants';
import useAuth from '../../customhooks/useAuth';
import useRouting from '../../customhooks/useRouting';

const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required('Email không được để trống')
    .email('Email chưa đúng định dạng'),
  password: Yup.string()
    .required('Mật khẩu không được để trống')
    .min(3, 'Mật khẩu tối thiểu 3 ký tự'),
});

const Login = () => {
  const { isAuthenticated, isAdmin, isLoading, error, signin, clearError } = useAuth();
  const { navigate, location } = useRouting();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      const result = await signin({
        email: values.email.trim(),
        password: values.password,
      });

      if (result.ok) {
        toast.success(`Chào mừng ${result.user?.name || 'bạn'} quay trở lại!`);
        const fromPath = location.state?.from?.pathname;
        if (fromPath && fromPath !== '/dang-nhap') {
          navigate(fromPath, { replace: true });
          return;
        }
        const role = String(result.user?.role || '').toUpperCase();
        navigate(role === USER_ROLES.ADMIN ? '/admin' : '/', { replace: true });
      } else {
        toast.error(result.message);
      }
    },
  });

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin' : '/'} replace />;
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center mb-4">
          <h1 className="h3 fw-bold mb-1">Đăng nhập</h1>
          <p className="text-muted small mb-0">
            Đăng nhập để đặt phòng và quản lý chuyến đi của bạn
          </p>
        </div>

        {error && (
          <div className="alert alert-danger small py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="login-email" className="form-label fw-semibold small">
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="example@gmail.com"
              className={`form-control ${
                formik.touched.email && formik.errors.email ? 'is-invalid' : ''
              }`}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="invalid-feedback">{formik.errors.email}</div>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label fw-semibold small">
              Mật khẩu
            </label>
            <div className="input-group">
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Nhập mật khẩu"
                className={`form-control ${
                  formik.touched.password && formik.errors.password ? 'is-invalid' : ''
                }`}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPassword ? <FiEyeOff size={16} aria-hidden="true" /> : <FiEye size={16} aria-hidden="true" />}
              </button>
              {formik.touched.password && formik.errors.password && (
                <div className="invalid-feedback">{formik.errors.password}</div>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2"
            disabled={isLoading}
          >
            <FiLogIn size={16} aria-hidden="true" />
            <span>{isLoading ? 'Đang xử lý...' : 'Đăng nhập'}</span>
          </button>
        </form>

        <div className="text-center mt-4 small text-muted">
          Chưa có tài khoản?{' '}
          <Link to="/dang-ky" className="fw-semibold text-primary text-decoration-none">
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
