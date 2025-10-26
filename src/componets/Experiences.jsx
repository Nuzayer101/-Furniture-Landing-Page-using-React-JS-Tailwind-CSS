import React from 'react'
import img from "../assets/experiences.png"
import arrow from "../assets/arrow.png"
const Experiences = () => {
  return (
    <div className=' flex  flex-col md:flex-row p-5 md:p-30 gap-14'>
        <div className=' w-full  md:w-1/2 '>
            <img src={img} alt="" />
        </div>
        <div className=' w-full md:w-1/2'>
            <h1 className=' capitalize  text-[#E58411]  font-light  mb-10 '>experiences</h1>
            <h2 className=' text-4xl capitalize font-bold  mb-10 '>we provide you the  <br />best experience</h2>
            <p className=' mb-12'>You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>

             <img src={arrow} alt="arrow" className="cursor-pointer hover:translate-x-1 transition" />
        </div>
    </div>
  )
}

export default Experiences