import React from 'react'
import { FaSearch } from "react-icons/fa";
import heroBanner from "../assets/heroBanner.png"
const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center text-white "
      style={{ backgroundImage: `url(${heroBanner})` }}
    >
      <h1 className=" text-4xl md:text-7xl text-center capitalize pt-32 ">
        Make your interior more <br /> minimalistic & modern
      </h1>

      <p className=" text-sm text-center capitalize pt-8 ">
        Turn your room with panto into a lot more minimalist <br /> and modern
        with ease and speed
      </p>

      <div className="w-80 mx-auto mt-8 relative">
        <input
          type="text"
          placeholder="Search furniture"
          className="w-full bg-white/20 backdrop-blur-sm text-white placeholder-white
               py-2 pl-4 pr-10 rounded-full outline-none"
        />

        <button
          className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#E58411] w-8 h-8 
                     rounded-full flex items-center justify-center"
        >
          <FaSearch className="text-white text-sm" />
        </button>
      </div>



    </section>
  )
}

export default Hero