import React from "react";
import arrow from "../assets/arrow.png";

const Whychose = () => {
  return (
    <div className="flex flex-wrap md:flex-nowrap gap-28 p-10 w-screen items-start">
      
      {/* Title */}
      <div>
        <h1 className="text-4xl font-semibold leading-tight">
          Why <br /> Choosing Us
        </h1>
      </div>

      {/* Card 1 */}
      <div className="w-60">
        <h2 className="text-2xl mb-5 font-bold capitalize">
          Luxury facilities
        </h2>
        <p className="text-sm mb-6 text-gray-600">
          The advantage of hiring a workspace with us is that gives you
          comfortable service and all-around facilities.
        </p>
        <img src={arrow} alt="arrow" className="cursor-pointer hover:translate-x-1 transition" />
      </div>

      {/* Card 2 */}
      <div className="w-60">
        <h2 className="text-2xl mb-5 font-bold capitalize">
          Affordable Price
        </h2>
        <p className="text-sm mb-6 text-gray-600">
          The advantage of hiring a workspace with us is that gives you
          comfortable service and all-around facilities.
        </p>
        <img src={arrow} alt="arrow" className="cursor-pointer hover:translate-x-1 transition" />
      </div>

      {/* Card 3 */}
      <div className="w-60">
        <h2 className="text-2xl mb-5 font-bold capitalize">
          Many Choices
        </h2>
        <p className="text-sm mb-6 text-gray-600">
          The advantage of hiring a workspace with us is that gives you
          comfortable service and all-around facilities.
        </p>
        <img src={arrow} alt="arrow" className="cursor-pointer hover:translate-x-1 transition" />
      </div>

    </div>
  );
};

export default Whychose;
