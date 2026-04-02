import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function MainSlider() {
  return (
    <Swiper spaceBetween={20} slidesPerView={1}>
      <SwiperSlide>Slide 1</SwiperSlide>
      <SwiperSlide>Slide 2</SwiperSlide>
    </Swiper>
  );
}