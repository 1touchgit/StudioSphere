import AboutSection from "components/molecules/AboutSection";
import CallToAction from "components/molecules/CallToAction";
import ChooseCategory from "components/molecules/ChooseCategory";
import ContactForm from "components/molecules/ContactForm";
import FeaturedProducts from "components/molecules/FeaturedProducts";
import Hero from "components/molecules/Hero";
import OurClients from "components/molecules/OurClients";
import OurServices from "components/molecules/OurServices";
import Statistics from "components/molecules/Statistics";

export default function Landing() {
  return (
    <div className="flex flex-col w-full h-full">
      <Hero />
      <AboutSection />
      <div className="pt-28 pb-10">
        <Statistics />
      </div>
      <FeaturedProducts />
      <ChooseCategory />
      <OurServices />
      <OurClients />
      <div className="pb-6">
        <ContactForm />
      </div>
      {/* <CallToAction /> */}
    </div>
  );
}
