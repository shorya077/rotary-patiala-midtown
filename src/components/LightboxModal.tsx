import React from 'react';
import type { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, Calendar, Tag } from 'lucide-react';

interface LightboxModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, items, onClose, onSelect }) => {
  if (!item) return null;

  const currentIndex = items.findIndex((g) => g.id === item.id);

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIdx]);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % items.length;
    onSelect(items[nextIdx]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in">
      <div className="relative max-w-5xl w-full flex flex-col items-center">
        
        {/* Top Control Bar */}
        <div className="w-full flex items-center justify-between text-white mb-3 px-2">
          <div className="flex items-center gap-3">
            <span className="bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1 rounded-full uppercase flex items-center gap-1">
              <Tag className="w-3 h-3" />
              {item.category}
            </span>
            <span className="text-xs text-slate-300 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              {item.date}
            </span>
          </div>

          <button
            onClick={onClose}
            className="bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Image Container with Nav Controls */}
        <div className="relative w-full max-h-[75vh] flex items-center justify-center bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[75vh] w-auto max-w-full object-contain select-none"
          />

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-950/70 hover:bg-amber-400 hover:text-slate-950 text-white p-3 rounded-full transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-950/70 hover:bg-amber-400 hover:text-slate-950 text-white p-3 rounded-full transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Caption */}
        <div className="w-full text-center mt-4 px-4 space-y-1">
          <h3 className="text-lg font-bold text-white">{item.title}</h3>
          <p className="text-xs text-slate-300 max-w-2xl mx-auto">{item.description}</p>
        </div>

      </div>
    </div>
  );
};
