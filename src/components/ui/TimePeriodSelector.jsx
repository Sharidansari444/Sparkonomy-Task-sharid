import React, { useState } from 'react';
import Button from './Button';
import { StarIcon, CalendarIcon } from '../Icons';

const TimePeriodSelector = ({ 
  value, 
  onChange, 
  className = '',
  ...props 
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState(value || '3Months');
  
  const periods = [
    { id: '1Month', label: '1Month' },
    { id: '3Months', label: '3Months', selected: true },
    { id: '1Year', label: '1Year', icon: StarIcon },
    { id: 'Custom', label: 'Custom', icon: CalendarIcon }
  ];
  
  const handlePeriodChange = (periodId) => {
    setSelectedPeriod(periodId);
    onChange?.(periodId);
  };
  
  return (
    <div className={`space-y-3 ${className}`} {...props}>
      {/* Header */}
      <div className="space-y-2 w-full flex justify-between items-center">
        <h3 className="text-sm font-roboto font-medium text-sparko-dark-grey">Time Period</h3>
        <div className="flex items-center gap-1 text-xs font-roboto text-sparko-dark-grey">
          <span>dd:mm:yyyy</span>
          <span>-</span>
          <span>dd:mm:yyyy</span>
        </div>
      </div>
      
      {/* Period Options */}
      <div className="flex flex-wrap gap-5 ">
        {periods.map((period) => {
          const isSelected = selectedPeriod === period.id;
          const IconComponent = period.icon;
          
          return (
            <div
              key={period.id}
              className={`px-3 py-1 rounded-16  flex items-center gap-1 cursor-pointer transition-all ${
                isSelected 
                  ? 'bg-gradient-to-r from-[rgba(221, 42, 123, 1)] via-[rgba(151, 71, 255, 1)] to-[rgba(51, 76, 202, 1)] border   ' 
                  : 'bg-light-grey border border-light-grey'
              }`}
              onClick={() => handlePeriodChange(period.id)}
            >
              {IconComponent && (
                <div className={isSelected ? 'w-10 h-5 bg-white rounded flex items-center justify-center' : ''}>
                  <IconComponent className={`w-3.5 h-4 ${isSelected ? 'text-sparko-dark-grey' : 'text-gradient-primary'}`} />
                </div>
              )}
              <span className={`text-sm font-roboto ${isSelected ?  'bg-gradient-to-r from-[rgba(221,42,123,1)] via-[rgba(151,71,255,1)] to-[rgba(51,76,202,1)] bg-clip-text text-transparent font-semibold text-2xl' : 'text-sparko-dark-grey'}`}>
                {period.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimePeriodSelector;
