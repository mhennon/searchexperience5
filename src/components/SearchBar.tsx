import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading?: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [inputValue, setInputValue] = useState('');

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, onSearch]);

  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <Search className={`h-5 w-5 ${isLoading ? 'text-indigo-400 animate-pulse' : 'text-zinc-400'}`} />
      </div>
      <input
        type="text"
        className="block w-full rounded-2xl border border-white/10 bg-zinc-900/50 py-4 pl-12 pr-12 text-white placeholder:text-zinc-500 focus:border-indigo-500/50 focus:bg-zinc-900 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
        placeholder="Search for movies, shows, genres..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        autoFocus
      />
      {isLoading && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-4">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent"></div>
        </div>
      )}
    </div>
  );
}
