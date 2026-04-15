'use client';

import { useState } from 'react';
import ServiceCard from '../AllCard/ServiceCard';
import SectionBadge from './SectionBadge';
import SectionHeading from './SectionHeading';


interface Service {
  id: string;
  title: string;
  description: string;
}

const SERVICES_DATA: Service[] = [
  {
    id: '1',
    title: 'Head Gasket Replacement',
    description:
      'Expert repair of engine head gaskets to prevent overheating and power loss. Professional installation ensuring optimal engine performance.',
  },
  {
    id: '2',
    title: 'Engine Rebuild',
    description:
      'Complete engine rebuild services with premium quality parts. Restore your vehicle to factory specifications with our experienced technicians.',
  },
  {
    id: '3',
    title: 'Diagnostic Services',
    description:
      'Advanced diagnostic equipment to identify engine issues quickly. Accurate assessments for cost-effective repairs and maintenance planning.',
  },
  {
    id: '4',
    title: 'Timing Chain Replacement',
    description:
      'Professional timing chain service to maintain precise engine valve operation. Prevent costly engine damage with timely replacement.',
  },
  {
    id: '5',
    title: 'Oil & Filter Service',
    description:
      'Regular maintenance service to keep your engine running smoothly. Using premium oils and filters for extended engine life.',
  },
];

export default function ServicesSection() {
  const [showAll, setShowAll] = useState(false);
  const displayedServices = showAll ? SERVICES_DATA : SERVICES_DATA.slice(0, 3);

  const handleServiceClick = (serviceId: string) => {
    console.log(`[v0] Service clicked: ${serviceId}`);
  };

  return (
    <section className="w-full py-16 px-4 md:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <SectionBadge>
            Our Services
          </SectionBadge>
          <SectionHeading>
            Our Specialist Services
          </SectionHeading>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-balance">
            From diagnostics to complete engine rebuilds, we provide comprehensive
            BMW engine services across the UK.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedServices.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              onClick={() => handleServiceClick(service.id)}
            />
          ))}
        </div>

        {/* View All Services Button */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div />
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full px-12 py-4 bg-[#113559] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors duration-200"
          >
            {showAll ? 'Show Less' : 'View All Services'}
          </button>
          <div />
        </div>
      </div>
    </section>
  );
}
