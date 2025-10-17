
import React from 'react';
import { Song } from '../types';
import { DownloadIcon } from './Icons';

interface MusicCardProps {
  song: Song;
  index: number;
}

const MusicCard: React.FC<MusicCardProps> = ({ song, index }) => {
  const handleDownload = () => {
    // In a real app, this would trigger a file download.
    // For this demo, we'll just log it.
    console.log(`Downloading "${song.title}" by ${song.artist}`);
    alert(`Simulating download for "${song.title}". Check the console for details.`);
  };

  const animationDelay = `${index * 100}ms`;

  return (
    <div 
      className="fade-in bg-white/30 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      style={{ animationDelay }}
    >
      <div className="relative">
        <img
          src={song.albumArtUrl}
          alt={`Album art for ${song.title}`}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-white text-xl font-bold truncate">{song.title}</h3>
          <p className="text-slate-300 text-sm">{song.artist}</p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-wider font-semibold text-pink-600 dark:text-fuchsia-400 mb-3">{song.genre}</p>
        <button
          onClick={handleDownload}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-slate-200 dark:bg-slate-700 hover:bg-pink-200 dark:hover:bg-fuchsia-600 rounded-lg font-semibold transition-colors duration-300"
        >
          <DownloadIcon className="h-5 w-5" />
          Download MP3
        </button>
      </div>
    </div>
  );
};

export default MusicCard;
