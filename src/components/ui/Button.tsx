import { ReactNode, ButtonHTMLAttributes } from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  icon?: ReactNode;
  iconRight?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  icon, 
  iconRight = true, 
  className = '', 
  ...props 
}: ButtonProps) {
  const baseStyles = "relative group inline-flex items-center gap-4 px-8 py-5 text-[11px] font-bold tracking-[0.3em] overflow-hidden transition-all duration-300";
  
  const variants = {
    primary: "bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand/90",
    outline: "bg-transparent border border-brand/40 text-brand hover:border-brand hover:bg-brand/5",
    ghost: "bg-transparent text-gray-400 hover:text-brand",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {/* Shine effect for primary */}
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
      )}
      
      {!iconRight && icon}
      <span className="relative z-10 uppercase">{children}</span>
      {iconRight && icon}
    </button>
  );
}
