import { motion } from 'motion/react';
import { Container } from './ui/Container';
import { SectionLabel } from './ui/SectionLabel';

export function Workshop() {
  return (
    <section id="workshop" className="bg-white text-carbon py-32 overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative group"
            >
              <div className="absolute inset-0 border border-brand/20 translate-x-6 translate-y-6 -z-10 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-700" />
              <img 
                src="https://images.unsplash.com/photo-1542744094-3a31f272c491?q=80&w=2070&auto=format&fit=crop" 
                alt="Workshop focus" 
                className="w-full aspect-[4/5] object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000 border border-gray-100"
              />
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-6 py-2 text-[9px] tracking-[0.4em] font-bold border border-brand/20">
                IMG_01 // FOUNDER_FOCUS
              </div>
            </motion.div>
            
            {/* Small floating detail */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -right-12 -bottom-12 w-48 bg-brand p-8 text-white hidden xl:block"
            >
              <div className="text-[10px] font-bold tracking-widest mb-4 opacity-60">METRIC_04</div>
              <div className="text-3xl font-display font-bold">100%</div>
              <div className="text-[10px] tracking-widest mt-2">DEDICACIÓN TÉCNICA</div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2 space-y-12">
            <SectionLabel label="SECTION_03" subtitle="THE WORKSHOP" />
            
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-6xl font-bold leading-tight"
            >
              Colaboración Directa.<br />
              <span className="text-gray-400">Cero Burocracia.</span>
            </motion.h2>
            
            <p className="text-xl font-light leading-relaxed text-gray-700">
              En nuestro taller, hablas directamente con los ingenieros que construyen tu producto. Eliminamos intermediarios, gestores de cuentas y ruido corporativo para asegurar que la visión técnica se mantenga pura.
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full group overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                alt="Code craft" 
                className="aspect-video object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-1000 border border-brand/10 scale-100 group-hover:scale-105"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1 text-[9px] tracking-[0.3em] font-bold border border-brand/20">
                IMG_02 // CODE_CRAFT
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
