import { motion } from 'motion/react';

interface SectionLabelProps {
  label: string;
  subtitle: string;
  className?: string;
  centered?: boolean;
}

export function SectionLabel({ label, subtitle, className = '', centered = false }: SectionLabelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: centered ? 0 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`flex items-center gap-4 text-brand text-[10px] font-bold tracking-[0.4em] mb-12 ${centered ? 'justify-center' : ''} ${className}`}
    >
      {!centered && <div className="w-12 h-[1px] bg-brand/40" />}
      <span className="opacity-80">{label}</span>
      <span className="opacity-40">//</span>
      <span className="opacity-100">{subtitle}</span>
      {centered && <div className="w-8 h-[1px] bg-brand/40" />}
    </motion.div>
  );
}
