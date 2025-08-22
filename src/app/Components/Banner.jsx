"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Banner = () => {
  return (
    <div className="container mx-auto">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop
        className="rounded-xl"
      >
        <SwiperSlide>
          <Image
            src="/carosel1.jpg"
            alt="Slide 1"
            width={1200}
            height={400}
            className="w-full h-[500px] object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src="/carosel2.jpg"
            alt="Slide 2"
            width={1200}
            height={400}
            className="w-full h-[500px] object-cover "
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            src="/carosel1.jpg"
            alt="Slide 3"
            width={1200}
            height={400}
            className="w-full h-[500px] object-cover"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
