import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/Panto.png";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  const navItems = [
    { path: "/", label: "Furniture" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`${
          scroll ? "bg-white text-black shadow-md" : "text-white"
        } flex justify-between items-center py-6 px-6 md:px-12 w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300`}
      >
        {/* Logo */}
        <img src={logo} alt="logo" className="w-28" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-12 font-bold">
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "text-amber-700 font-extrabold" : ""
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Cart (Desktop) */}
        <div className="relative text-2xl mr-4 hidden md:block">
          <FaShoppingCart className={scroll ? "text-black" : "text-white"} />
          <span className="absolute -top-2 -right-2 bg-[#E58411] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            0
          </span>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-3xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <FaTimes className={scroll ? "text-black" : "text-white"} />
          ) : (
            <FaBars className={scroll ? "text-black" : "text-white"} />
          )}
        </button>
      </header>

      {/* MOBILE BACKDROP */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9990]"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 p-6 shadow-lg
        transform ${isOpen ? "translate-x-0" : "translate-x-full"}
        transition-transform duration-300 
        bg-black text-white z-[9999]`}
      >
        {/* Links */}
        <ul className="flex flex-col gap-6 mt-16 font-semibold">
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-amber-700 font-extrabold" : ""
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Cart (Mobile) */}
        <div className="relative text-2xl mt-10">
          <FaShoppingCart className="text-white" />
          <span className="absolute -top-2 -right-2 bg-[#E58411] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            0
          </span>
        </div>
      </div>
    </>
  );
};

export default Navbar;
