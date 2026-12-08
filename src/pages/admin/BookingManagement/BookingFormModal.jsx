import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import FormModal from '../../../components/admin/FormModal';
import FormField from '../../../components/FormField';
import { saveBookingThunk } from '../../../redux/reducers/datPhongReducer';
import { hasOverlap, toBookingIntervals } from '../../../utils/booking';
import { parseDate, toDateInputValue } from '../../../utils/format';

const FORM_ID = 'booking-form';

const bookingSchema = Yup.object({
  maPhong: Yup.number().min(1, 'Vui lòng chọn phòng').required('Vui lòng chọn phòng'),
  maNguoiDung: Yup.number().min(1, 'Vui lòng chọn người đặt').required('Vui lòng chọn người đặt'),
  ngayDen: Yup.string().required('Vui lòng chọn ngày đến'),
  ngayDi: Yup.string()
    .required('Vui lòng chọn ngày đi')
    .test('after-arrival', 'Ngày đi phải sau ngày đến', function checkDeparture(value) {
      return !value || !this.parent.ngayDen || value > this.parent.ngayDen;
    }),
  soLuongKhach: Yup.number()
    .typeError('Số khách phải là số')
    .integer('Số khách phải là số nguyên')
    .min(1, 'Tối thiểu 1 khách')
    .required('Vui lòng nhập số khách'),
});

const BookingFormModal = ({ booking, rooms, users, bookings, onClose, onSaved }) => {
  const dispatch = useDispatch();
  const isEditing = Boolean(booking?.id);

  const roomOptions = [
    { value: 0, label: '— Chọn phòng —' },
    ...rooms.map((room) => ({ value: room.id, label: `#${room.id} · ${room.tenPhong}` })),
  ];
  const userOptions = [
    { value: 0, label: '— Chọn người đặt —' },
    ...users.map((item) => ({ value: item.id, label: `${item.name} (${item.email})` })),
  ];

  const formik = useFormik({
    initialValues: {
      maPhong: booking?.maPhong || 0,
      maNguoiDung: booking?.maNguoiDung || 0,
      ngayDen: toDateInputValue(booking?.ngayDen),
      ngayDi: toDateInputValue(booking?.ngayDi),
      soLuongKhach: booking?.soLuongKhach ?? 1,
    },
    validationSchema: bookingSchema,
    onSubmit: async (values) => {
      const start = parseDate(`${values.ngayDen}T00:00:00`);
      const end = parseDate(`${values.ngayDi}T00:00:00`);

      const otherBookings = bookings.filter(
        (item) => item.maPhong === Number(values.maPhong) && item.id !== booking?.id,
      );
      if (hasOverlap(start, end, toBookingIntervals(otherBookings))) {
        toast.error('Phòng này đã có lượt đặt trùng với khoảng thời gian đã chọn.');
        return;
      }

      const result = await dispatch(
        saveBookingThunk({
          id: booking?.id,
          values: {
            maPhong: Number(values.maPhong),
            maNguoiDung: Number(values.maNguoiDung),
            ngayDen: start.toISOString(),
            ngayDi: end.toISOString(),
            soLuongKhach: Number(values.soLuongKhach),
          },
        }),
      );

      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success(isEditing ? 'Cập nhật đặt phòng thành công!' : 'Thêm đặt phòng thành công!');
      onSaved();
    },
  });

  return (
    <FormModal
      show
      title={isEditing ? `Chỉnh sửa đặt phòng #${booking.id}` : 'Thêm lượt đặt phòng'}
      formId={FORM_ID}
      onHide={onClose}
      isSubmitting={formik.isSubmitting}
      submitLabel={isEditing ? 'Cập nhật' : 'Thêm mới'}
    >
      <form id={FORM_ID} onSubmit={formik.handleSubmit} noValidate>
        <div className="row">
          <FormField formik={formik} name="maPhong" as="select" label="Phòng" options={roomOptions} className="col-12 col-md-6 mb-3" />
          <FormField formik={formik} name="maNguoiDung" as="select" label="Người đặt" options={userOptions} className="col-12 col-md-6 mb-3" />
          <FormField formik={formik} name="ngayDen" type="date" label="Ngày đến" className="col-12 col-md-4 mb-3" />
          <FormField formik={formik} name="ngayDi" type="date" label="Ngày đi" className="col-12 col-md-4 mb-3" />
          <FormField formik={formik} name="soLuongKhach" type="number" label="Số lượng khách" className="col-12 col-md-4 mb-3" />
        </div>
      </form>
    </FormModal>
  );
};

export default BookingFormModal;
