
import React from 'react';
import { Song } from '../types';
import MusicCard from './MusicCard';
import Loader from './Loader';

interface ResultsDisplayProps {
  isLoading: boolean;
  error: string | null;
  songs: Song[];
  hasSearched: boolean;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, error, songs, hasSearched }) => {
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className="text-center text-red-500 dark:text-red-400 text-lg mt-8">{error}</p>;
  }
  
  if (hasSearched && songs.length === 0) {
    return <p className="text-center text-slate-500 dark:text-slate-400 text-lg mt-8">No results found. Try a different search!</p>;
  }

  if (songs.length > 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {songs.map((song, index) => (
          <MusicCard key={song.title + index} song={song} index={index} />
        ))}
      </div>
    );
  }

  return null;
};

export default ResultsDisplay;
