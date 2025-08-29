import React, { useState } from 'react';
import { MdAddShoppingCart, MdManageAccounts } from "react-icons/md";
import { FiMenu, FiX } from "react-icons/fi";
import SearchBar from './SearchBar';
import Paths from '../../routes/Paths';
import Logo from '../../assets/Logo-inline.png';

const MainNavigation = ({ onSearch }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="py-4 px-4 shadow-sm bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={Logo} alt="Logo" className="w-32 h-auto" />
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <SearchBar onSearch={onSearch} />
          </div>

          {/* Right Side Links */}
          <div className="flex items-center space-x-6">
            <a href={Paths.CART()} className="flex items-center space-x-2 text-secondary-500 hover:text-purple-700 transition-colors">
              <MdAddShoppingCart className="w-5 h-5" />
              <span className="hidden lg:inline text-sm font-bold">CART</span>
            </a>
            <a href={Paths.ACCOUNT()} className="flex items-center space-x-2 text-secondary-500 hover:text-purple-700 transition-colors">
              <MdManageAccounts className="w-5 h-5" />
              <span className="hidden lg:inline text-sm font-bold">ACCOUNT</span>
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <img src={Logo} alt="Logo" className="w-24 h-auto" />
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-secondary-500 hover:text-purple-700 transition-colors"
            >
              {isMobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="mt-4 space-y-4">
              {/* Search Bar */}
              <div className="w-full">
                <SearchBar onSearch={onSearch} />
              </div>
              
              {/* Mobile Links */}
              <div className="flex flex-col space-y-3 pt-4 border-t border-gray-200">
                <a href={Paths.CART()} className="flex items-center space-x-2 text-secondary-500 hover:text-purple-700 transition-colors">
                  <MdAddShoppingCart className="w-5 h-5" />
                  <span>CART</span>
                </a>
                <a href={Paths.ACCOUNT()} className="flex items-center space-x-2 text-secondary-500 hover:text-purple-700 transition-colors">
                  <MdManageAccounts className="w-5 h-5" />
                  <span>ACCOUNT</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainNavigation;
