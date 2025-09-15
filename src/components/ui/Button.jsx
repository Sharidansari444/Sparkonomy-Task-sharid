import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) => {
  const baseClasses = 'font-roboto font-medium rounded-24 flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-gradient-primary text-white hover:opacity-90 focus:ring-purple-500',
    secondary: 'bg-light-grey text-sparko-dark-grey border border-light-grey hover:bg-gray-100 focus:ring-gray-300',
    success: 'bg-light-green text-green border border-light-green hover:bg-green-100 focus:ring-green-300',
    warning: 'bg-light-yellow text-yellow border border-light-yellow hover:bg-yellow-100 focus:ring-yellow-300',
    danger: 'bg-light-pink text-pink border border-light-pink hover:bg-pink-100 focus:ring-pink-300',
    outline: 'bg-white text-primary-purple border-2 border-primary-purple hover:bg-primary-purple hover:text-white focus:ring-purple-500',
    ghost: 'bg-transparent text-sparko-dark-grey  focus:ring-gray-300'
  };
  
  const sizeClasses = {
    small: 'px-3 py-1 text-xs',
    medium: 'px-4 py-2 text-xs',
    large: 'px-6 py-3 text-sm',
    xl: 'px-8 py-4 text-base'
  };
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`;
  
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
