import Swal from 'sweetalert2';

const getThemeColor = (name, fallback) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

export const confirmAction = async ({
  title = 'Bạn chắc chắn chứ?',
  text = '',
  confirmText = 'Đồng ý',
}) => {
  const result = await Swal.fire({
    title,
    text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: 'Hủy',
    reverseButtons: true,
    focusCancel: true,
    confirmButtonColor: getThemeColor('--color-primary', '#ff385c'),
    cancelButtonColor: getThemeColor('--color-muted', '#717171'),
    background: getThemeColor('--color-surface', '#ffffff'),
    color: getThemeColor('--color-text', '#222222'),
  });

  return result.isConfirmed;
};

export const confirmDelete = (targetName) =>
  confirmAction({
    title: 'Xác nhận xóa',
    text: `Bạn có chắc muốn xóa ${targetName}? Hành động này không thể hoàn tác.`,
    confirmText: 'Xóa',
  });
