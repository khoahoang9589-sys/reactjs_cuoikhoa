import { useFormik } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FormModal from '../../../components/admin/FormModal';
import FormField from '../../../components/FormField';
import ImageUpload from '../../../components/ImageUpload';
import { saveRoomThunk } from '../../../redux/reducers/phongReducer';

const FORM_ID = 'room-form';

const AMENITY_FIELDS = [
  { key: 'wifi', label: 'Wifi' },
  { key: 'tivi', label: 'Tivi' },
  { key: 'dieuHoa', label: 'Điều hòa' },
  { key: 'bep', label: 'Bếp' },
  { key: 'mayGiat', label: 'Máy giặt' },
  { key: 'banLa', label: 'Bàn là' },
  { key: 'banUi', label: 'Bàn ủi' },
  { key: 'doXe', label: 'Chỗ đỗ xe' },
  { key: 'hoBoi', label: 'Hồ bơi' },
];

const countRule = (label, min) =>
  Yup.number()
    .typeError(`${label} phải là số`)
    .integer(`${label} phải là số nguyên`)
    .min(min, `${label} tối thiểu là ${min}`)
    .required(`Vui lòng nhập ${label.toLowerCase()}`);

const roomSchema = Yup.object({
  tenPhong: Yup.string().trim().required('Vui lòng nhập tên phòng'),
  maViTri: Yup.number().min(1, 'Vui lòng chọn vị trí').required('Vui lòng chọn vị trí'),
  khach: countRule('Số khách', 1),
  phongNgu: countRule('Số phòng ngủ', 0),
  giuong: countRule('Số giường', 1),
  phongTam: countRule('Số phòng tắm', 0),
  giaTien: countRule('Giá tiền', 1),
  moTa: Yup.string().trim().required('Vui lòng nhập mô tả'),
});

const buildInitialValues = (room) => ({
  tenPhong: room?.tenPhong || '',
  maViTri: room?.maViTri || 0,
  khach: room?.khach ?? 1,
  phongNgu: room?.phongNgu ?? 1,
  giuong: room?.giuong ?? 1,
  phongTam: room?.phongTam ?? 1,
  giaTien: room?.giaTien ?? 50,
  moTa: room?.moTa || '',
  ...Object.fromEntries(AMENITY_FIELDS.map(({ key }) => [key, Boolean(room?.[key])])),
});

const RoomFormModal = ({ room, locations, onClose, onSaved }) => {
  const dispatch = useDispatch();
  const [imageFile, setImageFile] = useState(null);
  const isEditing = Boolean(room?.id);

  const locationOptions = [
    { value: 0, label: '— Chọn vị trí —' },
    ...locations.map((item) => ({
      value: item.id,
      label: `${item.tenViTri}, ${item.tinhThanh}`,
    })),
  ];

  const formik = useFormik({
    initialValues: buildInitialValues(room),
    validationSchema: roomSchema,
    onSubmit: async (values) => {
      const payload = {
        ...values,
        tenPhong: values.tenPhong.trim(),
        moTa: values.moTa.trim(),
        maViTri: Number(values.maViTri),
        hinhAnh: room?.hinhAnh || '',
      };

      const result = await dispatch(saveRoomThunk({ id: room?.id, values: payload, imageFile }));
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(isEditing ? 'Cập nhật phòng thành công!' : 'Thêm phòng thành công!');
      onSaved();
    },
  });

  return (
    <FormModal
      show
      size="xl"
      title={isEditing ? 'Chỉnh sửa phòng' : 'Thêm phòng mới'}
      formId={FORM_ID}
      onHide={onClose}
      isSubmitting={formik.isSubmitting}
      submitLabel={isEditing ? 'Cập nhật' : 'Thêm mới'}
    >
      <form id={FORM_ID} onSubmit={formik.handleSubmit} noValidate>
        <div className="row">
          <FormField formik={formik} name="tenPhong" label="Tên phòng" className="col-12 col-md-8 mb-3" />
          <FormField
            formik={formik}
            name="maViTri"
            as="select"
            label="Vị trí"
            options={locationOptions}
            className="col-12 col-md-4 mb-3"
          />
          <FormField formik={formik} name="khach" type="number" label="Số khách" className="col-6 col-md-3 mb-3" />
          <FormField formik={formik} name="phongNgu" type="number" label="Phòng ngủ" className="col-6 col-md-3 mb-3" />
          <FormField formik={formik} name="giuong" type="number" label="Giường" className="col-6 col-md-3 mb-3" />
          <FormField formik={formik} name="phongTam" type="number" label="Phòng tắm" className="col-6 col-md-3 mb-3" />
          <FormField
            formik={formik}
            name="giaTien"
            type="number"
            label="Giá mỗi đêm (USD)"
            className="col-12 col-md-4 mb-3"
          />
          <div className="col-12 col-md-8">
            <ImageUpload label="Hình ảnh" currentUrl={room?.hinhAnh} onChange={setImageFile} />
          </div>
          <FormField formik={formik} name="moTa" as="textarea" rows={4} label="Mô tả" className="col-12 mb-3" />
        </div>

        <fieldset>
          <legend className="form-label small fw-semibold">Tiện nghi</legend>
          <div className="row g-2">
            {AMENITY_FIELDS.map(({ key, label }) => (
              <div key={key} className="col-6 col-md-4 col-lg-3">
                <div className="form-check">
                  <input
                    id={`amenity-${key}`}
                    name={key}
                    type="checkbox"
                    className="form-check-input"
                    checked={formik.values[key]}
                    onChange={formik.handleChange}
                  />
                  <label htmlFor={`amenity-${key}`} className="form-check-label">
                    {label}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      </form>
    </FormModal>
  );
};

export default RoomFormModal;
