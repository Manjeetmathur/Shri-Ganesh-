import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import Testimonials from '../components/Testimonials';
import FaqSection from '../components/FaqSection';
import ConsultationForm from '../components/ConsultationForm';
import Certificates from '../components/Certificates';

export default function Home() {
  return (
    <>
      <Hero />
      <BeforeAfterSlider />
      <Services />
      <Portfolio />
      <Testimonials />
      <FaqSection />
      <Certificates />
    </>
  );
}
