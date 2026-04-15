'use client';

import React from "react";


interface FAQItemProps {
  id: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: FAQItemProps) {
  return (
    <div
      className={`border border-gray-300/40 rounded-3xl px-6 py-10 transition-all duration-300 ${
        isOpen ? 'bg-[#EAF7FC]' : 'bg-white'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4 flex-1 text-left">
          <span className="text-black font-semibold text-lg w-8 flex-shrink-0">
            {String(id).padStart(2, '0')}
          </span>
          <h3 className="text-lg font-bold text-black">{question}</h3>
        </div>
        <div className="flex-shrink-0 text-sm font-bold text-black">
          {isOpen ? '✕' : '+'}
        </div>
      </button>

      {isOpen && (
        <div className="mt-6 ml-12">
          <p className="text-gray-700 leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
