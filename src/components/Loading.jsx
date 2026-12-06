import useLoading from '../customhooks/useLoading';

const Loading = ({ inline = false, message = 'Đang tải dữ liệu...' }) => {
  const { isLoading } = useLoading();

  if (inline) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center py-5 text-muted">
        <div className="spinner-border text-primary mb-2" role="status" aria-hidden="true" />
        <span className="small">{message}</span>
      </div>
    );
  }

  if (!isLoading) return null;

  return (
    <div className="loading-overlay" role="status" aria-live="polite" aria-label={message}>
      <div className="loading-spinner" />
    </div>
  );
};

export default Loading;
