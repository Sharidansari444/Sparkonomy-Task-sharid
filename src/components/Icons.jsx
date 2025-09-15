import React from 'react';

export const ChevronDownIcon = ({ className = "w-2 h-1" }) => (
  <svg width="9" height="4" viewBox="0 0 9 4" className={className}>
    <path d="M0 0L4.5 4L9 0" stroke="currentColor" strokeWidth="1" fill="none"/>
  </svg>
);

// export const StarIcon = ({ className = "w-5 h-4.5" }) => (
//   <svg width="20" height="18" viewBox="0 0 20 18" className={className}>
//     <path d="M10 2L12.5 6.5L18 7.5L14.5 11L15.5 16.5L10 14L4.5 16.5L5.5 11L2 7.5L7.5 6.5L10 2Z" fill="currentColor"/>
//   </svg>
// );
export const StarIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 101 93"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    className={className}
  >
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="rgba(221,42,123,1)" />
        <stop offset="50%" stopColor="rgba(151,71,255,1)" />
        <stop offset="100%" stopColor="rgba(51,76,202,1)" />
      </linearGradient>
    </defs>

    {/* filled circles on crown tips */}
    <circle cx="50.5" cy="13.5" r="6.8" fill="url(#g)" />
    <circle cx="21.5" cy="25.5" r="6.8" fill="url(#g)" />
    <circle cx="79.5" cy="25.5" r="6.8" fill="url(#g)" />

    {/* crown outline (stroke only) */}
    <path
      d="M18 36 L31 30 L50.5 12 L70 30 L83 36 L76 64 H26 L18 36 Z"
      fill="none"
      stroke="url(#g)"
      strokeWidth="8"
      strokeLinejoin="round"
      strokeLinecap="round"
    />

    {/* inner white inset to match the image's inner cut */}
    <path
      d="M29 40 L50.5 22 L72 40"
      fill="none"
      stroke="white"
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />

    {/* two base bars */}
    <rect x="22" y="72" width="57" height="6" rx="2.5" fill="url(#g)" />

  </svg>
);



// export const CalendarIcon = ({ className = "w-3.5 h-4" }) => (
//   <svg width="14" height="16" viewBox="0 0 14 16" className={className}>
//     <path d="M7 1L9 3L7 5L5 3L7 1Z" fill="currentColor"/>
//   </svg>
// );
export const CalendarIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="rgba(153, 153, 153, 1)"
    className={className}
  >
    {/* Calendar outline */}
    <rect
      x="3"
      y="5"
      width="18"
      height="16"
      rx="2"
      ry="2"
      stroke="rgba(153, 153, 153, 1)"
      strokeWidth="2"
      fill="none"
    />
    {/* Top binding line */}
    <line x1="3" y1="9" x2="21" y2="9" stroke="rgba(153, 153, 153, 1)" strokeWidth="2" />
    {/* Small dots (dates) */}
    <circle cx="8" cy="13" r="1" fill="currentColor" />
    <circle cx="12" cy="13" r="1" fill="currentColor" />
    <circle cx="16" cy="13" r="1" fill="currentColor" />
    <circle cx="8" cy="17" r="1" fill="currentColor" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
    <circle cx="16" cy="17" r="1" fill="currentColor" />
  </svg>
);


// export const MoreIcon = ({ className = "w-4 h-5" }) => (
//   <svg width="15" height="19" viewBox="0 0 15 19" className={className}>
//     <path d="M7.5 0L15 5.5V19H0V5.5L7.5 0Z" fill="currentColor"/>
//   </svg>
// );
export const MoreIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);


// export const EditIcon = ({ className = "w-3.5 h-3.5" }) => (
//   <svg width="14" height="14" viewBox="0 0 14 14" className={className}>
//     <path d="M7 1L9 3L7 5L5 3L7 1Z" fill="currentColor"/>
//   </svg>
// );
export const EditIcon = ({ className = "w-4 h-4" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
  </svg>
);


export const WifiIcon = ({ className = "w-4 h-3" }) => (
  <svg viewBox="0 0 17 12" className={className}>
    <path d="M1 6l4-4 4 4 4-4 4 4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);

export const CellularIcon = ({ className = "w-5 h-3" }) => (
  <svg viewBox="0 0 19 12" className={className}>
    <path d="M1 6l4-4 4 4 4-4 4 4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
  </svg>
);
export const InvoiceIcon = ({ className = "w-12 h-12" }) => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="rgba(221, 42, 123, 1)" />
        <stop offset="41%" stopColor="rgba(151, 71, 255, 1)" />
        <stop offset="100%" stopColor="rgba(51, 76, 202, 1)" />
      </linearGradient>
    </defs>

    {/* Circle with gradient stroke */}
    <circle
      cx="32"
      cy="32"
      r="28"
      stroke="url(#gradient)"
      strokeWidth="4"
      fill="none"
    />

    {/* Plus sign */}
    <path
      d="M32 20V44M20 32H44"
      stroke="url(#gradient)"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

