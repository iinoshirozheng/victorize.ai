import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'gemini';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  children, 
  disabled,
  ...props 
}) => {
  const variants = {
    primary: 'bg-zinc-100 text-zinc-900 hover:bg-white font-medium shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-transparent',
    gemini: 'bg-zinc-800 text-white font-medium hover:bg-zinc-700 border border-white/10',
    secondary: 'bg-surfaceHighlight text-text hover:bg-zinc-700 border border-border',
    ghost: 'bg-transparent text-muted hover:text-white hover:bg-white/5',
    outline: 'bg-transparent text-zinc-300 border border-white/10 hover:border-white/30 hover:text-white',
  };

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg font-sans transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
};