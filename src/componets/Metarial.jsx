import React from 'react'
import arrow from "../assets/arrow.png"
import material1 from "../assets/material1.png"   
import material2 from "../assets/material2.png"   
import material3 from "../assets/material3.png"   

const Metarial = () => {
  return (
    <div className='flex flex-col md:flex-row p-5 md:p-30 gap-14'>
      <div className='w-full md:w-1/2'>
        <h1 className='capitalize text-[#E58411] font-light mb-10'>Materials</h1>
        <h2 className='text-4xl capitalize font-bold mb-10'>Very serious materials for making <br/>furniture</h2>
        <p className='mb-12'>
         Because panto was very serious about designing furniture for our environment, using a very expensive and famous capital but at a relatively low price
        </p>
        <img src={arrow} alt="arrow" className="cursor-pointer hover:translate-x-1 transition" />
      </div>

    
      <div className='grid md:w-1/2 grid-cols-2 gap-5 md:items-end'>
        <img className='w-full h-auto object-cover' src={material1} alt="material1" />
        <img className='row-span-2 w-full h-full object-cover' src={material3} alt="material3" />
        <img className='w-full h-auto object-cover' src={material2} alt="material2" />
      </div>
    </div>
  )
}

export default Metarial
