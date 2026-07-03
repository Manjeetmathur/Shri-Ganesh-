import { motion } from 'motion/react';

const certificates = [
  {
    title: 'Certificate of Completion',
    image: "/interior-certificate-1.png",
  },
  {
    title: 'CERTIFIED INTERIOR DESIGNER',
    image: "/interior-certificate-2.png",
  },
  {
    title: 'Certificate of Achivement',
    image: "/interior-certificate-3.png",
  }
];

export default function Certificates() {
  return (
    <section className="py-20 bg-obsidian relative overflow-hidden border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-secondary/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-secondary mb-3 block">
            Accreditations
          </span>
          <h2 className="font-serif italic font-light text-4xl md:text-5xl text-primary mb-4 text-gradient">
            Certifications & Standards
          </h2>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-panel glass-panel-hover p-6 rounded-2xl relative overflow-hidden flex flex-col items-center text-center justify-center transition-all duration-300"
            >
              {/* Image Wrapper */}
              <div className="w-[285px] h-[245px] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 overflow-hidden group-hover:border-secondary/30 transition-all duration-500 shadow-md">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full  opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Content */}
              <h3 className="font-serif text-base md:text-lg text-white group-hover:text-secondary transition-colors duration-300">
                {cert.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
