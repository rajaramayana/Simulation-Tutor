
import React from 'react';
import { MenuIcon, BookOpenIcon } from './icons/Icons';

interface HeaderProps {
  onToggleSyllabus: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSyllabus }) => {
  return (
    <header className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center">
        <button
          onClick={onToggleSyllabus}
          className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Toggle syllabus"
        >
          <MenuIcon />
        </button>
        <div className="flex items-center ml-2">
          <BookOpenIcon />
          <h1 className="text-xl font-bold ml-2 text-gray-800 dark:text-white">
            Simulation Syllabus Explorer
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
