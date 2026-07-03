import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How does the free design consultation work?',
    answer: 'Our lead interior stylist will contact you to discuss your style goals, take details about your room sizes, and outline key design directions. This helps establish initial scope and feasibility.',
  },
  {
    question: 'What is the benefit of your 3D Render blueprint phase?',
    answer: 'The photo-realistic 3D rendering allows you to review textures, lighting, custom furniture, and overall space layouts in high fidelity. You can request changes to materials or details BEFORE construction, avoiding costly mistakes.',
  },
  {
    question: 'How long does a typical home or office project take?',
    answer: 'A standard single-room redesign takes 3-4 weeks from planning to render approval. Full residential or corporate office transformations typically require 8-12 weeks for materials sourcing and supervised implementation.',
  },
  {
    question: 'Do you supervise the actual layout construction?',
    answer: 'Yes! We offer fully supervised turnkey delivery. We coordinate closely with trusted builders, verify styling aesthetics, and inspect final handovers to ensure everything matches your render blueprint.',
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-obsidian relative overflow-hidden border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            FAQ
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-6 text-gradient">
            Questions Answered
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="glass-panel rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none select-none"
                >
                  <span className="font-serif text-lg md:text-xl text-white font-light group-hover:text-secondary transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm md:text-base font-light text-primary/60 leading-relaxed border-t border-white/5 bg-white/2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
