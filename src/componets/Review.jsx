import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination } from "swiper/modules";
import { reviews } from "../utils/Review";
const Review = () => {
  return (
    <div className=" pb-32">

      <div>
        <h1 className=" text-sm font-bold text-center text-[#E58411] mb-6 capitalize ">Our Client Reviews</h1>
        <h1 className=" text-4xl font-bold text-center text-[#1E1E1E] mb-6 capitalize ">Our Client Reviews</h1>
      </div>  
      <Swiper
        slidesPerView={1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {reviews.map((review, index) => {
          return (

        
            <SwiperSlide
              className=" bg-no-repeat bg-cover rounded-lg pb-11 "
              key={index}
              style={{ backgroundImage: `url(${review.coverImg}) ` }}
            >
              <div className=" h-[70vh] p-5 flex justify-center items-center relative">
                <div className=" w-[250px]  bg-[#FFFFFF] p-3.5 rounded-sm">
                  <img className=" mx-auto mb-6" src={review.image} alt="" />
                  <div>
                    <h1 className=" text-center text-2xl mb-2.5 font-semibold">{review.name}</h1>
                    <p  className=" text-center text-sm pb-9 font-semibold">{review.review}</p>
                </div>
                </div>
                
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Review;
