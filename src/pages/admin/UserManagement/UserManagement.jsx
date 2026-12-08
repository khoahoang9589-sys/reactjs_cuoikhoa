import { useCallback, useEffect, useState } from 'react';
import { FiShield } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AdminPageHeader from '../../../components/admin/AdminPageHeader';
import AdminTable, { RowActions } from '../../../components/admin/AdminTable';
import Pagination from '../../../components/Pagination';
import { DEFAULT_ADMIN_PAGE_SIZE, USER_ROLES } from '../../../constants/appConstants';
import useAuth from '../../../customhooks/useAuth';
import useListQuery from '../../../customhooks/useListQuery';
import { deleteUserThunk, getUserPageThunk } from '../../../redux/reducers/nguoiDungReducer';
import { confirmDelete } from '../../../utils/confirm';
import { formatDate, getInitials } from '../../../utils/format';
import UserFormModal from './UserFormModal';

const UserManagement = () => {
  const dispatch = useDispatch();
  const { user: currentUser } = useAuth();
  const { keyword, page, search, changePage } = useListQuery();
  const { page: userPage, isLoading, error } = useSelector((state) => state.nguoiDungReducer);
  const [formState, setFormState] = useState(null);

  const fetchUsers = useCallback(
    (signal) =>
      dispatch(
        getUserPageThunk({ pageIndex: page, pageSize: DEFAULT_ADMIN_PAGE_SIZE, keyword }, signal),
      ),
    [dispatch, page, keyword],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal);
    return () => controller.abort();
  }, [fetchUsers]);

  const handleSaved = () => {
    setFormState(null);
    fetchUsers();
  };

  const handleDelete = async (target) => {
    if (!(await confirmDelete(`người dùng "${target.name}"`))) return;

    const result = await dispatch(deleteUserThunk(target.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã xóa người dùng.');

    if (userPage.items.length === 1 && page > 1) {
      changePage(page - 1);
    } else {
      fetchUsers();
    }
  };

  const columns = [
    { key: 'id', header: 'Mã', className: 'text-muted' },
    {
      key: 'name',
      header: 'Người dùng',
      render: (row) => (
        <div className="d-flex align-items-center gap-2">
          {row.avatar ? (
            <img src={row.avatar} alt="" className="avatar-circle" loading="lazy" />
          ) : (
            <span className="avatar-circle avatar-fallback" aria-hidden="true">
              {getInitials(row.name)}
            </span>
          )}
          <span className="fw-semibold">{row.name}</span>
        </div>
      ),
    },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Điện thoại', className: 'text-nowrap' },
    {
      key: 'birthday',
      header: 'Ngày sinh',
      className: 'text-nowrap',
      render: (row) => formatDate(row.birthday),
    },
    {
      key: 'role',
      header: 'Vai trò',
      render: (row) =>
        row.role === USER_ROLES.ADMIN ? (
          <span className="badge rounded-pill text-bg-danger d-inline-flex align-items-center gap-1">
            <FiShield aria-hidden="true" /> Admin
          </span>
        ) : (
          <span className="badge rounded-pill text-bg-secondary">User</span>
        ),
    },
    {
      key: 'actions',
      header: '',
      headerClassName: 'text-end',
      render: (row) => (
        <RowActions
          onEdit={() => setFormState({ user: row })}
          onDelete={() => handleDelete(row)}
          disableDelete={row.id === currentUser?.id}
        />
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Quản lý người dùng"
        description={`Tổng cộng ${userPage.totalRow} tài khoản trong hệ thống.`}
        searchPlaceholder="Tìm theo tên, email..."
        searchLabel="Tìm kiếm người dùng"
        onSearch={search}
        onCreate={() => setFormState({ defaultRole: USER_ROLES.USER })}
        createLabel="Thêm người dùng"
        extraAction={
          <button
            type="button"
            className="btn btn-outline-primary d-inline-flex align-items-center gap-2 text-nowrap"
            onClick={() => setFormState({ defaultRole: USER_ROLES.ADMIN })}
          >
            <FiShield aria-hidden="true" />
            <span>Thêm quản trị viên</span>
          </button>
        }
      />

      <AdminTable
        columns={columns}
        rows={userPage.items}
        isLoading={isLoading}
        error={error}
        onRetry={() => fetchUsers()}
        emptyMessage="Không tìm thấy người dùng nào."
      />

      <Pagination
        currentPage={page}
        totalRow={userPage.totalRow}
        pageSize={DEFAULT_ADMIN_PAGE_SIZE}
        onPageChange={changePage}
      />

      {formState && (
        <UserFormModal
          user={formState.user}
          defaultRole={formState.defaultRole}
          onClose={() => setFormState(null)}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};

export default UserManagement;
