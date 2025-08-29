import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="flex items-center w-full max-w-md rounded-md focus-within:ring-2 focus-within:ring-purple-500 focus-within:ring-offset-1 transition-all"
    >
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="px-3 sm:px-4 py-2 border-2 border-secondary-500 rounded-l-md focus:outline-none w-full text-sm sm:text-base"
      />
      <button
        type="submit"
        className="px-3 sm:px-4 py-3 border-1 bg-secondary-500 text-white rounded-r-md hover:bg-purple-700 focus:outline-none transition-colors flex-shrink-0"
      >
        <FiSearch className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </form>
  );
};

export default SearchBar;
