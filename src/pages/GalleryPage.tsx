import React, { useState } from 'react';
import { GALLERY_DATA } from '../data/mockData';
import type { GalleryItem } from '../types';
import { Maximize2, Calendar } from 'lucide-react';

interface GalleryPageProps {
  onSelectPhoto: (item: GalleryItem) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onSelectPhoto }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'medical', label: 'Medical Camps' },
    { id: 'women', label: 'Women Empowerment' },
    { id: 'charity', label: 'Charity Drives' },
    { id: 'youth', label: 'Youth Programs' },
    { id: 'community', label: 'Community Events' },
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Page Header */}
      <section className="rotary-gradient-bg text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="bg-amber-400/20 text-amber-300 font-extrabold text-xs px-3.5 py-1.5 rounded-full border border-amber-400/40 uppercase">
            Visual Storytelling
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Community Photo Gallery</h1>
          <p className="text-sm sm:text-base text-slate-200">
            Moments of service, smiles, and social impact recorded during Rotary Patiala Midtown initiatives.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00246B] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Masonry Image Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => onSelectPhoto(photo)}
              className="group relative h-72 rounded-3xl overflow-hidden shadow-lg border border-slate-200 cursor-pointer bg-slate-900"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover Dark Overlay with Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="bg-amber-400 text-slate-950 font-bold text-[10px] uppercase px-2.5 py-1 rounded-full">
                    {photo.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1 text-white">
                  <span className="text-[11px] text-amber-300 font-semibold flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {photo.date}
                  </span>
                  <h3 className="font-extrabold text-sm sm:text-base leading-snug">{photo.title}</h3>
                  <p className="text-xs text-slate-300 line-clamp-2">{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
