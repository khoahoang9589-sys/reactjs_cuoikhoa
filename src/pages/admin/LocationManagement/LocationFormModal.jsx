import { useFormik } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FormModal from '../../../components/admin/FormModal';
import FormField from '../../../components/FormField';
import ImageUpload from '../../../components/ImageUpload';
import { saveViTriThunk } from '../../../redux/reducers/viTriReducer';

const FORM_ID = 'location-form';

const locationSchema = Yup.object({
  tenViTri: Yup.string().trim().required('Vui lòng nhập tên vị trí'),
  tinhThanh: Yup.string().trim().required('Vui lòng nhập tỉnh thành'),
  quocGia: Yup.string().trim().required('Vui lòng nhập quốc gia'),
});

const LocationFormModal = ({ location, onClose, onSaved }) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState(null);
  const isEditing = Boolean(location?.id);

  const formik = useFormik({
    initialValues: {
      tenViTri: location?.tenViTri || '',
      tinhThanh: location?.tinhThanh || '',
      quocGia: location?.quocGia || '',
    },
    validationSchema: locationSchema,
    onSubmit: async (values) => {
      const result = await dispatch(
        saveViTriThunk({
          id: location?.id,
          values: { ...values, hinhAnh: location?.hinhAnh || '' },
          imageFile,
        }),
      );

      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(isEditing ? 'Cập nhật vị trí thành công!' : 'Thêm vị trí thành công!');
      onSaved();
    },
  });

  return (
    <FormModal
      show
      size="md"
      title={isEditing ? 'Chỉnh sửa vị trí' : 'Thêm vị trí mới'}
      formId={FORM_ID}
      onHide={onClose}
      isSubmitting={formik.isSubmitting}
      submitLabel={isEditing ? 'Cập nhật' : 'Thêm mới'}
    >
      <form id={FORM_ID} onSubmit={formik.handleSubmit} noValidate>
        <FormField formik={formik} name="tenViTri" label="Tên vị trí" placeholder="Ví dụ: Quận 1" />
        <FormField formik={formik} name="tinhThanh" label="Tỉnh thành" placeholder="Ví dụ: Hồ Chí Minh" />
        <FormField formik={formik} name="quocGia" label="Quốc gia" placeholder="Ví dụ: Việt Nam" />
        <ImageUpload label="Hình ảnh" currentUrl={location?.hinhAnh} onChange={setImageFile} />
      </form>
    </FormModal>
  );
};

export default LocationFormModal;
