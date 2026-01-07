"use client";
import aboutCards, { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <section id="about" className="w-full px-6 lg:px-[12%] py-20 scroll-mt-20 ">
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h4 className="text-lg font-ovo font-bold mb-2">📖 Our Story</h4>
        <h2 className="text-4xl md:text-5xl font-ovo text-[#1765F4] font-bold">
          The Heart Behind Divevora
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-center lg:items-center gap-16 lg:gap-24">
        {/* Left Side Image */}
        <div className="flex-shrink-0 w-full lg:w-1/3 rounded-3xl overflow-hidden shadow-lg">
          <Image
            src={assets.about_us}
            alt="About Us"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        {/* Right Side Text + Cards */}
        <div className="flex-1 flex flex-col items-center lg:items-start">
          {/* Paragraph */}
          <p className="mb-12 max-w-2xl text-center lg:text-justify  font-ovo text-lg">
            Divevora is your gateway to unforgettable underwater adventures. We
            connect divers with breathtaking dive sites, expert guidance, and
            safe, well-organized experiences, helping you explore the beauty of
            the ocean with confidence and excitement.
          </p>

          {/* Cards */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
            {aboutCards.map(({ icon: Icon, title }, index) => (
              <li
                key={index}
                className="flex flex-col items-center text-center p-6  border border-[#1765F4] dark:border-[#1765F4] rounded-xl shadow-sm hover:shadow-lg transition-shadow transform hover:bg-lightHover hover:-translate-y-1  cursor-pointer"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#1765F4] dark:bg-[#1765F4] mb-4">
                  <Icon className="w-7 h-7 text-white " />
                </div>
                <h3 className="font-semibold text-sm md:text-base lg:text-xl text-[#1765F4] dark:text-white-100 mb-2">
                  {title}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
