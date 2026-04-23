import { Terminal, MoveRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Container } from './ui/Container';
import { Button } from './ui/Button';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-radial-at-c from-transparent to-carbon pointer-events-none" />
      <div className="scanline" />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay grain-bg" />

      <Container className="relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 text-brand text-[10px] font-bold tracking-[0.4em] mb-12"
        >
          <div className="w-12 h-[1px] bg-brand" />
          VERSION_1.0 // INITIALIZATION
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-12 tracking-tight">
            Ingeniería<br />
            <span className="text-brand/40 italic">Digital</span> con<br />
            <span className="text-gray-500">enfoque artesano</span>
          </h1>
          
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-[1px] h-48 bg-gradient-to-b from-transparent via-brand to-transparent hidden lg:block" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 md:items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="md:w-1/2"
          >
            <p className="text-lg md:text-2xl text-gray-400 font-light leading-relaxed mb-12">
              No hacemos solo software; construimos herramientas de alta precisión, 
              escalables y con código limpio para arquitecturas ambiciosas. 
              <span className="text-white"> El código es nuestra materia prima.</span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button 
                variant="primary" 
                icon={<MoveRight className="group-hover:translate-x-2 transition-transform" size={18} />}
                className="w-full md:w-auto"
                onClick={() => document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' })}
              >
                INICIAR DIAGNÓSTICO TÉCNICO
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats or Decorative element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.3, scale: 1 }}
            transition={{ duration: 2, delay: 1 }}
            className="hidden md:flex flex-col items-end flex-grow text-[9px] font-mono tracking-widest text-brand gap-2"
          >
            <div>[ PERFORMANCE: 99.9% ]</div>
            <div>[ LATENCY: &lt;10MS ]</div>
            <div>[ UPTIME: NOMINAL ]</div>
          </motion.div>
        </div>
      </Container>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 -right-12 w-64 h-64 bg-brand/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-12 w-96 h-96 bg-brand/5 blur-[150px] rounded-full" />
    </section>
  );
}
