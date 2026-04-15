import AreaCard from "../AllCard/AreaCard";
import SectionBadge from "./SectionBadge";
import SectionHeading from "./SectionHeading";

const areas = [
  "GRAYS",
  "DARTFORD",
  "BROMLEY",
  "MAIDSTONE",
  "SOUTHEND-ON-SEA",
  "CHELMSFORD",
  "COLCHESTER",
  "IPSWICH",
  "NORWICH",
  "KINGS LYNN",
];

export default function AreasSection() {
  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Badge */}

            <SectionBadge>
                Areas
            </SectionBadge>


        {/* Heading */}
        <SectionHeading>
          Areas We Cover
        </SectionHeading>

        {/* Description */}
        <p className="text-gray-500 max-w-xl mx-auto mb-12">
          We provide specialist engine services and vehicle recovery in all surrounding areas.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mb-12">
          {areas.map((area, index) => (
            <AreaCard key={index} name={area} />
          ))}
        </div>

        {/* Button */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div />
        <button className="bg-[#1D3B5C] w-full text-white px-10 py-4 rounded-xl font-semibold hover:bg-[#16324E] transition">
          View All Areas
        </button>
         <div />
        </div>
      </div>
    </section>
  );
}