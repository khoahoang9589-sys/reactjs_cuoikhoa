import { Modal } from 'react-bootstrap';

const FormModal = ({ show, title, size = 'lg', onHide, formId, isSubmitting, submitLabel, children }) => (
  <Modal show={show} onHide={onHide} size={size} centered backdrop="static" scrollable>
    <Modal.Header closeButton>
      <Modal.Title as="h2" className="h5 fw-bold">
        {title}
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>{children}</Modal.Body>
    <Modal.Footer>
      <button type="button" className="btn btn-outline-secondary" onClick={onHide}>
        Hủy
      </button>
      <button type="submit" form={formId} className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Đang lưu...' : submitLabel}
      </button>
    </Modal.Footer>
  </Modal>
);

export default FormModal;
