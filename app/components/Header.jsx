import { assets } from "@/assets/assets";
import Image from "next/image";

export default function Header() {
  return (
    <header className="relative h-screen w-full overflow-hidden pt-20">
      {/* Background Image */}
      <Image
        src={assets.header_background}
        alt="Underwater Diving"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center px-6 md:px-20">
        <div className="max-w-2xl text-white">
          <p className="mb-6 text-sm md:text-2xl leading-relaxed">
            Experience the magic beneath the waves — where silence meets beauty,
            and every dive tells a new story.
          </p>

          <h1 className="mb-8 text-4xl md:text-6xl font-extrabold leading-tight">
            Discover the <span className="text-yellow-400">Underwater</span>
            <br />
            World
          </h1>

          <div className="flex flex-col gap-4 sm:flex-row ">
            <button className="rounded-md bg-[#FFD701] hover:scale-105 px-6 py-3 font-semibold text-black  transition">
              Book Your Dive
            </button>

            <button className="rounded-md border-2 border-[#FFD701] px-6 py-3 font-semibold text-white hover:scale-105 transition">
              Explore More
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
