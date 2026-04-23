import { Container } from './ui/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-carbon border-t border-white/5 py-24 relative overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-24 relative z-10">
          <div className="space-y-8 max-w-sm">
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 bg-brand/10 border border-brand/20 flex items-center justify-center">
                <span className="text-brand font-bold text-xl select-none">B</span>
              </div>
              <span className="text-white font-display font-bold text-2xl tracking-tighter uppercase">BYTECRAFT</span>
            </div>
            <p className="text-gray-500 font-light leading-relaxed">
              Ingeniería digital de alta precisión para equipos que no se conforman con lo estándar. Construimos el futuro, línea a línea.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:gap-24">
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold tracking-[0.4em] text-brand">SOCIAL</h4>
              <ul className="space-y-4">
                {['LINKEDIN', 'GITHUB', 'X_TWITTER'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-xs tracking-widest text-gray-500 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold tracking-[0.4em] text-brand">LEGAL</h4>
              <ul className="space-y-4">
                {['PRIVACY', 'TERMS', 'COOKIES'].map(item => (
                  <li key={item}>
                    <a href="#" className="text-xs tracking-widest text-gray-500 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 col-span-2 md:col-span-1">
              <h4 className="text-[10px] font-bold tracking-[0.4em] text-brand">STATUS</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest text-gray-400">ALL_SYSTEMS_GO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[9px] tracking-[0.3em] text-gray-600 font-bold uppercase">
            ENGINEERING_ARTISANS // © {currentYear} BYTECRAFT_STUDIO
          </div>
          <div className="text-[9px] tracking-[0.2em] text-gray-800 font-mono italic select-none">
            BUILD_V1.1.2 // LOGIC_SECURED // ENCRYPTED_HANDSHAKE
          </div>
        </div>
      </Container>

      {/* Background decoration */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand/5 blur-[150px] rounded-full" />
    </footer>
  );
}
