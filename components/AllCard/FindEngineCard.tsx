'use client';

import Image from 'next/image';
import React from 'react';

interface FindEngineCardProps {
  series: string;
  imageUrl: string;
  onBookService: () => void;
}

export default function FindEngineCard({
  series,
  imageUrl,
  onBookService,
}: FindEngineCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-primary bg-white px-8 py-10 w-full md:w-[90%] mx-auto transition-all duration-300 hover:border-[5px]">
      {/* Car Image */}
      <div className="relative mb-6 h-48 w-full">
        <Image
          src={imageUrl}
          alt={series}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Series Title */}
      <h3 className="mb-6 text-xl font-bold text-black">{series}</h3>

      {/* Book Service Button */}
      <button
        onClick={onBookService}
        className="w-full rounded-lg border-2 border-primary py-3 px-4 text-center font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white"
      >
        Book Your Service
      </button>
    </div>
  );
}
