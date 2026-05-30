import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import CallButton from '../components/CallButton';
export default function Home() {
  return (
    <>
      <Hero />
      <Portfolio />
      <Services />
      <div className='py-12  flex flex-col justify-center align-center'>
        <p className="text-primary/70 text-lg max-w-md font-light leading-relaxed mb-10 mx-auto lg:mx-0">
              Contact us now for a beautiful future
            </p>
            
          <div className="w-fit">
             <CallButton variant="primary" text="Call Now" />
          </div>
      </div>
    </>
  );
}
