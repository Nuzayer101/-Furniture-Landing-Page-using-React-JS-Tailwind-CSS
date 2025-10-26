import React from "react";
import heroBanner from "../../assets/heroBanner.png";
import Product from "./Product";
const Shop = () => {
  return (
    <section className="min-h-screen">
      <div
        className="w-full h-[50vh] bg-center bg-cover text-white flex justify-center items-center"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <h1 className=" text-4xl font-bold  ">Shop Our Product</h1>
      </div>
   
     <Product hadline = "What Your Choice "/>
       
    </section>
  );
};

export default Shop;
