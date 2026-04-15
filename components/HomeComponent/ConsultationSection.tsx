import InfoLeftContent from "./InfoLeftContent";
import InfoRightSocial from "./InfoRightSocial";

export default function ConsultationSection() {
  return (
    <section className="w-full bg-[linear-gradient(120deg,#106A9A_0%,#2CA9E1_100%)] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-6">
        
        {/* Left */}
        <div className="w-full lg:w-[65%]">
          <InfoLeftContent />
        </div>

        {/* Right */}
        <div className="w-full lg:w-[35%]">
          <InfoRightSocial />
        </div>

      </div>
    </section>
  );
}