'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'className'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon,
  iconPosition = 'left',
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white hover:shadow-lg hover:shadow-[var(--primary)]/50 hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'bg-gradient-to-r from-[var(--secondary)] to-[var(--primary-light)] text-white hover:shadow-lg hover:shadow-[var(--secondary)]/50 hover:scale-[1.02] active:scale-[0.98]',
    outline: 'border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white hover:scale-[1.02] active:scale-[0.98]',
    ghost: 'text-foreground hover:bg-accent hover:scale-[1.02] active:scale-[0.98]',
    glass: 'glass text-foreground hover:opacity-80 hover:scale-[1.02] active:scale-[0.98]',
  };
  
  const sizes = {
    sm: 'text-sm px-4 py-2 h-9',
    md: 'text-base px-6 py-3 h-12',
    lg: 'text-lg px-8 py-4 h-14',
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="inline-flex">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="inline-flex">{icon}</span>}
    </motion.button>
  );
}
