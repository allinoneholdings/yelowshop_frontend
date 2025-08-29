import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import Paths from '../../routes/Paths';

const CategoryBar = () => {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    'Electronics',
    'Clothing',
    'Home & Garden',
    'Sports & Outdoors',
    'Books & Media',
    'Health & Beauty',
    'Automotive',
    'Toys & Games'
  ];

  const navigationLinks = [
    { name: 'HOME', path: Paths.HOME() },
    { name: 'PACKAGES', path: Paths.PACKAGES() },
    { name: 'OUR PRODUCTS', path: Paths.PRODUCTS() },
    { name: 'CONTACT US', path: Paths.CONTACT() }
  ];

  return (
    <div className="bg-gray-200">
      {/* Desktop Layout */}
      <div className="hidden md:flex">
        {/* Yellow Section - Categories */}
        <div className="flex mx-10 py-3 px-4 bg-yellow-400">
          <div className="relative">
            <button
              onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              className="flex items-center space-x-2 text-secondary-900 font-bold hover:text-secondary-700 transition-colors"
            >
              <span className="text-secondary-900 tracking-wide">CATEGORIES</span>
              <FiMenu className="w-5 h-5 text-secondary-900" />
            </button>
            
            {/* Categories Dropdown */}
            {isCategoriesOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                <div className="py-2">
                  {categories.map((category, index) => (
                    <a
                      key={index}
                      href={Paths.CATEGORY(category.toLowerCase().replace(/\s+/g, '-'))}
                      className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                    >
                      {category}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Light Purple/Grey Section - Navigation Links */}
        <div className="flex-1 py-3 px-4">
          <div className="max-w-7xl mx-auto">
            <nav className="flex items-center justify-end space-x-8">
              {navigationLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.path}
                  className={`font-bold tracking-wide transition-colors ${
                    index === 0 
                      ? 'text-secondary-900' // HOME in dark purple
                      : 'text-black' // PACKAGES, OUR PRODUCTS, CONTACT US in black
                  } hover:text-secondary-700`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden">
        {/* Mobile Header */}
        <div className="flex items-center justify-between py-3 px-4 bg-yellow-400">
          <button
            onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
            className="flex items-center space-x-2 text-secondary-900 font-bold"
          >
            <span className="text-secondary-900 tracking-wide">CATEGORIES</span>
            <FiMenu className="w-5 h-5 text-secondary-900" />
          </button>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-secondary-900 hover:text-secondary-700 transition-colors"
          >
            {isMobileMenuOpen ? (
              <FiX className="w-5 h-5" />
            ) : (
              <FiMenu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Categories Dropdown */}
        {isCategoriesOpen && (
          <div className="bg-white border-b border-gray-200">
            <div className="py-2">
              {categories.map((category, index) => (
                <a
                  key={index}
                  href={Paths.CATEGORY(category.toLowerCase().replace(/\s+/g, '-'))}
                  className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
                >
                  {category}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="bg-gray-200 border-t border-gray-300">
            <nav className="flex flex-col py-3 px-4 space-y-3">
              {navigationLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.path}
                  className={`font-bold tracking-wide transition-colors ${
                    index === 0 
                      ? 'text-secondary-900' // HOME in dark purple
                      : 'text-black' // PACKAGES, OUR PRODUCTS, CONTACT US in black
                  } hover:text-secondary-700`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryBar;
