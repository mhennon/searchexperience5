import { Content } from '../types';
import { motion } from 'motion/react';
import { Star, Eye } from 'lucide-react';

interface ContentCardProps {
  content: Content;
  onClick: (content: Content) => void;
}

export function ContentCard({ content, onClick }: ContentCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(content)}
      className="group relative cursor-pointer overflow-hidden rounded-xl bg-zinc-900 shadow-md transition-all hover:shadow-xl hover:shadow-indigo-500/20"
    >
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={content.thumbnail_url}
          alt={content.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="mb-1 flex items-center gap-2 text-xs font-medium text-indigo-400">
          <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 backdrop-blur-sm">
            {content.type}
          </span>
          <div className="flex items-center gap-1 text-zinc-400">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span>{content.rating}</span>
          </div>
        </div>
        
        <h3 className="mb-1 line-clamp-1 text-lg font-bold text-white group-hover:text-indigo-300">
          {content.title}
        </h3>
        
        <p className="line-clamp-2 text-xs text-zinc-400 group-hover:text-zinc-300">
          {content.description}
        </p>

        <div className="mt-3 flex items-center gap-1 text-xs text-zinc-500">
          <Eye className="h-3 w-3" />
          <span>{content.views.toLocaleString()} views</span>
        </div>
      </div>
    </motion.div>
  );
}
