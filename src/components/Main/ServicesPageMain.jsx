import Navbar from "./Navbar";
import ServiceHero from "./ServiceHero";
import ServiceHero2 from "./ServiceHero2";
import ServiceHero3 from "./ServiceHero3";
import Services from "./Services";
import Testimonial from "./Testimonial";
import OurClients from "./OurClients";
import Faq from "./Faq";
import ServiceFooter from "./ServiceFooter";
function ServicesPageMain() {


  return (
    <>
      {/* <Navbar /> */}
      <ServiceHero />
      <ServiceHero2/>
      <ServiceHero3/>
      <Services/>
       <Testimonial/>
       <OurClients/>
       <Faq/>
      <ServiceFooter />
    </>
  );
}

export default ServicesPageMain;