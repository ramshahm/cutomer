import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const SearchBar = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center max-w-2xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      {/* Search Input */}
      <div className="flex items-center flex-1 px-4 py-3 w-full sm:w-auto">
        <Search size={20} className="text-gray-400 mr-3" />
        <input
          type="text"
          placeholder="Search Articles"
          className="flex-1 outline-none text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Category Dropdown */}
      <div className="flex items-center px-4 py-3 border-t sm:border-t-0 sm:border-l border-gray-200 w-full sm:w-auto">
        <select className="appearance-none outline-none text-gray-700 bg-transparent pr-8 cursor-pointer">
          <option>All Categories</option>
          <option>Getting Started</option>
          <option>AI in DexKor</option>
          <option>Working with Tickets</option>
          <option>Working with Live Chat</option>
        </select>
        <ChevronDown size={16} className="text-gray-400 ml-2 pointer-events-none" />
      </div>
    </div>
  );
};

export default SearchBar;