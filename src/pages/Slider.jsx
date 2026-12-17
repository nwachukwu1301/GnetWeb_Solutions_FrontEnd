// Import Swiper React components
// 


import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import banner1 from './img/coding01.jpg';
import banner2 from './img/coding1.jpg';
import banner3 from './img/coding2.jpg';
import banner4 from './img/board_members.jpg';

const slides = [
  { id: 1, image: banner1, alt: 'Coding workspace 1' },
  { id: 2, image: banner2, alt: 'Coding workspace 2' },
  { id: 3, image: banner3, alt: 'Web development screen' },
  { id: 4, image: banner4, alt: 'GnetWeb Solutions board members' },
];

const Slider = () => {
  return (
    <Swiper
      className="hero-swiper"
      spaceBetween={16}
      slidesPerView={1}
      loop={true}
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="slide-item">
            <img src={slide.image} alt={slide.alt} />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
