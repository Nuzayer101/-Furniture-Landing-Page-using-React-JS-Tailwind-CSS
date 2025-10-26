import React from "react";
import material2 from "../../assets/testimonial1.png"; 
import Metarial from './../../componets/Metarial';


const Contact = () => {
  return (
    <section className="min-h-screen">


      <div
        className="w-full h-[50vh] bg-center bg-cover bg-no-repeat text-white flex justify-center items-center"
        style={{ backgroundImage: `url(${material2})` }}
      >
        <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
         Contact
        </h1>
    
      </div>
     
           <Metarial/>
    </section>
  );
};

export default Contact;
