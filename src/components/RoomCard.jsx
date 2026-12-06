import { FiUsers } from 'react-icons/fi';

const FALLBACK_ROOM_IMG =
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=70';

const RoomCard = ({ room, onSelect }) => {
  if (!room) return null;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(room);
    }
  };

  return (
    <article
      className="room-card d-flex flex-column"
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(room)}
      onKeyDown={handleKeyDown}
    >
      <img
        src={room.hinhAnh || FALLBACK_ROOM_IMG}
        alt={room.tenPhong || 'Hình ảnh phòng cho thuê'}
        className="room-card-img"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = FALLBACK_ROOM_IMG;
        }}
      />
      <div className="p-3 d-flex flex-column flex-grow-1">
        <h3 className="h6 fw-semibold mb-1 text-truncate" title={room.tenPhong}>
          {room.tenPhong}
        </h3>
        <p className="small text-muted mb-2 d-flex align-items-center gap-1">
          <FiUsers size={14} aria-hidden="true" />
          <span>
            {room.khach} khách · {room.phongNgu} phòng ngủ · {room.phongTam} phòng tắm
          </span>
        </p>
        <div className="mt-auto fw-bold text-primary">
          {Number(room.giaTien || 0).toLocaleString('en-US')} USD{' '}
          <span className="fw-normal text-muted small">/ đêm</span>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
