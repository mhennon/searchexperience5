/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { ContentGrid } from './components/ContentGrid';
import { Content, SearchResponse } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Plus, ThumbsUp } from 'lucide-react';
import { getPopularContent, searchContent } from './services/searchService';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Content[]>([]);
  const [popular, setPopular] = useState<Content[]>([]);
  const [searchType, setSearchType] = useState<SearchResponse['type']>('empty');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);

  // Fetch popular content on mount
  useEffect(() => {
    getPopularContent()
      .then((data) => setPopular(data))
      .catch((err) => console.error('Failed to fetch popular content:', err));
  }, []);

  // Handle search
  const handleSearch = useCallback(async (searchQuery: string) => {
    setQuery(searchQuery);
    
    if (!searchQuery.trim()) {
      setResults([]);
      setSearchType('empty');
      return;
    }

    setIsLoading(true);
    try {
      const data = await searchContent(searchQuery);
      setResults(data.results);
      setSearchType(data.type);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
      setSearchType('none');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
      {/* Header / Search Bar Area */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 md:px-8">
          <h1 className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent tracking-tighter">
            StreamSearch
          </h1>
          <div className="w-full max-w-2xl">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <AnimatePresence mode="wait">
          {searchType === 'empty' && (
            <motion.div
              key="popular"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContentGrid 
                title="Popular Searches" 
                subtitle="Trending now on the platform"
                items={popular} 
                onSelect={setSelectedContent}
              />
            </motion.div>
          )}

          {searchType === 'exact' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContentGrid 
                title={`Results for "${query}"`} 
                items={results} 
                onSelect={setSelectedContent}
              />
            </motion.div>
          )}

          {searchType === 'fallback' && (
            <motion.div
              key="fallback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-amber-200">
                <p>We couldn't find exact matches for "{query}", but here are some similar titles you might like.</p>
              </div>
              <ContentGrid 
                title="More Like This" 
                items={results} 
                onSelect={setSelectedContent}
              />
            </motion.div>
          )}

          {searchType === 'none' && (
            <motion.div
              key="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="mb-4 rounded-full bg-zinc-900 p-6">
                <span className="text-4xl">🤔</span>
              </div>
              <h3 className="text-xl font-semibold text-white">No results found</h3>
              <p className="mt-2 text-zinc-400">Try adjusting your search terms or check for typos.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedContent && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedContent(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`card-${selectedContent.id}`}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl ring-1 ring-white/10"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <button
                onClick={() => setSelectedContent(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white/70 backdrop-blur-md transition-colors hover:bg-black/70 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[2/3] md:aspect-auto">
                  <img
                    src={selectedContent.thumbnail_url}
                    alt={selectedContent.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent md:hidden" />
                </div>
                
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="rounded-md bg-indigo-500/20 px-2.5 py-1 text-sm font-medium text-indigo-400">
                      {selectedContent.type}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-amber-400">
                      ★ {selectedContent.rating}
                    </span>
                    <span className="text-sm text-zinc-500">
                      {selectedContent.views.toLocaleString()} views
                    </span>
                  </div>
                  
                  <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                    {selectedContent.title}
                  </h2>
                  
                  <p className="mb-8 text-lg leading-relaxed text-zinc-300">
                    {selectedContent.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-black transition-transform hover:scale-105 active:scale-95">
                      <Play className="h-5 w-5 fill-current" />
                      Play Now
                    </button>
                    <button className="flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                      <Plus className="h-5 w-5" />
                      My List
                    </button>
                    <button className="flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
                      <ThumbsUp className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

