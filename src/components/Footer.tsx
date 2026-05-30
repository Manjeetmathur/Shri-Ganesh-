import CallButton from './CallButton';
import { Feather } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone border-t border-primary/10 text-primary pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4 lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center text-secondary rotate-45">
                <Feather size={32} strokeWidth={1} />
              </div>
              <div className="flex flex-col">
                <span className="font-cursive text-3xl font-bold tracking-wider text-secondary drop-shadow-[0_0_10px_rgba(255,42,133,0.5)] leading-none mb-1">Sri Ganesh</span>
                <span className="font-sans text-[8px] font-bold tracking-[0.3em] uppercase text-primary/80 leading-none">Interior Décore</span>
              </div>
            </div>
            <p className="text-primary/50 font-light leading-relaxed max-w-sm">
              Crafting extraordinary interior spaces that elevate everyday living and inspire profound commercial success.
            </p>
          </div>
          
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="font-serif text-lg text-primary mb-6">Contact</h4>
            <ul className="space-y-4 text-sm font-light text-primary/60">
              <li>contact@sriganesh.com</li>
              <li><CallButton variant="outline" text="+1 (555) 123-4567" className="w-full !justify-start px-4 py-2" /></li>
              <li>100 Design Avenue, Suite 400<br/>New York, NY 10001</li>
            </ul>
          </div>
          
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-serif text-lg text-primary mb-6">Socials</h4>
            <ul className="space-y-4 text-sm font-light text-primary/60">
              <li><a href="#" className="hover:text-secondary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">LinkedIn</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="font-serif text-lg text-primary mb-6">Location</h4>
            <div className="w-full h-40 bg-primary/5 border border-primary/10 overflow-hidden relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.1583091352!2d-74.11976373946229!3d40.69766374859258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1714413348637!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500" 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-primary/40">
          <p>&copy; {new Date().getFullYear()} Sri Ganesh Interior Décore. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
