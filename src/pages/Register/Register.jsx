import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { FiEye, FiEyeOff, FiUserPlus } from 'react-icons/fi';
import { Link, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { USER_ROLES } from '../../constants/appConstants';
import useAuth from '../../customhooks/useAuth';
import useRouting from '../../customhooks/useRouting';

const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Họ tên không được để trống')
    .min(2, 'Họ tên tối thiểu 2 ký tự'),
  email: Yup.string()
    .trim()
    .required('Email không được để trống')
    .email('Email chưa đúng định dạng'),
  password: Yup.string()
    .required('Mật khẩu không được để trống')
    .min(6, 'Mật khẩu tối thiểu 6 ký tự'),
  confirmPassword: Yup.string()
    .required('Vui lòng xác nhận mật khẩu')
    .oneOf([Yup.ref('password')], 'Mật khẩu xác nhận không khớp'),
  phone: Yup.string()
    .trim()
    .required('Số điện thoại không được để trống')
    .matches(/^(0|\+84)\d{9,10}$/, 'Số điện thoại không hợp lệ (VD: 0901234567)'),
  birthday: Yup.string().required('Ngày sinh không được để trống'),
  gender: Yup.string().oneOf(['true', 'false']).required('Vui lòng chọn giới tính'),
});

const Register = () => {
  const { isAuthenticated, isAdmin, isLoading, error, signup, clearError } = useAuth();
  const { navigate } = useRouting();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      birthday: '',
      gender: 'true',
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      const payload = {
        id: 0,
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        phone: values.phone.trim(),
        birthday: values.birthday,
        gender: values.gender === 'true',
        role: USER_ROLES.USER,
      };

      const result = await signup(payload);
      if (result.ok) {
        toast.success('Đăng ký tài khoản thành công! Vui lòng đăng nhập.');
        navigate('/dang-nhap');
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
      <div className="auth-card auth-card--wide">
        <div className="text-center mb-4">
          <h1 className="h3 fw-bold mb-1">Đăng ký tài khoản</h1>
          <p className="text-muted small mb-0">
            Tạo tài khoản miễn phí để trải nghiệm đặt phòng cùng Airbnb
          </p>
        </div>

        {error && (
          <div className="alert alert-danger small py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label htmlFor="reg-name" className="form-label fw-semibold small">
                Họ và tên
              </label>
              <input
                id="reg-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Nguyễn Văn A"
                className={`form-control ${
                  formik.touched.name && formik.errors.name ? 'is-invalid' : ''
                }`}
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <div className="invalid-feedback">{formik.errors.name}</div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="reg-email" className="form-label fw-semibold small">
                Email
              </label>
              <input
                id="reg-email"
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

            <div className="col-12 col-md-6">
              <label htmlFor="reg-password" className="form-label fw-semibold small">
                Mật khẩu
              </label>
              <div className="input-group">
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Tối thiểu 6 ký tự"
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

            <div className="col-12 col-md-6">
              <label htmlFor="reg-confirm-password" className="form-label fw-semibold small">
                Xác nhận mật khẩu
              </label>
              <input
                id="reg-confirm-password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Nhập lại mật khẩu"
                className={`form-control ${
                  formik.touched.confirmPassword && formik.errors.confirmPassword
                    ? 'is-invalid'
                    : ''
                }`}
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <div className="invalid-feedback">{formik.errors.confirmPassword}</div>
              )}
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="reg-phone" className="form-label fw-semibold small">
                Số điện thoại
              </label>
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="0901234567"
                className={`form-control ${
                  formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''
                }`}
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.phone && formik.errors.phone && (
                <div className="invalid-feedback">{formik.errors.phone}</div>
              )}
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="reg-birthday" className="form-label fw-semibold small">
                Ngày sinh
              </label>
              <input
                id="reg-birthday"
                name="birthday"
                type="date"
                className={`form-control ${
                  formik.touched.birthday && formik.errors.birthday ? 'is-invalid' : ''
                }`}
                value={formik.values.birthday}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.birthday && formik.errors.birthday && (
                <div className="invalid-feedback">{formik.errors.birthday}</div>
              )}
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="reg-gender" className="form-label fw-semibold small">
                Giới tính
              </label>
              <select
                id="reg-gender"
                name="gender"
                className="form-select"
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              >
                <option value="true">Nam</option>
                <option value="false">Nữ</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold mt-4 d-flex align-items-center justify-content-center gap-2"
            disabled={isLoading}
          >
            <FiUserPlus size={16} aria-hidden="true" />
            <span>{isLoading ? 'Đang đăng ký...' : 'Đăng ký'}</span>
          </button>
        </form>

        <div className="text-center mt-4 small text-muted">
          Đã có tài khoản?{' '}
          <Link to="/dang-nhap" className="fw-semibold text-primary text-decoration-none">
            Đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
