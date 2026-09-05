import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, Image as ImageIcon, Youtube, Instagram } from 'lucide-react';
import { GalleryModalData } from '../types';
import { 
  extractYouTubeId, 
  extractInstagramInfo, 
  getInstagramEmbedUrl, 
  getMediaType, 
  getMediaThumbnail,
  isVerticalMedia
} from '../utils/photoStorage';

interface ImageGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: GalleryModalData | null;
}

export const ImageGalleryModal: React.FC<ImageGalleryModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  useEffect(() => {
    if (data) {
      setCurrentIndex(data.initialIndex || 0);
      setIsZoomed(false);
    }
  }, [data]);

  const handlePrev = useCallback(() => {
    if (!data || data.images.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? data.images.length - 1 : prev - 1));
  }, [data]);

  const handleNext = useCallback(() => {
    if (!data || data.images.length === 0) return;
    setCurrentIndex((prev) => (prev === data.images.length - 1 ? 0 : prev + 1));
  }, [data]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  if (!isOpen || !data || data.images.length === 0) return null;

  const currentMediaUrl = data.images[currentIndex] || data.images[0];
  const mediaType = getMediaType(currentMediaUrl);
  const isVertical = isVerticalMedia(currentMediaUrl);
  const ytId = extractYouTubeId(currentMediaUrl);
  const instaEmbedUrl = getInstagramEmbedUrl(currentMediaUrl);
  const instaInfo = extractInstagramInfo(currentMediaUrl);
  const totalImages = data.images.length;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 backdrop-blur-md text-white select-none animate-fadeIn font-sans">
      {/* Top Bar */}
      <div className="w-full px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between border-b border-white/10 bg-slate-950/80 z-20">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="p-2 bg-[#002B5B] rounded-lg text-amber-400 shrink-0">
            {mediaType === 'youtube' ? (
              <Youtube className="w-5 h-5 text-red-500" />
            ) : mediaType === 'instagram' ? (
              <Instagram className="w-5 h-5 text-pink-500" />
            ) : (
              <ImageIcon className="w-5 h-5 text-amber-400" />
            )}
          </div>
          <div className="truncate">
            <h3 className="font-bold text-sm sm:text-base text-white tracking-wide truncate uppercase flex items-center gap-2">
              <span>{data.title}</span>
              {mediaType === 'youtube' && (
                <span className="text-[10px] bg-red-600 text-white font-mono font-bold px-2 py-0.5 rounded">
                  YOUTUBE {isVertical ? 'SHORTS (9:16)' : 'VIDEO'}
                </span>
              )}
              {mediaType === 'instagram' && (
                <span className="text-[10px] bg-pink-600 text-white font-mono font-bold px-2 py-0.5 rounded">
                  INSTAGRAM {instaInfo?.type === 'reel' ? 'REEL' : 'POST'}
                </span>
              )}
            </h3>
            {data.subtitle && (
              <p className="text-xs text-slate-400 truncate font-mono">
                {data.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs font-bold bg-white/10 px-3 py-1.5 rounded-full text-amber-400 border border-amber-400/20">
            {currentIndex + 1} / {totalImages}
          </span>

          {mediaType === 'image' && (
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors hidden sm:flex items-center gap-1 text-xs font-mono"
              title={isZoomed ? "Reset View" : "Zoom Image"}
            >
              {isZoomed ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          )}

          <button
            onClick={onClose}
            className="p-2 bg-red-600/80 hover:bg-red-600 text-white rounded-lg transition-colors shadow-lg"
            title="Close (Esc)"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative flex-1 w-full flex items-center justify-center p-2 sm:p-6 overflow-hidden">
        {/* Navigation Arrows */}
        {totalImages > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 z-20 p-3 sm:p-4 bg-slate-900/80 hover:bg-[#FF5F1F] text-white rounded-full transition-all border border-white/20 shadow-2xl hover:scale-110 active:scale-95 group"
              aria-label="Previous Item"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 z-20 p-3 sm:p-4 bg-slate-900/80 hover:bg-[#FF5F1F] text-white rounded-full transition-all border border-white/20 shadow-2xl hover:scale-110 active:scale-95 group"
              aria-label="Next Item"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </>
        )}

        {/* Display Frame */}
        {mediaType === 'youtube' && ytId ? (
          <div className={`px-2 z-10 ${isVertical ? 'w-full max-w-sm aspect-[9/16] h-[75vh]' : 'w-full max-w-4xl aspect-video'}`}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`}
              title={`${data.title} - Video ${currentIndex + 1}`}
              className="w-full h-full rounded-xl shadow-2xl border-2 border-white/10 bg-slate-950"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : mediaType === 'instagram' && instaEmbedUrl ? (
          <div className="w-full max-w-md h-[75vh] aspect-[9/16] px-2 z-10 flex items-center justify-center bg-slate-900 rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl">
            <iframe
              src={instaEmbedUrl}
              title={`${data.title} - Instagram ${currentIndex + 1}`}
              className="w-full h-full border-0 min-h-[450px]"
              allowTransparency={true}
              allowFullScreen
            />
          </div>
        ) : (
          <div 
            className={`relative max-w-full max-h-full flex items-center justify-center transition-all duration-300 ${
              isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
            }`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <img
              src={currentMediaUrl}
              alt={`${data.title} - Photo ${currentIndex + 1}`}
              className="max-h-[70vh] sm:max-h-[78vh] max-w-[92vw] sm:max-w-[85vw] object-contain rounded-xl shadow-2xl border-2 border-white/10 bg-slate-950"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>

      {/* Thumbnails Footer Strip */}
      <div className="w-full px-4 py-3 bg-slate-950/90 border-t border-white/10 z-20 flex flex-col items-center gap-2">
        {totalImages > 1 ? (
          <div className="flex items-center gap-3 overflow-x-auto max-w-full py-1 px-2 no-scrollbar">
            {data.images.map((imgUrl, idx) => {
              const mType = getMediaType(imgUrl);
              const thumbSrc = getMediaThumbnail(imgUrl);

              return (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`relative w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden shrink-0 transition-all border-2 ${
                    currentIndex === idx
                      ? 'border-[#FF5F1F] scale-105 shadow-lg shadow-[#FF5F1F]/20 ring-2 ring-[#FF5F1F]/40'
                      : 'border-white/20 opacity-60 hover:opacity-100 hover:border-white/50'
                  }`}
                >
                  {mType === 'instagram' ? (
                    <div className="w-full h-full bg-gradient-to-tr from-purple-700 to-pink-600 flex items-center justify-center text-white">
                      <Instagram className="w-5 h-5" />
                    </div>
                  ) : (
                    <img
                      src={thumbSrc}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {mType === 'youtube' && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Youtube className="w-5 h-5 text-red-500 fill-current" />
                    </div>
                  )}

                  {currentIndex === idx && (
                    <div className="absolute inset-0 bg-[#FF5F1F]/10 pointer-events-none" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs font-mono text-slate-400">
            {mediaType === 'youtube' ? 'YouTube Player' : mediaType === 'instagram' ? 'Instagram Embedded Post' : 'Full view mode • Click photo to toggle zoom'}
          </p>
        )}
      </div>
    </div>
  );
};
