import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Residential',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      tempErrors.phone = 'Invalid phone number format';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    // Mock API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        type: 'Residential',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="consultation" className="py-24 bg-obsidian relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-secondary/5 rounded-full filter blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            Book Consultation
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-6 text-gradient">
            Design Your Future
          </h2>
          <p className="text-primary/65 font-light leading-relaxed text-sm md:text-base">
            Ready to convert your home or office layout? Fill out our form below to book a free custom design consultation with our lead stylists.
          </p>
        </div>

        {/* Form Container */}
        <div className="relative glass-panel p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl overflow-hidden min-h-[450px] flex flex-col justify-center">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/50 mb-2">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className={`px-4 py-3 bg-white/5 border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-secondary'} rounded-lg text-primary text-sm focus:outline-none focus:bg-white/10 transition-all`}
                    />
                    {errors.name && <span className="text-red-500 text-[10px] mt-1 font-medium">{errors.name}</span>}
                  </div>

                  {/* Type Selection */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/50 mb-2">Project Type</label>
                    <select 
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className="px-4 py-3 bg-white/5 border border-white/10 focus:border-secondary rounded-lg text-primary text-sm focus:outline-none focus:bg-white/10 transition-all appearance-none cursor-pointer"
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="Residential" className="bg-obsidian">Residential Design</option>
                      <option value="Corporate" className="bg-obsidian">Corporate Workspace</option>
                      <option value="Luxury Estate" className="bg-obsidian">Luxury Estates</option>
                      <option value="Consultation" className="bg-obsidian">Other Space</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Email field */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/50 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={`px-4 py-3 bg-white/5 border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-secondary'} rounded-lg text-primary text-sm focus:outline-none focus:bg-white/10 transition-all`}
                    />
                    {errors.email && <span className="text-red-500 text-[10px] mt-1 font-medium">{errors.email}</span>}
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/50 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className={`px-4 py-3 bg-white/5 border ${errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-secondary'} rounded-lg text-primary text-sm focus:outline-none focus:bg-white/10 transition-all`}
                    />
                    {errors.phone && <span className="text-red-500 text-[10px] mt-1 font-medium">{errors.phone}</span>}
                  </div>
                </div>

                {/* Message field */}
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary/50 mb-2">Project Brief</label>
                  <textarea 
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your space and aesthetic goals..."
                    className="px-4 py-3 bg-white/5 border border-white/10 focus:border-secondary rounded-lg text-primary text-sm focus:outline-none focus:bg-white/10 transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="text-center pt-2">
                  <motion.button 
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-secondary to-secondary-hover text-primary text-xs font-bold tracking-[0.25em] uppercase shadow-[0_4px_25px_rgba(255,42,133,0.3)] hover:shadow-[0_4px_35px_rgba(255,42,133,0.55)] transition-all cursor-pointer rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Sparkles size={14} className="animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Request consultation</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="text-center py-10 flex flex-col items-center space-y-6"
              >
                <div className="text-secondary animate-bounce">
                  <CheckCircle2 size={64} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif italic font-light text-3xl text-gradient">
                  Thank You
                </h3>
                <p className="text-primary/70 max-w-md font-light leading-relaxed">
                  Your inquiry has been successfully registered. One of our lead interior stylists will contact you within the next 24 hours.
                </p>
                <motion.button 
                  onClick={() => setIsSubmitted(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2.5 border border-white/20 text-primary text-[10px] font-bold tracking-widest uppercase hover:border-secondary hover:bg-secondary/10 transition-all rounded-full cursor-pointer"
                >
                  Submit Another Inquiry
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
