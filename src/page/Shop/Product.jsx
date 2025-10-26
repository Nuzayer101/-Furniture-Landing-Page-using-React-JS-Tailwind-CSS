import React, { useState } from 'react'
import { products } from '../../utils/products'
import ProductCard from './ProductCard'



const Product = ({hadline}) => {
      const catagorylist = [
        "Chair", "Beds", "Sofa", "Lamp"
      ]

      const [category, setCategory] = useState("Chair");

      const filterProduct = products.filter((product) => product.category === category)
  return (
   <section>
     <div className=' flex justify-center items-center '>
        <h1 className=' text-4xl font-medium capitalize mt-14' >{hadline}</h1>

    
    </div>
    {/* catagory section */}
      <div className=' bg-amber-50 w-80 h-auto flex justify-center items-center gap-6 capitalize  mx-auto mt-4'>
         {catagorylist.map((item) => {
  return (
    <button
      key={item}
      onClick={() => setCategory(item)}
      className={`hover:text-[#E58411] font-bold px-2.5 rounded-3xl ${
        category === item ? "bg-[#F6B76F]" : "bg-white"
      }`}
    >
      {item}
    </button>
  );
})}


        
      </div>

      {/* product  section  */}
    <div className=' grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6  rounded-2xl mt-11'>
          {filterProduct.map((item, index) => {
            return <ProductCard key={index} item = {item}/>
        })}

    </div>

      
   </section>
  )
}

export default Product