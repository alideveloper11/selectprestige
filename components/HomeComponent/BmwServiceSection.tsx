import React from "react";

export default function BmwServiceSection() {
  return (
    <section className="bg-[#F8F8F8] py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Image */}
        <div className="w-full h-[300px] md:h-[500px] bg-gray-300 rounded-xl shadow-md flex items-center justify-center">
          {/* Replace with actual image */}
          <span className="text-gray-500">Image Here</span>
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-4xl md:text-4xl !font-semibold text-black leading-snug">
            Top-Quality BMW Engine <br />
            <span className="text-primary">Repair Specialist</span>
          </h2>

          <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
        
            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>

          <p className="text-gray-600 mt-4 text-sm leading-relaxed">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It
            has roots in a piece of classical Latin literature from 45 BC, making
            it over 2000 years old.
          </p>

          {/* Bullet Points */}
          <ul className="mt-5 space-y-2 text-gray-700 text-sm">
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Cras volutpat nibh pulvinar posuere auctor.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>Nullam lobortis risus pharetra lobortis blandit.</span>
            </li>
            <li className="flex items-start gap-2">
              <span>•</span>
              <span>In ac ante dictum sapien feugiat laoreet eget non nibh.</span>
            </li>
          </ul>

          {/* Button */}
          <button className="mt-6 px-12 py-2 border-2 border-gray-700 rounded-lg text-gray-800 hover:bg-gray-800 hover:text-white transition duration-300">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}
