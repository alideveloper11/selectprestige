'use client';

import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export default function ServiceCard({
  title,
  description,
  icon,
  onClick,
}: ServiceCardProps) {
  return (
    <div className="flex flex-col bg-[#EAF7FC] rounded-2xl p-8 h-full hover:shadow-lg transition-shadow duration-300">
      {/* Icon Container */}
      {icon ? (
        <div className="mb-6">{icon}</div>
      ) : (
        <div className="w-14 h-14 bg-[#113559] rounded-xl mb-6" />
      )}

      {/* Content */}
      <div className="flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-black mb-3">{title}</h3>
        <p className="text-black text-base leading-relaxed mb-8 flex-grow">
          {description}
        </p>
      </div>

      {/* Explore Details Link */}
      <button
        onClick={onClick}
        className="flex items-center gap-2 text-secondary font-semibold text-sm uppercase tracking-wide hover:gap-3 transition-all duration-200 group"
      >
        <span className='italic'>Explore Details</span>
        <svg width="28" height="11" viewBox="0 0 28 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.6346 5.61712C27.9064 5.34533 27.9064 4.90467 27.6346 4.63288L23.2055 0.203815C22.9337 -0.067975 22.4931 -0.067975 22.2213 0.203815C21.9495 0.475604 21.9495 0.916262 22.2213 1.18805L26.1582 5.125L22.2213 9.06195C21.9495 9.33374 21.9495 9.7744 22.2213 10.0462C22.4931 10.318 22.9337 10.318 23.2055 10.0462L27.6346 5.61712ZM0 5.125V5.82096H27.1425V5.125V4.42904H0V5.125Z" fill="currentColor"/>
        </svg>
      </button>
    </div>
  );
}
