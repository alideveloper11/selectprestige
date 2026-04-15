import React from 'react';

interface SectionBadgeProps {
  children: React.ReactNode;
}

export default function SectionBadge({ children }: SectionBadgeProps) {
  return (
    <div className="inline-block bg-[rgba(45,168,225,0.1)] px-4 py-2 rounded-full text-sm font-semibold text-black mb-4">
      {children}
    </div>
  );
}
