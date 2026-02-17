import Hero from "@/components/Hero";
import Alumni from "@/components/Alumni";
import ChoosePath from "@/components/ChoosePath";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import Curriculum from "@/components/Curriculum";
import Testimonials from "@/components/Testimonials";
import Instructors from "@/components/Instructors";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <Alumni />
      <ChoosePath />
      <WhyChooseUs />
      <HowItWorks />
      <Curriculum />
      <Testimonials />
      <Instructors />
      <FAQ />
      <CTA />
    </main>
  );
}
