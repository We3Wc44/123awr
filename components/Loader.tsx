
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center space-x-2 p-8">
      <div className="text-center">
        <div className="flex items-end justify-center h-16 space-x-1.5">
            <div className="w-3 bg-pink-500 dark:bg-fuchsia-500 animate-pulse" style={{ height: '20%', animationDelay: '0s' }}></div>
            <div className="w-3 bg-pink-500 dark:bg-fuchsia-500 animate-pulse" style={{ height: '50%', animationDelay: '0.1s' }}></div>
            <div className="w-3 bg-pink-500 dark:bg-fuchsia-500 animate-pulse" style={{ height: '80%', animationDelay: '0.2s' }}></div>
            <div className="w-3 bg-pink-500 dark:bg-fuchsia-500 animate-pulse" style={{ height: '30%', animationDelay: '0.3s' }}></div>
            <div className="w-3 bg-pink-500 dark:bg-fuchsia-500 animate-pulse" style={{ height: '60%', animationDelay: '0.4s' }}></div>
        </div>
        <p className="mt-4 text-lg font-semibold text-slate-600 dark:text-slate-300">Scouting the Digital Airwaves...</p>
      </div>
    </div>
  );
};

export default Loader;
