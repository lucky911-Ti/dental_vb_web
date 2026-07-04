import React, { useState } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { GALLERY } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'clinic' | 'treatment' | 'equipment' | 'smiles'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items
  const filteredGallery = activeFilter === 'all' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeFilter);

  const filters: { label: string; value: 'all' | 'clinic' | 'treatment' | 'equipment' | 'smiles' }[] = [
    { label: 'All Photos', value: 'all' },
    { label: 'Clinic Lounge', value: 'clinic' },
    { label: 'Treatment Rooms', value: 'treatment' },
    { label: 'Sterilized Equip.', value: 'equipment' },
    { label: 'Happy Smiles', value: 'smiles' }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === 0 ? filteredGallery.length - 1 : prev - 1;
      });
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === filteredGallery.length - 1 ? 0 : prev + 1;
      });
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-1.5 bg-brand-blue/10 px-3 py-1 rounded-full text-xs font-mono text-brand-blue font-bold mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>CLINIC PANORAMA</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See Our Sanitized Spaces
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base leading-relaxed">
            Take a virtual tour of our clinical lounges, advanced operatory rooms, and ultra-safe German sterilization equipment. Cleanliness is our greatest credential.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 justify-start md:justify-center mb-8">
          {filters.map((f) => (
            <button
              key={f.value}
              id={`gallery-filter-${f.value}`}
              onClick={() => setActiveFilter(f.value)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                activeFilter === f.value
                  ? 'bg-brand-blue text-white shadow-xs'
                  : 'bg-white border border-slate-200/60 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
              style={{ minHeight: '40px' }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid (Beautiful organic responsive masonry) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => setLightboxIndex(idx)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-brand-blue/20 shadow-2xs hover:shadow-lg transition-all duration-300 cursor-pointer relative aspect-4/3"
            >
              {/* Image */}
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover Overlay with text details */}
              <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-brand-blue mb-1">
                  {item.category === 'clinic' ? 'Lounge & Interior' : item.category === 'treatment' ? 'Operatory Room' : item.category === 'equipment' ? 'Sterilization' : 'Smile Gallery'}
                </span>
                <h4 className="font-display font-bold text-white text-base leading-snug">
                  {item.title}
                </h4>
                <span className="mt-3 text-xs text-brand-teal font-semibold flex items-center gap-1.5 self-start bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
                  <Eye className="w-3.5 h-3.5" />
                  View HD Zoom
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Overlay */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div className="fixed inset-0 z-50 bg-slate-950/95 flex flex-col items-center justify-center p-4 select-none">
            {/* Close Lightbox */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors z-50"
              aria-label="Close photo"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left controller */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image display */}
            <div className="max-w-4xl w-full max-h-[75vh] flex flex-col items-center justify-center p-2">
              <img
                src={filteredGallery[lightboxIndex].imageUrl}
                alt={filteredGallery[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] object-contain rounded-2xl border border-white/5 shadow-2xl"
              />
              <div className="text-center mt-4">
                <span className="text-[10px] font-mono text-brand-blue uppercase tracking-widest font-bold block mb-1">
                  Photo {lightboxIndex + 1} of {filteredGallery.length} • {filteredGallery[lightboxIndex].category.toUpperCase()}
                </span>
                <h4 className="font-display font-bold text-white text-base md:text-lg">
                  {filteredGallery[lightboxIndex].title}
                </h4>
              </div>
            </div>

            {/* Right controller */}
            <button
              onClick={handleNext}
              className="absolute right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
