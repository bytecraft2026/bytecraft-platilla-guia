import { motion } from 'motion/react';
import { Container } from './ui/Container';
import { SectionLabel } from './ui/SectionLabel';

export function Manifesto() {
  return (
    <section id="manifesto" className="bg-white text-carbon py-32 overflow-hidden relative">
      <Container>
        <SectionLabel label="SECTION_01" subtitle="MANIFESTO" />

        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="absolute -left-12 -top-12 w-48 h-48 border-t border-l border-brand/20 -z-0"
            />
            
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] relative z-10"
            >
              Menos<br /> 
              <span className="text-gray-300">fábrica,</span><br />
              <span className="text-brand">más taller.</span>
            </motion.h2>
          </div>
          
          <div className="lg:col-start-8 lg:col-span-5 space-y-12">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl font-light leading-relaxed text-gray-700"
            >
              Creemos en la artesanía digital. En un mundo saturado de soluciones prefabricadas, nosotros elegimos el camino de la ingeniería meticulosa. 
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pl-8 border-l-2 border-brand/30 py-6 bg-brand/[0.02]"
            >
              <p className="text-gray-500 text-lg leading-relaxed italic">
                Nuestra filosofía rechaza la producción en masa en favor de soluciones a medida que respetan la arquitectura subyacente y priorizan el rendimiento, la escalabilidad y la elegancia técnica.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
      
      {/* Decorative vertical text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-[1em] text-gray-100 vertical-text hidden xl:block uppercase select-none pointer-events-none">
        ENGINEERING_ARTISANS // BYTECRAFT
      </div>
    </section>
  );
}
