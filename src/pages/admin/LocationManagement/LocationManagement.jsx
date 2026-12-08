import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import AdminTable, { RowActions } from '../../../components/admin/AdminTable';
import Pagination from '../../../components/Pagination';
import { DEFAULT_ADMIN_PAGE_SIZE } from '../../../constants/appConstants';
import useListQuery from '../../../customhooks/useListQuery';
import { deleteViTriThunk, getViTriPhanTrangThunk } from '../../../redux/reducers/viTriReducer';
import { confirmDelete } from '../../../utils/confirm';
import LocationFormModal from './LocationFormModal';

const LocationManagement = () => {
  const dispatch = useDispatch();
  const { keyword, page, search, changePage } = useListQuery();
  const { locations, totalRow, isLoading, error } = useSelector((state) => state.viTriReducer);
  const [formState, setFormState] = useState(null);

  const fetchLocations = useCallback(
    (signal) =>
      dispatch(
        getViTriPhanTrangThunk(
          { pageIndex: page, pageSize: DEFAULT_ADMIN_PAGE_SIZE, keyword },
          signal,
        ),
      ),
    [dispatch, page, keyword],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchLocations(controller.signal);
    return () => controller.abort();
  }, [fetchLocations]);

  const handleSaved = () => {
    setFormState(null);
    fetchLocations();
  };

  const handleDelete = async (location) => {
    if (!(await confirmDelete(`vị trí "${location.tenViTri}"`))) return;

    const result = await dispatch(deleteViTriThunk(location.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã xóa vị trí.');

    if (locations.length === 1 && page > 1) {
      changePage(page - 1);
    } else {
      fetchLocations();
    }
  };

  const columns = [
    { key: 'id', header: 'Mã', className: 'text-muted' },
    {
      key: 'hinhAnh',
      header: 'Hình ảnh',
      render: (row) =>
        row.hinhAnh ? (
          <img src={row.hinhAnh} alt={row.tenViTri} className="table-thumb" loading="lazy" />
        ) : (
          <div className="table-thumb table-thumb--empty" aria-hidden="true" />
        ),
    },
    { key: 'tenViTri', header: 'Tên vị trí', className: 'fw-semibold' },
    { key: 'tinhThanh', header: 'Tỉnh thành' },
    { key: 'quocGia', header: 'Quốc gia' },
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
        title="Quản lý vị trí"
        description={`Tổng cộng ${totalRow} vị trí trong hệ thống.`}
        searchPlaceholder="Tìm theo tên vị trí, tỉnh thành..."
        searchLabel="Tìm kiếm vị trí"
        onSearch={search}
        onCreate={() => setFormState({})}
        createLabel="Thêm vị trí"
      />

      <AdminTable
        columns={columns}
        rows={locations}
        isLoading={isLoading}
        error={error}
        onRetry={() => fetchLocations()}
        emptyMessage="Không tìm thấy vị trí nào."
      />

      <Pagination
        currentPage={page}
        totalRow={totalRow}
        pageSize={DEFAULT_ADMIN_PAGE_SIZE}
        onPageChange={changePage}
      />

      {formState && (
        <LocationFormModal
          location={formState}
          onClose={() => setFormState(null)}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};

export default LocationManagement;
