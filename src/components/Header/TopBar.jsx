import React from 'react';
import { FiPhone, FiMail } from 'react-icons/fi';

const TopBar = () => {
  return (
    <div className="bg-secondary-900 text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-end items-center sm:items-end space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
        <div className="flex items-center space-x-2">
          <FiPhone className="w-4 h-4" />
          <span className="text-xs sm:text-sm">+1 123 456 7892</span>
        </div>
        <div className="flex items-center space-x-2">
          <FiMail className="w-4 h-4" />
          <span className="text-xs sm:text-sm">info@yelow.com</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
