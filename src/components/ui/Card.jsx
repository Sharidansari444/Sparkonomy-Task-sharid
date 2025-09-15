import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  padding = 'medium', 
  className = '', 
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-white border-2 border-light-grey rounded-16 transition-all duration-200';
  
  const variantClasses = {
    default: 'border-light-grey',
    selected: 'border-primary-purple bg-gradient-to-br from-purple-50 to-blue-50',
    error: 'border-pink bg-red-50',
    success: 'border-green bg-green-50',
    warning: 'border-yellow bg-yellow-50'
  };
  
  const paddingClasses = {
    none: '',
    small: 'p-3',
    medium: 'p-4',
    large: 'p-6',
    xl: 'p-8'
  };
  
  const interactiveClasses = onClick ? 'cursor-pointer hover:shadow-md hover:border-primary-purple' : '';
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${interactiveClasses} ${className}`;
  
  return (
    <div
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
