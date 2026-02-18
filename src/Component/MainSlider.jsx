import React from "react";
import Slick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./MainSlider.css";

const Slider = Slick.default;

function MainSlider() {
  const settings = {
    // dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="SliderImg" >
      <Slider {...settings}>
        <div><img src="https://tabglobalawards.com/leadership/assets/img/slide-1.jpg" /></div>
        <div><img src="https://tabglobalawards.com/leadership/assets/img/slide-2.jpg" /></div>
        <div><img src="https://tabglobalawards.com/leadership/assets/img/slide-3.jpg" /></div>
      </Slider>
    </div>
  );
}

export default MainSlider;
