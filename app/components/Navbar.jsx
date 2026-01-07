"use client";
import { assets } from "@/assets/assets";
import { Phone } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

const Navbar = () => {
  const [isScroll, setScroll] = useState(false);

  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (scrollY > 50) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    });
  }, []);

  return (
    <>
      <nav className={`w-full fixed z-50 bg-white px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between ${isScroll ? "bg-white bg-opacity-50 backdrop-blur-lg shadow-sm" : ""}`}>
        <a href="#" className="flex items-center ">
          <Image
            alt=""
            src={assets.logo}
            className="w-10 sm:w-20 cursor-pointer mr-3"
          />
          <h3 className="font-BlackOps sm:text-xl font-bold tracking-wide">
            Divevora
          </h3>
        </a>

        <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${isScroll ? "" : "bg-white shadow-sm bg-opacity-50"}`}>
          <li>
            <a
              className="font-Ovo font-bold hover:border-b hover:border-blue-400"
              href="#"
            >
              Home
            </a>
          </li>
          <li>
            <a
              className="font-Ovo font-bold hover:border-b hover:border-blue-500"
              href="#about"
            >
              About US
            </a>
          </li>
          <li>
            <a
              className="font-Ovo font-bold hover:border-b hover:border-blue-500"
              href="#services"
            >
              Services
            </a>
          </li>
                    <li>
            <a
              className="font-Ovo font-bold hover:border-b hover:border-blue-500"
              href="#gallery"
            >
              Gallery
            </a>
          </li>
          <li>
            <a
              className="font-Ovo font-bold hover:border-b hover:border-blue-500"
              href="#contact"
            >
              Contact Us
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-4">
          {/* <button>
            <Image src={assets.moon_icon} alt="" className="w-6" />
          </button> */}
          <a
            className="hidden shadow-md shadow-gray-400 bg-[#FFD701] hover:scale-105 font-Ovo font-bold lg:flex items-center gap-3 px-10 py-2.5  rounded-full ml-4"
            href="#contact"
          >
            {" "}
            Book Now <Phone />
          </a>

          <button className="block md:hidden ml-3" onClick={openMenu}>
            <Image src={assets.menu_black} alt="" className="w-6" />
          </button>
        </div>
        {/* Mobile Menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen  bg-rose-50 transition duration-500"
        >
          <div className="absolute right-6 top-10" onClick={closeMenu}>
            <Image
              src={assets.close_black}
              alt=""
              className="w-5 cursor-pointer"
            />
          </div>

          <li>
            <a href="#" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeMenu}>
              About US
            </a>
          </li>
          <li>
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
          </li>
                    <li>
            <a href="#gallery" onClick={closeMenu}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu}>
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
