import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import flyer1 from "../../assets/flyers/flyer1.jpg";
import flyer2 from "../../assets/flyers/flyer2.jpg";
import flyer3 from "../../assets/flyers/flyer3.jpg";
import flyer4 from "../../assets/flyers/flyer4.jpg";
import flyer5 from "../../assets/flyers/flyer5.jpg";
import flyer6 from "../../assets/flyers/flyer6.jpg";
import flyer7 from "../../assets/flyers/flyer7.jpg";
import flyer8 from "../../assets/flyers/flyer8.jpg";

const slides = [
  flyer1,
  flyer2,
  flyer3,
  flyer4,
  flyer5,
  flyer6,
  flyer7,
  flyer8,
];

function Slideshow() {
  return (
    <Swiper
      modules={[Autoplay, EffectFade]}
      effect="fade"
      loop={true}
      speed={1200}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
      }}
      className="w-full h-screen"
    >
      {slides.map((image, index) => (
        <SwiperSlide key={index}>
          <div
            className="relative w-full h-screen overflow-hidden bg-black"
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
            }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/45"></div>

            {/* Zoom Animation */}
            <div
              className="absolute inset-0 animate-[zoom_8s_linear_infinite]"
              style={{
                backgroundImage: `url(${image})`,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                opacity: 0.9,
              }}
            ></div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default Slideshow;