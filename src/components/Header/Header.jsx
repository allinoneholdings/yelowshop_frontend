import React from 'react';
import TopBar from './TopBar';
import MainNavigation from './MainNavigation';
import CategoryBar from './CategoryBar';

const Header = ({ onSearch }) => {
  return (
    <header className="w-full">
      <TopBar />
      <MainNavigation onSearch={onSearch} />
      <CategoryBar />
    </header>
  );
};

export default Header;
