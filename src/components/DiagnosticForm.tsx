import { Send } from 'lucide-react';
import { Container } from './ui/Container';
import { SectionLabel } from './ui/SectionLabel';
import { Button } from './ui/Button';

export function DiagnosticForm() {
  return (
    <section id="diagnostic" className="bg-carbon py-32 relative overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0 bg-radial-at-t from-brand/10 to-transparent opacity-50" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      
      <Container variant="narrow" className="relative z-10">
        <div className="text-center mb-16 space-y-6">
          <SectionLabel label="TERMINAL_ACCESS" subtitle="INIT_DIAGNOSTIC" centered />
          
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter">
            Diagnóstico Técnico
          </h2>
          <p className="text-gray-400 text-lg font-light max-w-xl mx-auto">
            Describa su desafío tecnológico. Analizaremos la arquitectura requerida y responderemos con precisión ingenieril.
          </p>
        </div>

        <form className="bg-white/[0.02] backdrop-blur-xl p-8 md:p-16 border border-brand/20 shadow-2xl shadow-brand/5 space-y-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 group">
              <label className="text-[10px] font-bold tracking-[0.3em] text-brand/60 uppercase group-focus-within:text-brand transition-colors">Nombre / Empresa</label>
              <input 
                type="text" 
                placeholder="Ej. Jane Doe, Acme Corp"
                className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand transition-all placeholder:text-gray-700"
              />
            </div>
            <div className="space-y-4 group">
              <label className="text-[10px] font-bold tracking-[0.3em] text-brand/60 uppercase group-focus-within:text-brand transition-colors">Email Corporativo</label>
              <input 
                type="email" 
                placeholder="jane@acme.com"
                className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand transition-all placeholder:text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-4 group">
            <label className="text-[10px] font-bold tracking-[0.3em] text-brand/60 uppercase group-focus-within:text-brand transition-colors">Naturaleza del Proyecto</label>
            <select className="w-full bg-transparent border-b border-white/10 py-4 text-white focus:outline-none focus:border-brand transition-all appearance-none cursor-pointer">
              <option className="bg-carbon" value="">Seleccione el área principal...</option>
              <option className="bg-carbon" value="saas">SaaS Development</option>
              <option className="bg-carbon" value="arch">Architecture Refactor</option>
              <option className="bg-carbon" value="product">Digital Product Design</option>
              <option className="bg-carbon" value="seo">SEO Engineering</option>
            </select>
          </div>

          <div className="space-y-4 group">
            <label className="text-[10px] font-bold tracking-[0.3em] text-brand/60 uppercase group-focus-within:text-brand transition-colors">Desafío Técnico (Opcional)</label>
            <textarea 
              rows={4}
              placeholder="Describa brevemente el problema a resolver..."
              className="w-full bg-transparent border border-white/10 p-6 text-white focus:outline-none focus:border-brand transition-all placeholder:text-gray-700 resize-none"
            />
          </div>

          <Button 
            variant="primary" 
            className="w-full justify-center py-6"
            icon={<Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
          >
            ENVIAR PARA DIAGNÓSTICO
          </Button>
        </form>
      </Container>
    </section>
  );
}
