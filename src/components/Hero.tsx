"use client";

import {
  MagnifyingGlassIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";

export default function Hero() {
  return (
    <div className="relative w-full h-125 rounded-2xl overflow-hidden">
      {/* Background Image */}
      <img
        src="/hero_image.png"
        alt="paradise"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">
        <h1 className="text-white text-6xl font-bold leading-tight">
          Escape to Your Perfect <br /> Paradise
        </h1>
        <p className="text-white/90 mt-6 max-w-2xl text-lg">
          Unlock exclusive prices on over 2 million properties and flights
          across the globe.
        </p>

        <div className="mt-10 w-full max-w-2xl mx-auto bg-white rounded-xl shadow-md p-2 flex items-center gap-2 border border-gray-300">
          <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Where to next?"
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 min-w-50">
            <CalendarDaysIcon className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Oct 12 - Oct 18"
              className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          <button className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-5 py-2 font-semibold rounded-lg transition">
            <MagnifyingGlassIcon className="w-5 h-5" />
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
