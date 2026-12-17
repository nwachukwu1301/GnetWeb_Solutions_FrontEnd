// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import { Navigation, Pagination, Autoplay } from 'swiper/modules'; // Import modules
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import banner1 from './img/coding01.jpg';
import banner2 from './img/coding1.jpg';
import banner3 from './img/coding2.jpg';
import banner4 from './img/board_members.jpg';


export default () => {
  return (
    <Swiper
      spaceBetween={10}
      slidesPerView={1}
      modules={[Navigation, Pagination, Autoplay]} // Register modules
      navigation pagination={{ clickable: true }}
      autoplay={{ delay: 2500 }}

      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
{/* ========================SLIDE 1 ==============================================*/}
        <SwiperSlide>
      
            <div className="hero">
                <img src={banner1} width={100}></img>
            </div>
        
        </SwiperSlide>
{/* ===============    SLIDE 2  ==================================================  */}
        <SwiperSlide>
            <div className="hero">
                <img src={banner2}></img>
            </div>
        </SwiperSlide>

{/* =========================SLIDE 3=========================================================== */}
      <SwiperSlide>
        <div className="hero">
          <img src={banner3}></img>
        </div>
      </SwiperSlide>

{/* ============================SLIDE 4 ==================================================== */}

      <SwiperSlide>
        <div className="hero">
          <img src={banner4}></img>
        </div>
        
      </SwiperSlide>
    
    </Swiper>
  );
};