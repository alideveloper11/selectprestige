import { Phone } from "lucide-react";

export default function InfoLeftContent() {
  return (
    <div className="text-white">
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        Are You Looking For A Consultation?
      </h2>

      <p className="text-white text-lg mb-8 max-w-full md:max-w-2xl">
        You can book an appointment by calling us. Our friendly & professional
        staff is always willing to help!
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        {/* Call Button */}
        <button className="flex items-center justify-center gap-2 bg-[#2CA9E1] hover:bg-[#2f8fb0] transition px-6 py-4 rounded-xl font-semibold text-lg">  
<svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M7.547 1.72748L8.35825 3.25383C9.09037 4.63127 8.7965 6.43825 7.64337 7.64901C7.64337 7.64901 6.24485 9.1177 8.78062 11.7804C11.3156 14.4421 12.7152 12.9745 12.7152 12.9745C13.8684 11.7637 15.5892 11.4551 16.9011 12.2239L18.3547 13.0757C20.3357 14.2365 20.5696 17.1534 18.8285 18.9817C17.7822 20.0802 16.5005 20.9351 15.0836 20.9914C12.6985 21.0864 8.64787 20.4526 4.58462 16.1862C0.521415 11.9198 -0.0822349 7.66662 0.00819009 5.16219C0.0619026 3.67448 0.876002 2.32868 1.92226 1.23012C3.66345 -0.598134 6.44146 -0.352485 7.547 1.72748Z" fill="currentColor"/>
</svg>
          01375 517170
        </button>

        {/* Quote Button */}
        <button className="border border-white/70 hover:bg-white hover:text-black transition px-6 py-4 rounded-xl font-semibold text-lg">
          Request A Quote
        </button>
      </div>
    </div>
  );
}