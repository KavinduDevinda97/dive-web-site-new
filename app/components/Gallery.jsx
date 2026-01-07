"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/assets/assets";
import Image from "next/image";

const Gallery = () => {
  const [index, setIndex] = useState(0);
  const visible = 3;

  // Auto slide
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [index]);

  const next = () => {
    setIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prev = () => {
    setIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const imagesToShow = [];
  for (let i = 0; i < visible; i++) {
    imagesToShow.push(galleryImages[(index + i) % galleryImages.length]);
  }

  return (
    <div id="gallery" className="max-w-6xl mx-auto px-4 py-10">
      <h4 className="text-lg font-ovo font-bold mb-2 text-center">
        {" "}
        📸 Experience Gallery
      </h4>
      <h2 className="text-4xl md:text-5xl font-ovo text-[#1765F4] font-bold text-center mb-8">
        Dive Into Our World Beneath the Waves
      </h2>

      {/* Arrows + Images in flex */}
      <div className="flex items-center gap-4">
        {/* Left Arrow */}
        <button
          onClick={prev}
          className="p-3 rounded-full shadow bg-white hover:bg-gray-100"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Gallery Images */}
        <div className="flex-1">
          {/* Mobile: horizontal scroll */}
          <div className="flex lg:hidden overflow-x-auto gap-6 snap-x snap-mandatory">
            {imagesToShow.map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-full sm:w-1/2 h-72 relative snap-center rounded-2xl shadow-lg"
              >
                <Image
                  src={img}
                  alt={`Dive Gallery ${i + 1}`}
                  fill
                  className="object-cover rounded-2xl"
                  sizes="100vw"
                />
              </div>
            ))}
          </div>

          {/* Tablet/Desktop: Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {imagesToShow.map((img, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl shadow-lg relative w-full h-72"
              >
                <Image
                  src={img}
                  alt={`Dive Gallery ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110 rounded-2xl"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={next}
          className="p-3 rounded-full shadow bg-white hover:bg-gray-100"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default Gallery;
