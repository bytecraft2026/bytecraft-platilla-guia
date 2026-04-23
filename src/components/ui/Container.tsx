import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  variant?: 'narrow' | 'default' | 'wide';
}

export function Container({ children, className = '', variant = 'default' }: ContainerProps) {
  const maxWidths = {
    narrow: 'max-w-3xl',
    default: 'max-w-7xl',
    wide: 'max-w-[1440px]',
  };

  return (
    <div className={`${maxWidths[variant]} mx-auto px-6 md:px-12 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}
