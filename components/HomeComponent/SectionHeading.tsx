import React from 'react';

interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export default function SectionHeading({ children, className = '', ...props }: SectionHeadingProps) {
  return (
    <h2 
      className={`text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance ${className}`}
      {...props}
    >
      {children}
    </h2>
  );
}
