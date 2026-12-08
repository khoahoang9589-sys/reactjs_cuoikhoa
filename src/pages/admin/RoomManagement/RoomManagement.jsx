import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import AdminTable, { RowActions } from '../../../components/admin/AdminTable';
import Pagination from '../../../components/Pagination';
import { DEFAULT_ADMIN_PAGE_SIZE } from '../../../constants/appConstants';
import useListQuery from '../../../customhooks/useListQuery';
import { deleteRoomThunk, getRoomPageThunk } from '../../../redux/reducers/phongReducer';
import { getAllViTriThunk } from '../../../redux/reducers/viTriReducer';
import { confirmDelete } from '../../../utils/confirm';
import { formatCurrency } from '../../../utils/format';
import RoomFormModal from './RoomFormModal';

const RoomManagement = () => {
  const dispatch = useDispatch();
  const { keyword, page, search, changePage } = useListQuery();
  const { page: roomPage, isLoading, error } = useSelector((state) => state.phongReducer);
  const allLocations = useSelector((state) => state.viTriReducer.allLocations);
  const [formState, setFormState] = useState(null);

  const locationNames = useMemo(
    () => new Map(allLocations.map((item) => [item.id, item.tenViTri])),
    [allLocations],
  );

  const fetchRooms = useCallback(
    (signal) =>
      dispatch(
        getRoomPageThunk({ pageIndex: page, pageSize: DEFAULT_ADMIN_PAGE_SIZE, keyword }, signal),
      ),
    [dispatch, page, keyword],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchRooms(controller.signal);
    return () => controller.abort();
  }, [fetchRooms]);

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getAllViTriThunk(controller.signal));
    return () => controller.abort();
  }, [dispatch]);

  const handleSaved = () => {
    setFormState(null);
    fetchRooms();
  };

  const handleDelete = async (room) => {
    if (!(await confirmDelete(`phòng "${room.tenPhong}"`))) return;

    const result = await dispatch(deleteRoomThunk(room.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã xóa phòng.');

    if (roomPage.items.length === 1 && page > 1) {
      changePage(page - 1);
    } else {
      fetchRooms();
    }
  };

  const columns = [
    { key: 'id', header: 'Mã', className: 'text-muted' },
    {
      key: 'hinhAnh',
      header: 'Hình ảnh',
      render: (row) =>
        row.hinhAnh ? (
          <img src={row.hinhAnh} alt={row.tenPhong} className="table-thumb" loading="lazy" />
        ) : (
          <div className="table-thumb table-thumb--empty" aria-hidden="true" />
        ),
    },
    {
      key: 'tenPhong',
      header: 'Tên phòng',
      className: 'fw-semibold room-name-cell',
      render: (row) => <span title={row.tenPhong}>{row.tenPhong}</span>,
    },
    {
      key: 'maViTri',
      header: 'Vị trí',
      render: (row) => locationNames.get(row.maViTri) || `#${row.maViTri}`,
    },
    {
      key: 'capacity',
      header: 'Sức chứa',
      render: (row) => `${row.khach} khách · ${row.phongNgu} PN · ${row.giuong} giường`,
    },
    {
      key: 'giaTien',
      header: 'Giá / đêm',
      className: 'text-nowrap fw-semibold',
      render: (row) => formatCurrency(row.giaTien),
    },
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
        title="Quản lý phòng thuê"
        description={`Tổng cộng ${roomPage.totalRow} phòng trong hệ thống.`}
        searchPlaceholder="Tìm theo tên phòng..."
        searchLabel="Tìm kiếm phòng"
        onSearch={search}
        onCreate={() => setFormState({})}
        createLabel="Thêm phòng"
      />

      <AdminTable
        columns={columns}
        rows={roomPage.items}
        isLoading={isLoading}
        error={error}
        onRetry={() => fetchRooms()}
        emptyMessage="Không tìm thấy phòng nào."
      />

      <Pagination
        currentPage={page}
        totalRow={roomPage.totalRow}
        pageSize={DEFAULT_ADMIN_PAGE_SIZE}
        onPageChange={changePage}
      />

      {formState && (
        <RoomFormModal
          room={formState}
          locations={allLocations}
          onClose={() => setFormState(null)}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};

export default RoomManagement;
