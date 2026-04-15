'use client';

import { useState } from 'react';
import FindEngineCard from '../AllCard/FindEngineCard';
import SectionBadge from './SectionBadge';
import SectionHeading from './SectionHeading';

const bmwSeries = [
  {
    id: 1,
    series: 'BMW 1 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 2,
    series: 'BMW 2 Series',
    imageUrl: '/images/2series-1.svg',
  },
  {
    id: 3,
    series: 'BMW 3 Series',
    imageUrl: '/images/3series-1.svg',
  },
  {
    id: 4,
    series: 'BMW 4 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 5,
    series: 'BMW 5 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 6,
    series: 'BMW 6 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 7,
    series: 'BMW 1 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 8,
    series: 'BMW 2 Series',
    imageUrl: '/images/2series-1.svg',
  },
  {
    id: 9,
    series: 'BMW 3 Series',
    imageUrl: '/images/3series-1.svg',
  },
  {
    id: 10,
    series: 'BMW 4 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 11,
    series: 'BMW 5 Series',
    imageUrl: '/images/1series-1.svg',
  },
  {
    id: 12,
    series: 'BMW 6 Series',
    imageUrl: '/images/1series-1.svg',
  },
];

export default function FindEngineSection() {
  const [showAll, setShowAll] = useState(false);

  const displayedSeries = showAll ? bmwSeries : bmwSeries.slice(0, 12);

  const handleBookService = (series: string) => {
    console.log(`Booking service for ${series}`);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8F8F8]">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <SectionBadge>
            Find Engine
          </SectionBadge>
          <SectionHeading>
            Find Your BMW
          </SectionHeading>
        </div>

        {/* Grid of Cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedSeries.map((bmw) => (
            <FindEngineCard
              key={bmw.id}
              series={bmw.series}
              imageUrl={bmw.imageUrl}
              onBookService={() => handleBookService(bmw.series)}
            />
          ))}
        </div>

        {/* View All / Show Less Button */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div />
          <button
            className="w-full rounded-lg bg-blue-900 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-800 w-full sm:w-auto"
          >
            View All Engines
          </button>
        <div />
        </div>
      </div>
    </section>
  );
}
