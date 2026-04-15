import React from 'react';

interface ReviewCardProps {
  name: string;
  timeAgo: string;
  review: string;
  rating: number;
}

export default function ReviewCard({
  name,
  timeAgo,
  review,
  rating,
}: ReviewCardProps) {
  return (
    <div className="bg-[#EAF7FC] rounded-xl p-6 flex flex-col gap-4">
      {/* Header with Name and Time */}
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-[1.5rem] text-black italic">{name}</h3>
        <p className="text-sm text-black/50">{timeAgo}</p>
      </div>

      {/* Review Text */}
      <p className="text-black text-xl leading-relaxed">"{review}"</p>

      {/* Star Rating */}
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-lg">
            ★
          </span>
        ))}
      </div>
    </div>
  );
}
