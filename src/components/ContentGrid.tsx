import { Content } from '../types';
import { ContentCard } from './ContentCard';
import { motion } from 'motion/react';

interface ContentGridProps {
  title: string;
  items: Content[];
  subtitle?: string;
  onSelect: (content: Content) => void;
}

export function ContentGrid({ title, items, subtitle, onSelect }: ContentGridProps) {
  if (items.length === 0) return null;

  return (
    <section className="w-full py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 text-zinc-400">{subtitle}</p>}
      </div>
      
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ContentCard content={item} onClick={onSelect} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
