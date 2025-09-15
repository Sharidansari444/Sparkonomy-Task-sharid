import React from 'react';
import { ChevronDownIcon } from './Icons';

const StatusBadge = ({ status, type }) => {
  const getBadgeStyles = (type) => {
    switch (type) {
      case 'fully-paid':
        return {
          bg: 'bg-[rgba(129,52,175,1)]',
          text: 'text-white',
          label: 'Update Status'
        };
      case 'unpaid':
        return {
          bg: 'bg-light-grey',
          text: 'text-sparko-dark-grey',
          label: 'Unpaid'
        };
      case 'disputed':
        return {
          bg: 'bg-light-pink',  
          text: 'text-pink',
          label: 'Disputed'
        };
      case 'paid':
        return {
          bg: 'bg-light-green',
          text: 'text-green',
          label: 'Paid'
        };
      case 'partially-paid':
        return {
          bg: 'bg-light-yellow',
          text: 'text-yellow',
          label: 'Partially Paid'
        };
      case 'overdue':
        return {
          bg: 'bg-light-pink',
          text: 'text-pink',
          label: 'Overdue'
        };
      case 'awaited':
        return {
          bg: 'bg-light-yellow',
          text: 'text-yellow',
          label: 'Awaited'
        };
      case 'draft':
        return {
          bg: 'bg-light-grey',
          text: 'text-sparko-dark-grey',
          label: 'Draft'
        };
      default:
        return {
          bg: 'bg-light-grey',
          text: 'text-sparko-dark-grey',
          label: status
        };
    }
  };

  const styles = getBadgeStyles(type);

  return (
    <div className={`px-4 py-2 rounded-24 flex items-center gap-2 ${styles.bg}`}>
      <span className={`text-xs font-roboto font-medium ${styles.text}`}>
        {styles.label}
      </span>
      {type === 'fully-paid' && (
        <ChevronDownIcon className="w-2 h-1 text-white" />
      )}
    </div>
  );
};

export default StatusBadge;
