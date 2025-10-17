
import React, { useState, useEffect, useCallback } from 'react';
import { Theme, Song } from './types';
import { searchMusic } from './services/geminiService';
import ThemeToggle from './components/ThemeToggle';
import SearchBar from './components/SearchBar';
import ResultsDisplay from './components/ResultsDisplay';
import { LogoIcon } from './components/Icons';

export default function App() {
  const [theme, setTheme] = useState<Theme>(Theme.Dark);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.Light) {
      root.classList.remove(Theme.Dark);
    } else {
      root.classList.add(Theme.Dark);
    }
  }, [theme]);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) {
      setError('Please enter a search query.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setSongs([]);

    try {
      const results = await searchMusic(searchQuery);
      setSongs(results);
    } catch (err) {
      setError('Failed to fetch music. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-pink-50 text-slate-800 dark:bg-slate-900 dark:text-slate-200 transition-colors duration-500">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-pink-500 dark:text-fuchsia-500" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              AI Music Scout
            </h1>
          </div>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </header>

        <main className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-600 dark:from-fuchsia-500 dark:to-cyan-400">
              Discover Your Next Obsession
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Describe a vibe, genre, or artist, and our AI will scout the web for music you can download. Try "ambient lo-fi beats" or "80s Russian synth-pop".
            </p>
          </div>

          <SearchBar
            query={searchQuery}
            setQuery={setSearchQuery}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
          
          <div className="mt-12">
            <ResultsDisplay 
              isLoading={isLoading}
              error={error}
              songs={songs}
              hasSearched={hasSearched}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
