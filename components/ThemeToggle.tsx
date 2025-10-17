
import React from 'react';
import { Theme } from '../types';
import { SunIcon, MoonIcon } from './Icons';

interface ThemeToggleProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(theme === Theme.Dark ? Theme.Light : Theme.Dark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-8 flex items-center bg-slate-200 dark:bg-slate-700 rounded-full p-1 transition-colors duration-500 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-fuchsia-500"
      aria-label="Toggle theme"
    >
      <div
        className="absolute w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-500"
        style={{ transform: theme === Theme.Dark ? 'translateX(24px)' : 'translateX(0px)' }}
      />
      <div className="w-full flex justify-between items-center px-1">
        <SunIcon className="w-5 h-5 text-yellow-500" />
        <MoonIcon className="w-5 h-5 text-slate-400" />
      </div>
    </button>
  );
};

export default ThemeToggle;
