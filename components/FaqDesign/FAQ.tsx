'use client';

import { useState } from 'react';
import FAQItem from './FAQItem';
import SectionBadge from '../HomeComponent/SectionBadge';
import SectionHeading from '../HomeComponent/SectionHeading';

interface FAQData {
  id: number;
  question: string;
  answer: string;
}

const faqData: FAQData[] = [
  {
    id: 1,
    question: 'What engine models do you specialize in?',
    answer:
      'We specialize in a wide range of BMW engine models including the M40i, M54, M56, S54, S65, and more. Our technicians have extensive experience with both older classic engines and the latest modern powertrains across all BMW vehicle lines.',
  },
  {
    id: 2,
    question: 'How long does a typical engine reconditioning take?',
    answer:
      'Most engine reconditioning and fitting projects take between 7 to 14 working days. This timeline allows for a thorough teardown, precision machining, high-quality part replacement, and rigorous testing. The exact duration depends on the specific engine condition and any additional work required.',
  },
  {
    id: 3,
    question: 'What warranty do you offer on rebuilt engines?',
    answer:
      'We provide a comprehensive 12-month warranty on all rebuilt engines, covering defects in workmanship and materials. This warranty includes full parts and labor coverage when the engine is installed and maintained according to our specifications.',
  },
  {
    id: 4,
    question: 'Do you offer mobile engine services?',
    answer:
      'Yes, we offer mobile diagnostic services within a 25-mile radius of our facility. Our mobile technicians can perform initial inspections, diagnostics, and minor repairs at your location. Major engine work is performed at our fully equipped workshop.',
  },
  {
    id: 5,
    question: 'What is your turnaround time for emergency repairs?',
    answer:
      'We understand the urgency of engine failures. Our express service can often diagnose and repair common issues within 24-48 hours. For more complex problems, we provide daily updates and work flexibly to minimize downtime.',
  },
  {
    id: 6,
    question: 'Can you upgrade my engine for better performance?',
    answer:
      'Absolutely! We offer performance upgrade packages including turbo upgrades, internal modifications, and tuning services. Our technicians can customize upgrades to your specifications while maintaining engine reliability and durability.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number>(2);

  const handleToggle = (id: number) => {
    setOpenId(openId === id ? 0 : id);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
       
            <SectionBadge>FAQ</SectionBadge>

          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find expert answers to common questions about our engine reconditioning and
            fitting services.
          </p>
        </div>

        <div className="max-w-xl mx-auto">
        <div className='space-y-4 border border-black rounded-2xl p-2'>
          {faqData.map((faq) => (
            <FAQItem
              key={faq.id}
              id={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
