import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const SHOWCASE_IMAGES = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=70',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=70',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=70',
];

const RoomGallery = ({ roomName, roomImage, locationImage }) => {
  const images = [...new Set([roomImage, locationImage, ...SHOWCASE_IMAGES].filter(Boolean))];

  return (
    <Swiper
      className="room-gallery"
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      loop={images.length > 1}
      aria-label={`Hình ảnh ${roomName}`}
    >
      {images.map((src, index) => (
        <SwiperSlide key={src}>
          <img
            src={src}
            alt={`${roomName} - ảnh ${index + 1}`}
            className="room-gallery-img"
            loading={index === 0 ? 'eager' : 'lazy'}
            onError={(event) => {
              event.currentTarget.src = SHOWCASE_IMAGES[0];
            }}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default RoomGallery;
