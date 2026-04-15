'use client';

import React from "react";


interface TestimonialSliderCardProps {
  title: string;
  description: string;
  totalSlides: number;
  currentSlide: number;
  onDotClick: (index: number) => void;
}

export default function TextSliderCard({
  title,
  description,
  totalSlides,
  currentSlide,
  onDotClick,
}: TestimonialSliderCardProps) {
  return (
    <div className="flex flex-col justify-between h-full bg-[linear-gradient(120deg,#106A9A_0%,#2CA9E1_100%)] px-16 py-8 text-white">
        <div className="w-full md:w-[70%]">
      <div className="min-h-64">
        <h3 className="text-4xl font-bold mb-6 leading-tight w-full md:w-64">{title}</h3>
        <p className="text-base leading-relaxed text-blue-50">{description}</p>
      </div>

      <div className="flex gap-2 mt-8">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => onDotClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer hover:bg-white ${
              index === currentSlide ? 'bg-[#113559]' : 'bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
