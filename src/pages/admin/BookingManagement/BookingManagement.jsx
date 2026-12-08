import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import AdminTable, { RowActions } from '../../../components/admin/AdminTable';
import Pagination from '../../../components/Pagination';
import { DEFAULT_ADMIN_PAGE_SIZE } from '../../../constants/appConstants';
import useListQuery from '../../../customhooks/useListQuery';
import {
  deleteBookingThunk,
  getAllBookingsThunk,
} from '../../../redux/reducers/datPhongReducer';
import { getAllUsersThunk } from '../../../redux/reducers/nguoiDungReducer';
import { getAllRoomsThunk } from '../../../redux/reducers/phongReducer';
import { confirmDelete } from '../../../utils/confirm';
import { countNights, formatDate, parseDate } from '../../../utils/format';
import BookingFormModal from './BookingFormModal';

const toLookup = (items) => new Map(items.map((item) => [item.id, item]));

const BookingManagement = () => {
  const dispatch = useDispatch();
  const { keyword, page, search, changePage } = useListQuery();
  const { bookings, isLoading, error } = useSelector((state) => state.datPhongReducer);
  const allRooms = useSelector((state) => state.phongReducer.allRooms);
  const allUsers = useSelector((state) => state.nguoiDungReducer.allUsers);
  const [formState, setFormState] = useState(null);

  const roomLookup = useMemo(() => toLookup(allRooms), [allRooms]);
  const userLookup = useMemo(() => toLookup(allUsers), [allUsers]);

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getAllBookingsThunk(controller.signal));
    dispatch(getAllRoomsThunk(controller.signal));
    dispatch(getAllUsersThunk(controller.signal));
    return () => controller.abort();
  }, [dispatch]);

  const filteredBookings = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();
    const sorted = [...bookings].sort((a, b) => b.id - a.id);
    if (!normalized) return sorted;

    return sorted.filter((booking) => {
      const searchable = [
        booking.id,
        roomLookup.get(booking.maPhong)?.tenPhong,
        userLookup.get(booking.maNguoiDung)?.name,
        userLookup.get(booking.maNguoiDung)?.email,
      ];
      return searchable.some((value) => String(value ?? '').toLowerCase().includes(normalized));
    });
  }, [bookings, keyword, roomLookup, userLookup]);

  const visibleBookings = filteredBookings.slice(
    (page - 1) * DEFAULT_ADMIN_PAGE_SIZE,
    page * DEFAULT_ADMIN_PAGE_SIZE,
  );

  const reload = () => dispatch(getAllBookingsThunk(undefined, { skipLoading: true }));

  const handleSaved = () => {
    setFormState(null);
    reload();
  };

  const handleDelete = async (booking) => {
    if (!(await confirmDelete(`lượt đặt phòng #${booking.id}`))) return;

    const result = await dispatch(deleteBookingThunk(booking.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã xóa lượt đặt phòng.');

    if (visibleBookings.length === 1 && page > 1) changePage(page - 1);
    reload();
  };

  const columns = [
    { key: 'id', header: 'Mã', className: 'text-muted' },
    {
      key: 'maPhong',
      header: 'Phòng',
      className: 'fw-semibold room-name-cell',
      render: (row) => roomLookup.get(row.maPhong)?.tenPhong || `Phòng #${row.maPhong}`,
    },
    {
      key: 'maNguoiDung',
      header: 'Người đặt',
      render: (row) => {
        const bookedBy = userLookup.get(row.maNguoiDung);
        return bookedBy ? (
          <div>
            <div className="fw-semibold">{bookedBy.name}</div>
            <div className="small text-muted">{bookedBy.email}</div>
          </div>
        ) : (
          `Người dùng #${row.maNguoiDung}`
        );
      },
    },
    {
      key: 'ngayDen',
      header: 'Thời gian',
      className: 'text-nowrap',
      render: (row) => {
        const nights = countNights(parseDate(row.ngayDen), parseDate(row.ngayDi));
        return (
          <div>
            <div>
              {formatDate(row.ngayDen)} → {formatDate(row.ngayDi)}
            </div>
            {nights > 0 && <div className="small text-muted">{nights} đêm</div>}
          </div>
        );
      },
    },
    { key: 'soLuongKhach', header: 'Số khách', render: (row) => `${row.soLuongKhach} khách` },
    {
      key: 'actions',
      header: '',
      headerClassName: 'text-end',
      render: (row) => (
        <RowActions onEdit={() => setFormState(row)} onDelete={() => handleDelete(row)} />
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Quản lý đặt phòng"
        description={`Tổng cộng ${filteredBookings.length} lượt đặt phòng.`}
        searchPlaceholder="Tìm theo phòng, người đặt, mã..."
        searchLabel="Tìm kiếm đặt phòng"
        onSearch={search}
        onCreate={() => setFormState({})}
        createLabel="Thêm đặt phòng"
      />

      <AdminTable
        columns={columns}
        rows={visibleBookings}
        isLoading={isLoading}
        error={error}
        onRetry={reload}
        emptyMessage="Không tìm thấy lượt đặt phòng nào."
      />

      <Pagination
        currentPage={page}
        totalRow={filteredBookings.length}
        pageSize={DEFAULT_ADMIN_PAGE_SIZE}
        onPageChange={changePage}
      />

      {formState && (
        <BookingFormModal
          booking={formState}
          rooms={allRooms}
          users={allUsers}
          bookings={bookings}
          onClose={() => setFormState(null)}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};

export default BookingManagement;
