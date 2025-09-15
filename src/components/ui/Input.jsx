import React from 'react';

const Input = ({ 
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  disabled = false,
  error = false,
  helperText,
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border-2 rounded-16 font-roboto text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const stateClasses = error 
    ? 'border-pink bg-red-50 focus:border-pink focus:ring-pink-300' 
    : 'border-light-grey bg-white focus:border-primary-purple focus:ring-purple-300';
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed bg-light-grey' : '';
  
  const classes = `${baseClasses} ${stateClasses} ${disabledClasses} ${className}`;
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-roboto font-medium text-sparko-dark-grey">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={classes}
        {...props}
      />
      {helperText && (
        <p className={`text-xs font-roboto ${error ? 'text-pink' : 'text-grey-text'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
