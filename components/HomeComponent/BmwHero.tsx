import React from "react";
import heroImg from "@/public/images/hero-section-img.jpg";

export default function BmwHero() {
  return (
    <section 
      style={{ backgroundImage: `url(${heroImg.src})` }}
      className="relative w-full min-h-screen flex items-center justify-center bg-cover bg-center overflow-hidden"
    >
      
      {/* Background Blur Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      <div className="relative z-10 text-center px-4 w-full max-w-4xl">
        
        {/* Top Badge */}
        <p className="inline-block text-sm text-white px-6 py-2 rounded-full mb-6 bg-[linear-gradient(90deg,rgba(17,53,89,0.4),rgba(44,169,225,0.4))]">
          UK's Trusted Engine Specialists
        </p>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight pt-2">
          BMW ENGINE <br /> SPECIALIST
        </h1>

        {/* Subtext */}
        <p className="text-white/80 mt-4 text-sm md:text-base tracking-wide pt-2">
          ENGINE REBUILD • REPLACEMENT • DIAGNOSTICS – UK WIDE
        </p>

        {/* Search Box */}
        <div className="mt-4 w-full md:w-[70%] mx-auto bg-black/40 backdrop-blur-md rounded-2xl p-4 md:p-4 shadow-lg">
          
          <p className="text-white text-sm mb-4 font-semibold">
            ENTER YOUR REGISTRATION FOR AN INSTANT QUOTE
          </p>

          <div className="flex flex-col md:flex-row gap-3">
            
            {/* Input */}
            <div className="flex items-center bg-yellow-400 border border-primary rounded-lg overflow-hidden flex-1">
              <div className="bg-blue-900 text-white px-3 py-2 text-sm font-bold">
                🇬🇧 UK
              </div>
              <input
                type="text"
                placeholder="ENTER REGISTRATION"
                className="w-full px-4 py-3 text-black bg-yellow-400 font-semibold outline-none placeholder:text-[rgba(30,30,30,0.6)]"
              />
            </div>

            {/* Button */}
            <button className="flex items-center justify-center gap-2 bg-white hover:bg-gray-300 text-primary font-semibold text-xl px-6 py-3 rounded-lg border border-primary transition">
          <svg className="mr-2" width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.0945 20.0824L29.5 29.5M23.2778 12.3889C23.2778 18.4027 18.4027 23.2778 12.3889 23.2778C6.37513 23.2778 1.5 18.4027 1.5 12.3889C1.5 6.37513 6.37513 1.5 12.3889 1.5C18.4027 1.5 23.2778 6.37513 23.2778 12.3889Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
             FIND ENGINE
            </button>
          </div>

          {/* Bottom Link */}
          <p className="text-xs text-white/70 mt-3">
            DON’T HAVE THE REG?{" "}
            <span className="underline text-white cursor-pointer">
              FIND VEHICLE MANUALLY
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}