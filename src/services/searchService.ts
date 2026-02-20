import { Content, SearchResponse } from '../types';
import { MOCK_CONTENT, CONTENT_TAGS } from '../data/content';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getPopularContent(): Promise<Content[]> {
  await delay(300); // Simulate API latency
  // Return top 8 by views
  return [...MOCK_CONTENT]
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);
}

export async function searchContent(query: string): Promise<SearchResponse> {
  await delay(400); // Simulate API latency
  
  if (!query || query.trim().length === 0) {
    return { results: [], type: 'empty' };
  }

  const searchTerm = query.toLowerCase().trim();
  
  // 1. Exact/Partial Match on Title, Description, or Tags
  const exactMatches = MOCK_CONTENT.filter(item => {
    const titleMatch = item.title.toLowerCase().includes(searchTerm);
    const descMatch = item.description.toLowerCase().includes(searchTerm);
    const tags = CONTENT_TAGS[item.id] || [];
    const tagMatch = tags.some(tag => tag.toLowerCase().includes(searchTerm));
    
    return titleMatch || descMatch || tagMatch;
  });

  if (exactMatches.length > 0) {
    return { results: exactMatches, type: 'exact' };
  }

  // 2. Fallback "More Like This" Logic
  const words = searchTerm.split(/\s+/).filter(w => w.length > 2);
  
  if (words.length === 0) {
    return { results: [], type: 'none' };
  }

  // Find items that match ANY of the words in their tags
  const fallbackMatches = MOCK_CONTENT.filter(item => {
    const tags = CONTENT_TAGS[item.id] || [];
    return tags.some(tag => 
      words.some(word => tag.toLowerCase().includes(word))
    );
  });

  // Sort fallback matches by views
  const sortedFallback = fallbackMatches
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  if (sortedFallback.length > 0) {
    return { results: sortedFallback, type: 'fallback' };
  }

  return { results: [], type: 'none' };
}
