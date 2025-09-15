import React from 'react';

const Badge = ({ 
  children, 
  variant = 'default', 
  size = 'medium', 
  className = '', 
  ...props 
}) => {
  const baseClasses = 'font-roboto font-medium rounded-24 flex items-center justify-center gap-2';
  
  const variantClasses = {
    default: 'bg-light-grey text-sparko-dark-grey',
    primary: 'bg-gradient-primary text-white',
    success: 'bg-light-green text-green',
    warning: 'bg-light-yellow text-yellow',
    danger: 'bg-light-pink text-pink',
    info: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600'
  };
  
  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-4 py-2 text-xs',
    large: 'px-6 py-3 text-sm'
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
};

export default Badge;
