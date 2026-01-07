import { assets } from "@/assets/assets";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-[#BAB4B4]  pt-10 sm:pt-10  px-4 sm:px-10 lg:px-24 xl:px-40">
      {/* top footer */}
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10 ">
        <div className="space-y-5 text-sm text-gray-700 ">
          <Image src={assets.footer_logo} alt="logo" className="w-32 sm:w-44" />
          <p className="max-w-md">
            Divevora is your gateway to unforgettable underwater adventures. We
            connect divers with breathtaking dive sites, expert guidance, and
            safe, well-organized experiences, helping you explore the beauty of
            the ocean with confidence and excitement.
          </p>

          <ul className="flex gap-8">
            <li>
              <a className="hover:text-black hover:font-bold " href="#">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-black hover:font-bold " href="#about">
                About Us
              </a>
            </li>
            <li>
              <a className="hover:text-black hover:font-bold " href="#services">
                Services
              </a>
            </li>

            <li>
              <a className="hover:text-black hover:font-bold " href="#gallery">
                Gallery
              </a>
            </li>
            <li>
              <a className="hover:text-black hover:font-bold " href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="text-gray-600 ">
          <h3 className="font-bold text-black ">Our Location</h3>
          <p className="mt-2">123 Business Street, Suite 100</p>
          <p className="mt-1">New York, NY 10001</p>
        </div>
      </div>
      <hr className="my-6 border-gray-300 " />
      {/* bottom footer */}

      <div className="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap">
        <p className="flex flex-wrap">
          {" "}
          Copyright 2026 © Divevora - All right Reserved
        </p>
        <div className="flex items-center justify-between gap-4 ">
          <Facebook className="text-blue-900" />
          <Youtube className="text-red-900" />
          <Instagram className="text-indigo-700" />
          <Linkedin className="text-blue-900" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
