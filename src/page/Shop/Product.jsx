import React, { useState } from "react";
import { products } from "../../utils/products";
import ProductCard from "./ProductCard";

const Product = ({ hadline }) => {
  const categoryList = ["Chair", "Beds", "Sofa", "Lamp"];

  const [category, setCategory] = useState("Chair");

  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <section className="px-4 md:px-10 mb-56">
      {/* heading */}
      <div className="flex justify-center items-center">
        <h1 className="text-3xl md:text-4xl font-medium capitalize mt-14">
          {hadline}
        </h1>
      </div>

      {/* category section */}
      <div className="bg-amber-50 rounded-3xl w-full max-w-xl flex flex-wrap justify-center items-center gap-3 py-3 mx-auto mt-5">
        {categoryList.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`font-bold px-4 py-1 rounded-3xl transition ${
              category === item
                ? "bg-[#F6B76F] text-white"
                : "bg-white hover:text-[#E58411]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* product section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {filteredProducts.map((item, index) => (
          <ProductCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Product;
