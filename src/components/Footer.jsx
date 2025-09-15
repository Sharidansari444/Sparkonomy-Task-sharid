import React from 'react';

const Footer = () => {
  return (
    <div className="flex flex-col items-center gap-3 px-7.5 py-12">
      {/* Divider Line */}
      <div className="w-full h-px bg-light-grey"></div>
      
      {/* Logo and Text */}
      <div className="flex flex-col items-center gap-0.5">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* Union Logo */}
          <div className="w-19 h-3.5 relative">
            <svg width="76" height="14" viewBox="0 0 76 14" className="w-full h-full">
              <defs>
                <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(221, 42, 123, 1)" />
                  <stop offset="41%" stopColor="rgba(151, 71, 255, 1)" />
                  <stop offset="100%" stopColor="rgba(51, 76, 202, 1)" />
                </linearGradient>
              </defs>
              {/* Union shape */}
              <path d="M35.33 3.21L42.44 10.05L35.33 3.21Z" fill="url(#footerGradient)"/>
              <circle cx="37.5" cy="6" r="1.5" fill="#D9D9D9"/>
              <circle cx="40" cy="7" r="1.5" fill="#D9D9D9"/>
              <circle cx="42.5" cy="7" r="1.5" fill="#D9D9D9"/>
              <circle cx="45" cy="7" r="1.5" fill="#D9D9D9"/>
              
              {/* Sparkonomy text */}
              <text x="0" y="12" fontSize="10" fontFamily="Roboto" fill="#999999">Sparkonomy</text>
            </svg>
          </div>
        </div>
        
        {/* Tagline */}
        <p className="text-xs font-roboto text-sparko-dark-grey text-center">
          sparking the creator economy
        </p>
      </div>
    </div>
  );
};

export default Footer;
