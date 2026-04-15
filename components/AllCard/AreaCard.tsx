import React from "react";


type AreaCardProps = {
  name: string;
};

export default function AreaCard({ name }: AreaCardProps) {
  return (
    <div className="flex items-center gap-3 px-6 py-4 rounded-xl border border-[#A6E6FF] bg-[#EAF7FC] shadow-sm hover:shadow-md transition cursor-pointer">
      <span className="w-2 h-2 bg-primary rounded-full"></span>
      <p className="font-semibold text-sm text-black tracking-wide">
        {name}
      </p>
    </div>
  );
}