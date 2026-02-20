export interface Content {
  id: number;
  title: string;
  description: string;
  thumbnail_url: string;
  type: 'Movie' | 'Series';
  views: number;
  rating: number;
}

export interface SearchResponse {
  results: Content[];
  type: 'exact' | 'fallback' | 'empty' | 'none';
}
