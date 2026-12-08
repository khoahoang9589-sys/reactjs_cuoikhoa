import { useFormik } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FormModal from '../../../components/admin/FormModal';
import FormField from '../../../components/FormField';
import ImageUpload from '../../../components/ImageUpload';
import { USER_ROLES } from '../../../constants/appConstants';
import { saveUserThunk, uploadAvatarThunk } from '../../../redux/reducers/nguoiDungReducer';
import { parseGender, toDateInputValue } from '../../../utils/format';

const FORM_ID = 'user-form';
const PHONE_PATTERN = /^(0|\+84)\d{9,10}$/;

const GENDER_OPTIONS = [
  { value: 'true', label: 'Nam' },
  { value: 'false', label: 'Nữ' },
];

const ROLE_OPTIONS = [
  { value: USER_ROLES.USER, label: 'Người dùng' },
  { value: USER_ROLES.ADMIN, label: 'Quản trị viên' },
];

const buildSchema = (isEditing) =>
  Yup.object({
    name: Yup.string().trim().min(2, 'Họ tên tối thiểu 2 ký tự').required('Vui lòng nhập họ tên'),
    email: Yup.string().email('Email không hợp lệ').required('Vui lòng nhập email'),
    password: isEditing
      ? Yup.string()
      : Yup.string().min(6, 'Mật khẩu tối thiểu 6 ký tự').required('Vui lòng nhập mật khẩu'),
    phone: Yup.string()
      .matches(PHONE_PATTERN, 'Số điện thoại không hợp lệ')
      .required('Vui lòng nhập số điện thoại'),
    birthday: Yup.string().required('Vui lòng chọn ngày sinh'),
  });

const UserFormModal = ({ user, defaultRole = USER_ROLES.USER, onClose, onSaved }) => {
  const dispatch = useDispatch();
  const [avatarFile, setAvatarFile] = useState(null);
  const isEditing = Boolean(user?.id);
  const isCreatingAdmin = !isEditing && defaultRole === USER_ROLES.ADMIN;

  const formik = useFormik({
    initialValues: {
      name: user?.name || '',
      email: user?.email || '',
      password: '',
      phone: user?.phone || '',
      birthday: toDateInputValue(user?.birthday),
      gender: String(parseGender(user?.gender ?? true)),
      role: user?.role || defaultRole,
    },
    validationSchema: buildSchema(isEditing),
    onSubmit: async ({ password, ...values }) => {
      const payload = {
        ...values,
        name: values.name.trim(),
        gender: parseGender(values.gender),
        ...(isEditing ? {} : { password }),
      };

      const saved = await dispatch(saveUserThunk({ id: user?.id, values: payload }));
      if (!saved.ok) {
        toast.error(saved.message);
        return;
      }

      if (avatarFile && isEditing) {
        const uploaded = await dispatch(uploadAvatarThunk(avatarFile));
        if (!uploaded.ok) toast.warning(uploaded.message);
      }

      toast.success(isEditing ? 'Cập nhật người dùng thành công!' : 'Thêm người dùng thành công!');
      onSaved();
    },
  });

  const title = isEditing
    ? 'Chỉnh sửa người dùng'
    : isCreatingAdmin
      ? 'Thêm quản trị viên'
      : 'Thêm người dùng mới';

  return (
    <FormModal
      show
      title={title}
      formId={FORM_ID}
      onHide={onClose}
      isSubmitting={formik.isSubmitting}
      submitLabel={isEditing ? 'Cập nhật' : 'Thêm mới'}
    >
      <form id={FORM_ID} onSubmit={formik.handleSubmit} noValidate>
        <div className="row">
          <FormField formik={formik} name="name" label="Họ và tên" className="col-12 col-md-6 mb-3" />
          <FormField formik={formik} name="email" type="email" label="Email" className="col-12 col-md-6 mb-3" />
          {!isEditing && (
            <FormField
              formik={formik}
              name="password"
              type="password"
              label="Mật khẩu"
              className="col-12 col-md-6 mb-3"
            />
          )}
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
          <FormField
            formik={formik}
            name="role"
            as="select"
            label="Vai trò"
            options={ROLE_OPTIONS}
            className="col-12 col-md-6 mb-3"
          />
        </div>
        {isEditing && (
          <ImageUpload label="Ảnh đại diện" shape="round" currentUrl={user.avatar} onChange={setAvatarFile} />
        )}
      </form>
    </FormModal>
  );
};

export default UserFormModal;
