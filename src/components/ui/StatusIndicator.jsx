import React from 'react';
import Badge from './Badge';

const StatusIndicator = ({ 
  status, 
  showIcon = false, 
  className = '',
  ...props 
}) => {
  const getStatusConfig = (status) => {
    const statusMap = {
      'fully-paid': {
        bg: 'bg-[rgba(129,52,175,1)] ',
        text: 'text-white',
        label: 'Update Status',
        showIcon: true
      },
      'unpaid': {
        bg: 'bg-light-grey',
        text: 'text-sparko-dark-grey',
        label: 'Unpaid',
        showIcon: false
      },
      'disputed': {
        bg: 'bg-light-pink',
        text: 'text-pink',
        label: 'Disputed',
        showIcon: false
      },
      'paid': {
        bg: 'bg-light-green',
        text: 'text-green',
        label: 'Paid',
        showIcon: false
      },
      'partially-paid': {
        bg: 'bg-light-yellow',
        text: 'text-yellow',
        label: 'Partially Paid',
        showIcon: false
      },
      'overdue': {
        bg: 'bg-light-pink',
        text: 'text-pink',
        label: 'Overdue',
        showIcon: true
      },
      'awaited': {
        bg: 'bg-light-yellow',
        text: 'text-yellow',
        label: 'Awaited',
        showIcon: true
      },
      'draft': {
        bg: 'bg-light-grey',
        text: 'text-sparko-dark-grey',
        label: 'Draft',
        showIcon: true
      }
    };
    
    return statusMap[status] || { bg: 'bg-light-grey', text: 'text-sparko-dark-grey', label: status, showIcon: false };
  };
  
  const config = getStatusConfig(status);
  
  return (
    <div 
      className={`px-4 py-2 rounded-24 flex items-center justify-center gap-2 font-roboto font-medium text-xs ${config.bg} ${config.text} ${className}`}
      {...props}
    >
      <span className='font-[450]'>{config.label}</span>
      {config.showIcon && showIcon && (
        <svg width="9" height="4" viewBox="0 0 9 4" className="w-2 h-1">
          <path d="M0 0L4.5 4L9 0" stroke="currentColor" strokeWidth="1" fill="none"/>
        </svg>
      )}
    </div>
  );
};

export default StatusIndicator;
