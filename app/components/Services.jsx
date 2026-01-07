import { ourServiceData } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Services = () => {
  return (
    <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-lg font-ovo font-bold mb-2 text-center">
        {" "}
        🛠️ Our Services
      </h4>
      <h2 className="text-4xl md:text-5xl font-ovo text-[#1765F4] font-bold text-center mb-8">
        Dive Into Unforgettable Adventure
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-10">
        {ourServiceData.map(({ icon, title, description, link }, index) => (
          <div
            key={index}
            className="border border-[#1765F4] rounded-xl  px-4 py-4 shadow-lg
                       hover:bg-lightHover cursor-pointer 
                       hover:-translate-y-1 duration-300
                       flex flex-col"
          >
            {/* IMAGE CONTAINER */}
            <div className="relative w-full h-28 mb-6 flex items-center justify-center">
              <Image
                src={icon}
                alt={title}
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {title}
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed flex-grow">
              {description}
            </p>

            <a
              href={link}
              className="flex items-center gap-2 text-sm  mt-5 text-[#1765F4] font-bold"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
