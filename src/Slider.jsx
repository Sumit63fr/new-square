"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

const SLIDER_DATA = [
    {
        src: "/assets/Rectangle.png",
    },
    {
        src: "/assets/Rectangle.png",
    },
    {
        src: "/assets/Rectangle.png",
    },
];

const Slider = () => {
    return (
        <Swiper
            className="h-full w-full"
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000 }}
            pagination={{
                clickable: true,
            }}
        >
            {SLIDER_DATA.map((item, index) => (
                <SwiperSlide key={index} className="!h-full">
                    <Image
                        src={item.src}
                        width={707}
                        height={707}
                        className="h-full w-full object-cover"
                        alt={`slide-${index + 1}`}
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default Slider;
