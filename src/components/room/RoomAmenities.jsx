import {
  FiCheck,
  FiTv,
  FiWifi,
  FiX,
} from 'react-icons/fi';
import {
  MdKitchen,
  MdLocalLaundryService,
  MdOutlineAcUnit,
  MdOutlineDirectionsCar,
  MdOutlinePool,
  MdOutlineIron,
  MdOutlineCheckroom,
} from 'react-icons/md';

const AMENITIES = [
  { key: 'wifi', label: 'Wifi', icon: FiWifi },
  { key: 'tivi', label: 'Tivi', icon: FiTv },
  { key: 'dieuHoa', label: 'Điều hòa', icon: MdOutlineAcUnit },
  { key: 'bep', label: 'Bếp', icon: MdKitchen },
  { key: 'mayGiat', label: 'Máy giặt', icon: MdLocalLaundryService },
  { key: 'banLa', label: 'Bàn là', icon: MdOutlineIron },
  { key: 'banUi', label: 'Bàn ủi', icon: MdOutlineCheckroom },
  { key: 'doXe', label: 'Chỗ đỗ xe', icon: MdOutlineDirectionsCar },
  { key: 'hoBoi', label: 'Hồ bơi', icon: MdOutlinePool },
];

const RoomAmenities = ({ room }) => (
  <ul className="amenity-grid list-unstyled mb-0">
    {AMENITIES.map(({ key, label, icon: Icon }) => {
      const isAvailable = Boolean(room[key]);
      return (
        <li key={key} className={`amenity-item ${isAvailable ? '' : 'is-unavailable'}`}>
          <Icon size={22} aria-hidden="true" />
          <span className="flex-grow-1">{label}</span>
          {isAvailable ? (
            <FiCheck className="text-success" aria-label="Có" />
          ) : (
            <FiX aria-label="Không có" />
          )}
        </li>
      );
    })}
  </ul>
);

export default RoomAmenities;
