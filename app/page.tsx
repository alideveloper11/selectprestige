import BmwHero from "@/components/HomeComponent/BmwHero"
import Review from "@/components/HomeComponent/Review"
import BmwServiceSection from "@/components/HomeComponent/BmwServiceSection"
import ServicesSection from "@/components/HomeComponent/ServicesSection"
import FindEngineSection from "@/components/HomeComponent/FindEngineSection"
import RepairServiceSection from "@/components/HomeComponent/RepairServiceSection"
import TextSliderSection from "@/components/HomeComponent/TextSliderSection"
import ConsultationSection from "@/components/HomeComponent/ConsultationSection"
import FAQ from "@/components/FaqDesign/FAQ"
import TextSliderOneRowSection from "@/components/HomeComponent/TextSliderOneRowSection"
import AreasSection from "@/components/HomeComponent/AreasSection"

export default function Home() {
  return (
    <>
      <BmwHero />
      <Review />
      <BmwServiceSection />
      <ServicesSection />
      <FindEngineSection />
      <RepairServiceSection />
      <TextSliderSection />
      <RepairServiceSection />
      <ConsultationSection />
      <FAQ />
      <TextSliderOneRowSection />
      <AreasSection />
    </>
  )
}
