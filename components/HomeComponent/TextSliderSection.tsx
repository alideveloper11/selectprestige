'use client';

import { useState, useEffect } from 'react';
import TextSliderCard from '../AllCard/TextSliderCard';

const slides = [
  {
    title: 'Lorem Ipsum Has Been In',
    description:
      `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard`,
  },
  {
    title: 'Innovation',
    description:
      'We are committed to bringing cutting-edge solutions to every project. Our team focuses on creating innovative approaches that solve real-world problems and drive measurable results for our clients.',
  },
  {
    title: 'Excellence',
    description:
      'Excellence is at the core of everything we do. We maintain the highest standards of quality and professionalism in every aspect of our work, ensuring satisfaction and success for our clients.',
  },
  {
    title: 'Reliability',
    description:
      'You can count on us to deliver consistent results every time. Our track record speaks for itself with numerous successful projects and satisfied clients who trust us completely.',
  },
  {
    title: 'Growth',
    description:
      'We believe in continuous growth and improvement. By staying ahead of industry trends and investing in our team, we ensure we provide the best solutions for your evolving needs.',
  },
  {
    title: 'Partnership',
    description:
      'We treat every client as a true partner. Our collaborative approach ensures your vision is understood and implemented with precision and care.',
  },
];

export default function TextSliderSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);

  useEffect(() => {
    if (!autoSlide) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoSlide]);

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
    setAutoSlide(false);
    // Resume auto-slide after 8 seconds of manual interaction
    const resumeTimer = setTimeout(() => {
      setAutoSlide(true);
    }, 8000);
    return () => clearTimeout(resumeTimer);
  };

  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left side - Image placeholder */}
        <div className="bg-gray-300 min-h-96 lg:min-h-96 flex items-center justify-center">
          <span className="text-gray-500 text-lg font-semibold">Image Placeholder</span>
        </div>

        {/* Right side - Text content slider */}
        <TextSliderCard
          title={slides[currentSlide].title}
          description={slides[currentSlide].description}
          totalSlides={slides.length}
          currentSlide={currentSlide}
          onDotClick={handleDotClick}
        />
      </div>

      {/* Bottom row - alternating layout */}
     <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
  
  {/* Text */}
  <div className="order-2 lg:order-1">
    <TextSliderCard
      title={slides[currentSlide].title}
      description={slides[currentSlide].description}
      totalSlides={slides.length}
      currentSlide={currentSlide}
      onDotClick={handleDotClick}
    />
  </div>

  {/* Image */}
  <div className="order-1 lg:order-2 bg-gray-300 min-h-96 lg:min-h-112 flex items-center justify-center">
    <span className="text-gray-500 text-lg font-semibold">
      Image Placeholder
    </span>
  </div>

</div>
    </section>
  );
}
