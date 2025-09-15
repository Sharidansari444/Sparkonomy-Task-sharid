import React from 'react';
import  Avatarimg  from '../../assets/Avatar.png';

const Avatar = ({ 
  src, 
  alt, 
  size = 'medium', 
  variant = 'circle',
  className = '',
  ...props 
}) => {
  const baseClasses = 'flex items-center justify-center font-roboto font-semibold text-white overflow-hidden';
  
  const sizeClasses = {
    small: 'w-8 h-8 text-xs',
    medium: 'w-10 h-10 text-sm',
    large: 'w-16 h-16 text-lg',
    xl: 'w-20 h-20 text-xl'
  };
  
  const variantClasses = {
    circle: 'rounded-full',
    square: 'rounded-lg',
    rounded: 'rounded-16'
  };
  
  const backgroundClasses = src 
    ? 'bg-cover bg-center' 
    : 'bg-gradient-primary';
  
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${backgroundClasses} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {src ? (
        <img 
          src={src} 
          alt={alt || 'Avatar'} 
          className="w-full h-full object-cover"
        />
      ) : (
       <img src={Avatarimg}/>
      )}
    </div>
  );
};

export default Avatar;
