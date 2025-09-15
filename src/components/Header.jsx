import React from 'react';
import { Navbar, Avatar } from './ui';

const Header = () => {
  return (
    <Navbar
      
      title="Dashboard"
      rightElement={<Avatar size="medium" />}
    />
  );
};

export default Header;
