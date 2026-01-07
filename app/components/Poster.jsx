import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Poster = () => {
  return (
    <div className="w-full px-[12%] py-14">
      <div className="relative bg-[#062E45] rounded-3xl px-6 sm:px-10 py-10 ">
        {/* CONTENT WRAPPER */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* TEXT */}
          <div className="flex-1 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight max-w-md">
              Join Us to <span className="text-yellow-400">Dive</span>,
              Discover, and Enjoy!
            </h2>

            <p className="text-gray-300 mt-4 max-w-md">
              Explore the ocean’s beauty, meet amazing marine life, and make
              every dive an adventure to remember — all while having fun with
              us!
            </p>

            <button
              className="mt-6 bg-[#FFD701] text-black font-ovo font-bold
                               px-10 py-2.5 rounded-full hover:scale-105
                               transition"
            >
              BOOK NOW
            </button>
          </div>

          {/* IMAGE - Mobile & Tablet */}
          <div className="relative lg:hidden flex flex-col md:flex-row justify-center">
            <Image
              src={assets.poster_image}
              alt="Diver"
              className="w-52 h-auto"
              priority
            />
          </div>
        </div>

        {/* IMAGE - Desktop (overlap) */}
        <div className="hidden lg:block absolute right-[-65px] top-1/2 -translate-y-1/2">
          <Image
            src={assets.poster_image}
            alt="Diver"
            className="w-[420px] h-auto"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default Poster;
