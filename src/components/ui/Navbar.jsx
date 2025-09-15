import React from 'react';
import Button from './Button';


const Navbar = ({
  title,
  showBackButton = true,
  onBackClick,
  rightElement,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex items-center justify-between px-4 py-8${className}`} {...props} style={{ background: "#e8cde7" }}>
      {/* Left side - Back button */}
      <div className="flex items-center">
        {showBackButton && (
          <Button
            variant="ghost"
            size="small"
            onClick={onBackClick}
            className="px-6 gap-1.5 fixed z-50 "
          >
            <span className=" absolute  left-1 top-[-1px] text-black font-sf-pro text-base" style={{ fontSize:"48px"}}>‹</span>
            <span className="text-black font-sf-pro text-base">Back</span>
          </Button>
        )}
      </div>

      {/* Center - Title */}
      <div className="flex-1 text-center fixed z-50 " style={{ marginLeft: "160px" }}>
        <h1 className="font-sfpro text-black font-semibold text-[17px] leading-[22px] tracking-[-0.43px] text-center">
          {title}
        </h1>
      </div>

      {/* Right side - Custom element or avatar */}
      <div className="flex items-center fixed z-50" style={{ marginLeft: "350px" }}>
        {rightElement}

      </div>
    </div>
  );
};

export default Navbar;
