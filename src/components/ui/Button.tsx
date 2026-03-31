import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  glow = false,
  className = '',
  ...props
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size === 'lg' ? 'px-8 py-3 text-lg' : size === 'sm' ? 'px-3 py-1 text-xs' : '';
  const glowClass = glow ? 'has-glow' : '';

  return (
    <button className={`${baseClass} ${variantClass} ${sizeClass} ${glowClass} ${className}`} {...props}>
      {children}
    </button>
  );
};
