import React from 'react'
import   testimonial3 from  "../../assets/testimonial3.png"
import Experiences from './../../componets/Experiences';
const About = () => {
  return (
    <section className="min-h-screen">


      <div
        className="w-full h-[50vh] bg-center bg-cover bg-no-repeat text-white flex justify-center items-center"
        style={{ backgroundImage: `url(${testimonial3})` }}
      >
        <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
          About
        </h1>
    
      </div>
     <Experiences/>
    </section>
  );
  
}

export default About