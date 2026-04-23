import { motion } from 'motion/react';
import { Database, Layout, Search } from 'lucide-react';
import { Container } from './ui/Container';
import { SectionLabel } from './ui/SectionLabel';

export function Services() {
  const capabilities = [
    {
      icon: <Database size={32} />,
      title: "Software & SaaS",
      desc: "Arquitecturas robustas, APIs eficientes y sistemas diseñados para escalar sin fricción. No tiramos líneas de código, diseñamos sistemas vivos.",
      tag: "CORE_DEV"
    },
    {
      icon: <Layout size={32} />,
      title: "Web Experience",
      desc: "Interfaces de usuario impecables donde el diseño de alta precisión se encuentra con la fluidez. Estética funcional para productos ambiciosos.",
      tag: "UI_ENGINEERING"
    },
    {
      icon: <Search size={32} />,
      title: "Ingeniería SEO",
      desc: "Optimización estructural profunda. Velocidad, semántica y accesibilidad nativa. Si no es rápido y legible, no existe.",
      tag: "PERFORMANCE"
    }
  ];

  return (
    <section id="services" className="bg-gray-50 text-carbon py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      <Container className="relative z-10">
        <SectionLabel label="SECTION_02" subtitle="CAPABILITIES" />

        <div className="grid md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
          {capabilities.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white p-12 md:p-16 hover:bg-brand transition-all duration-700 cursor-default"
            >
              <div className="mb-12 flex justify-between items-start">
                <div className="text-brand group-hover:text-white transition-colors duration-500">
                  {tech.icon}
                </div>
                <span className="text-[9px] font-bold tracking-widest text-gray-300 group-hover:text-white/40 transition-colors">
                  {tech.tag}
                </span>
              </div>
              
              <h3 className="font-display text-3xl font-bold mb-8 group-hover:text-white transition-colors duration-500">
                {tech.title}
              </h3>
              
              <p className="text-gray-500 group-hover:text-white/80 transition-colors duration-500 leading-relaxed mb-12 text-lg">
                {tech.desc}
              </p>
              
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="h-[1px] w-8 bg-brand group-hover:bg-white transition-all duration-500 group-hover:w-full" />
                <div className="w-2 h-2 border border-brand group-hover:border-white transition-colors shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
