'use client';

import React from "react"
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
export default function FooterTopSection() {


  return (
     <div className="min-h-screen bg-gradient-to-br from-[#106A9A] via-[#106A9A] to-[#2CA9E1] flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-white bg-white/10 px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">Contact</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
            Visit Our Workshop
          </h1>
          <p className="text-white text-xl max-w-4xl mx-auto text-balance">
            We provide specialist engine services and vehicle recovery in all surrounding areas.
          </p>
        </div>

        {/* Main Content */}
        <div className="border-1 border-primary rounded-3xl">
          <div className="bg-white rounded-3xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Contact Information */}
              <div className="p-8 md:p-12">
                <div className="space-y-6">
                  {/* Section Header */}
                  <div className="border-t-4 border-solid w-1/3 border-primary pt-2" />
                  <div className="">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                      Contact Information
                    </h2>
                    <p className="text-gray-700 text-lg">
                      It is a long established fact that a reader be by the readable distracted layout.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                  {/* Address */}
                  <div className="">
                    <h3 className="text-xs font-bold text-primary tracking-widest mb-3 border-b-2 border-solid border-primary pb-2 w-fit">
                      ADDRESS
                    </h3>
                    <div className="space-y-1 text-gray-900">
                      <p className="font-semibold text-lg">Unit 1A Hedley Ave Grays RM20 4EL United Kingdom</p>
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="">
                    <h3 className="text-xs font-bold text-primary tracking-widest mb-3 border-b-2 border-solid border-primary pb-2 w-fit">
                      CONTACT
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-secondary tracking-widest mb-4">
                          PHONE:
                        </p>
                        <p className="text-gray-900 text-lg font-semibold">01375 517170</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-secondary tracking-widest mb-4">
                          EMAIL:
                        </p>
                        <p className="text-gray-900 text-lg font-semibold">info@selectprestige.co.uk</p>
                      </div>
                    </div>
                  </div>
                  </div>

                  {/* Opening Hours */}
                  <div>
                    <h3 className="text-xs font-bold text-primary tracking-widest mb-3 border-b-2 border-solid border-primary pb-2 w-fit">
                      OPENING HOURS
                    </h3>
                    <div className="space-y-2">
                      <p className="text-black text-lg font-bold">
                        <span className="text-gray-900">Monday - Friday:</span> 9:00 AM - 6:00 PM
                      </p>
                      <p className="text-black text-lg font-bold">
                        <span className="text-gray-900">Saturday:</span> 7:00 AM - 1:00 PM
                      </p>
                      <p className="text-gray-900 text-lg font-bold">
                        <span className="text-gray-900">Sunday:</span>{' '}
                        <span className="text-red-500 font-bold">Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="hidden lg:block relative h-full min-h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2489.9827269852657!2d0.3557!3d51.4569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a7a4f4f4f4f5%3A0x1234567890abcdef!2sUnit%201A%20Hedley%20Ave%2C%20Grays%20RM20%204EL!5e0!3m2!1sen!2suk!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-r-3xl"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
