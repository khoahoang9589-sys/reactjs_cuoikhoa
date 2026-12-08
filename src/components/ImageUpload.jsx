import { useRef, useState } from 'react';
import { FiImage, FiUploadCloud } from 'react-icons/fi';
import { toast } from 'react-toastify';

const MAX_IMAGE_SIZE_MB = 5;

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const ImageUpload = ({ label = 'Hình ảnh', currentUrl, onChange, shape = 'rect' }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState('');

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chọn tệp hình ảnh.');
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      toast.error(`Ảnh không được vượt quá ${MAX_IMAGE_SIZE_MB}MB.`);
      return;
    }

    setPreview(await readAsDataUrl(file));
    onChange(file);
  };

  const shownImage = preview || currentUrl;

  return (
    <div className="mb-3">
      <span className="form-label small fw-semibold d-block">{label}</span>
      <div className="d-flex align-items-center gap-3">
        <div className={`image-upload-preview ${shape === 'round' ? 'is-round' : ''}`}>
          {shownImage ? (
            <img src={shownImage} alt="Ảnh xem trước" />
          ) : (
            <FiImage size={28} className="text-muted" aria-hidden="true" />
          )}
        </div>
        <div>
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-2"
            onClick={() => inputRef.current?.click()}
          >
            <FiUploadCloud aria-hidden="true" />
            <span>{shownImage ? 'Đổi ảnh' : 'Chọn ảnh'}</span>
          </button>
          <div className="form-text">JPG, PNG, tối đa {MAX_IMAGE_SIZE_MB}MB</div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="d-none"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

export default ImageUpload;
