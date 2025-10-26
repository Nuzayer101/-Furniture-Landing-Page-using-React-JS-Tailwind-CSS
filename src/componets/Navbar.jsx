import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Panto.png";
import { FaShoppingCart } from "react-icons/fa";
const Navbar = () => {
  const navItems = [
    { path: "/", label: "Furniture" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <div>
      <header className= {` flex justify-between items-center text-white py-10 px-6 md:w-screen fixed top-0 left-0 right-0 z-50`}>
        {/* logo */}
        <img src={logo} alt="" />
        <ul className=" flex gap-12 font-bold  ">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link className="hover:text-[#E58411]" to={item.path}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative text-2xl mr-4">
          <FaShoppingCart />

          <span className="absolute -top-2 -right-2 bg-[#E58411] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            0
          </span>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
