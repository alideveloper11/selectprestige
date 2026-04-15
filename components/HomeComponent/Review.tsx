'use client';

import React, { useState } from 'react';
import ReviewCard from '../AllCard/ReviewCard';
import SectionBadge from './SectionBadge';
import SectionHeading from './SectionHeading';


interface ReviewData {
  id: number;
  name: string;
  timeAgo: string;
  review: string;
  rating: number;
}

export default function Review() {
  const [showAll, setShowAll] = useState(false);

  const reviewsData: ReviewData[] = [
    {
      id: 1,
      name: 'James Wilson',
      timeAgo: '2 weeks ago',
      review:
        'Fast and professional. I was worried about my engine failure, but they handled it with ease. The pricing was transparent and much better than the dealer.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sarah Thompson',
      timeAgo: '1 month ago',
      review:
        'Fast and professional. I was worried about my engine failure, but they handled it with ease. The pricing was transparent and much better than the dealer.',
      rating: 5,
    },
    {
      id: 3,
      name: 'David Miller',
      timeAgo: '3 weeks ago',
      review:
        'Fast and professional. I was worried about my engine failure, but they handled it with ease. The pricing was transparent and much better than the dealer.',
      rating: 5,
    },
    {
      id: 4,
      name: 'Emily Brown',
      timeAgo: '2 days ago',
      review:
        'Excellent service! They went above and beyond to make sure everything was fixed properly. Highly recommend to anyone in need of auto repairs.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Michael Johnson',
      timeAgo: '1 week ago',
      review:
        'Great experience from start to finish. The team was knowledgeable and friendly. Will definitely come back for future repairs.',
      rating: 5,
    },
  ];

  // Show only 3 reviews by default, all when "View More" is clicked
  const displayedReviews = showAll ? reviewsData : reviewsData.slice(0, 3);

  return (
    <div className="bg-white py-16 px-4">
      {/* Header Section */}
      <div className="text-center mb-12">
        <SectionBadge>
          Our Review&apos;s
        </SectionBadge>
        <SectionHeading>Reviews</SectionHeading>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedReviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              timeAgo={review.timeAgo}
              review={review.review}
              rating={review.rating}
            />
          ))}
        </div>
      </div>

      {/* View More Button */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="border-2 border-gray-900 text-gray-900 font-semibold px-12 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition-colors duration-200 min-w-64"
        >
          {showAll ? 'Show Less' : 'View More'}
        </button>
      </div>
    </div>
  );
}
