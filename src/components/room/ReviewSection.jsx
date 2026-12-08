import { useFormik } from 'formik';
import { useEffect } from 'react';
import { FiMessageSquare, FiTrash2 } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import useAuth from '../../customhooks/useAuth';
import {
  createCommentThunk,
  deleteCommentThunk,
  getCommentsByRoomThunk,
} from '../../redux/reducers/binhLuanReducer';
import { confirmDelete } from '../../utils/confirm';
import { formatDate, getInitials } from '../../utils/format';
import StarRating from '../StarRating';

const commentSchema = Yup.object({
  saoBinhLuan: Yup.number().min(1, 'Vui lòng chọn số sao').required(),
  noiDung: Yup.string()
    .trim()
    .min(5, 'Nội dung tối thiểu 5 ký tự')
    .max(500, 'Nội dung tối đa 500 ký tự')
    .required('Vui lòng nhập nội dung bình luận'),
});

const getAverageRating = (comments) =>
  comments.length
    ? comments.reduce((sum, comment) => sum + Number(comment.saoBinhLuan || 0), 0) / comments.length
    : 0;

const ReviewSection = ({ roomId }) => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { comments, isLoading } = useSelector((state) => state.binhLuanReducer);

  useEffect(() => {
    const controller = new AbortController();
    dispatch(getCommentsByRoomThunk(roomId, controller.signal));
    return () => controller.abort();
  }, [dispatch, roomId]);

  const reload = () => dispatch(getCommentsByRoomThunk(roomId, undefined, { skipLoading: true }));

  const formik = useFormik({
    initialValues: { saoBinhLuan: 5, noiDung: '' },
    validationSchema: commentSchema,
    onSubmit: async (values, { resetForm }) => {
      const result = await dispatch(
        createCommentThunk({
          maPhong: Number(roomId),
          maNguoiBinhLuan: user.id,
          ngayBinhLuan: new Date().toISOString(),
          noiDung: values.noiDung.trim(),
          saoBinhLuan: values.saoBinhLuan,
        }),
      );

      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      toast.success('Cảm ơn bạn đã đánh giá!');
      resetForm();
      reload();
    },
  });

  const handleDelete = async (comment) => {
    if (!(await confirmDelete('bình luận này'))) return;

    const result = await dispatch(deleteCommentThunk(comment.id));
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success('Đã xóa bình luận.');
    reload();
  };

  const noiDungError = formik.touched.noiDung && formik.errors.noiDung;
  const average = getAverageRating(comments);

  return (
    <section aria-labelledby="reviews-heading" className="detail-block">
      <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
        <h2 id="reviews-heading" className="h4 fw-bold mb-0">
          Đánh giá
        </h2>
        {comments.length > 0 && (
          <div className="d-flex align-items-center gap-2">
            <StarRating value={average} />
            <span className="fw-semibold">{average.toFixed(1)}</span>
            <span className="text-muted small">({comments.length} đánh giá)</span>
          </div>
        )}
      </div>

      {isAuthenticated ? (
        <form className="review-form mb-4" onSubmit={formik.handleSubmit} noValidate>
          <div className="d-flex align-items-center gap-3 mb-2">
            <span className="small fw-semibold">Chất lượng</span>
            <StarRating
              value={formik.values.saoBinhLuan}
              onChange={(value) => formik.setFieldValue('saoBinhLuan', value)}
              size={22}
            />
          </div>
          <textarea
            name="noiDung"
            rows={3}
            className={`form-control ${noiDungError ? 'is-invalid' : ''}`}
            placeholder="Chia sẻ trải nghiệm của bạn về chỗ ở này..."
            aria-label="Nội dung bình luận"
            value={formik.values.noiDung}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {noiDungError && <div className="invalid-feedback d-block">{formik.errors.noiDung}</div>}
          <div className="text-end mt-2">
            <button type="submit" className="btn btn-primary rounded-pill px-4" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}
            </button>
          </div>
        </form>
      ) : (
        <div className="alert alert-light border mb-4">
          <Link to="/dang-nhap" className="fw-semibold">
            Đăng nhập
          </Link>{' '}
          để chia sẻ đánh giá của bạn về chỗ ở này.
        </div>
      )}

      {isLoading && comments.length === 0 && (
        <div className="skeleton-box" style={{ height: '90px' }} aria-label="Đang tải bình luận" />
      )}

      {!isLoading && comments.length === 0 && (
        <p className="text-muted d-flex align-items-center gap-2">
          <FiMessageSquare aria-hidden="true" />
          <span>Chưa có đánh giá nào. Hãy là người đầu tiên!</span>
        </p>
      )}

      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
        {[...comments].reverse().map((comment) => {
          const canDelete = isAdmin || (user && comment.maNguoiBinhLuan === user.id);
          const authorName = comment.tenNguoiBinhLuan || `Người dùng #${comment.maNguoiBinhLuan}`;

          return (
            <li key={comment.id} className="review-item">
              {comment.avatar ? (
                <img src={comment.avatar} alt="" className="avatar-circle" loading="lazy" />
              ) : (
                <span className="avatar-circle avatar-fallback" aria-hidden="true">
                  {getInitials(authorName)}
                </span>
              )}
              <div className="flex-grow-1 min-w-0">
                <div className="d-flex flex-wrap justify-content-between gap-2">
                  <div>
                    <div className="fw-semibold">{authorName}</div>
                    <div className="small text-muted">{formatDate(comment.ngayBinhLuan)}</div>
                  </div>
                  <StarRating value={comment.saoBinhLuan} size={14} />
                </div>
                <p className="mb-0 mt-2 review-text">{comment.noiDung}</p>
              </div>
              {canDelete && (
                <button
                  type="button"
                  className="btn btn-sm btn-link text-danger align-self-start"
                  onClick={() => handleDelete(comment)}
                  aria-label="Xóa bình luận"
                >
                  <FiTrash2 aria-hidden="true" />
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default ReviewSection;
