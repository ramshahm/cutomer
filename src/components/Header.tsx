import React from 'react';
import { Plus, User } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold text-blue-600">DEXKOR</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
            Knowledge Base
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Releases
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Tickets
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
            Roadmap
          </a>
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Ticket Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors">
            <Plus size={16} />
            <span className="hidden sm:inline">Ticket</span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User size={16} className="text-gray-600" />
            </div>
            <span className="hidden sm:inline text-gray-700 font-medium">Mark Anderson</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;