import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, ZoomIn, Camera, Image as ImageIcon, Play, Youtube, Instagram, Maximize2 } from 'lucide-react';
import { PhotoManagerModal } from './PhotoManagerModal';
import { 
  getCustomGallery, 
  saveCustomGallery, 
  resetCustomGallery, 
  extractYouTubeId, 
  extractInstagramInfo, 
  getInstagramEmbedUrl, 
  getMediaType, 
  getMediaThumbnail,
  isVerticalMedia
} from '../utils/photoStorage';

interface PhotoCardCarouselProps {
  itemId: string;
  itemTitle: string;
  itemSubtitle?: string;
  defaultImages: string[];
  badgeText?: string;
  aspectRatioClass?: string;
  onOpenGallery?: (galleryData: { title: string; subtitle?: string; images: string[]; initialIndex: number }) => void;
}

export const PhotoCardCarousel: React.FC<PhotoCardCarouselProps> = ({
  itemId,
  itemTitle,
  itemSubtitle,
  defaultImages,
  badgeText = 'WORKSHOP MEDIA',
  aspectRatioClass = 'aspect-[4/3] sm:aspect-[16/10]',
  onOpenGallery,
}) => {
  const [images, setImages] = useState<string[]>(() => getCustomGallery(itemId, defaultImages));
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isManagerOpen, setIsManagerOpen] = useState<boolean>(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);

  // Vertical Mode state (9:16 portrait format)
  const [isVerticalMode, setIsVerticalMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(`dinesh_vertical_mode_${itemId}`);
      if (saved !== null) return saved === 'true';
    } catch (e) {}
    const initial = defaultImages[0] || '';
    return isVerticalMedia(initial);
  });

  const currentMediaUrl = images[currentIndex] || images[0] || defaultImages[0];
  const mediaType = getMediaType(currentMediaUrl);
  const isVideo = mediaType === 'youtube' || mediaType === 'instagram';
  const ytId = extractYouTubeId(currentMediaUrl);
  const instaInfo = extractInstagramInfo(currentMediaUrl);
  const instaEmbedUrl = getInstagramEmbedUrl(currentMediaUrl);
  const currentThumb = getMediaThumbnail(currentMediaUrl);

  useEffect(() => {
    if (currentIndex >= images.length) {
      setCurrentIndex(Math.max(0, images.length - 1));
    }
    setIsPlayingVideo(false);

    // Auto switch to vertical mode if current item is a short / reel
    if (isVerticalMedia(currentMediaUrl)) {
      setIsVerticalMode(true);
    }
  }, [images, currentIndex, currentMediaUrl]);

  const handleToggleVerticalMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsVerticalMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(`dinesh_vertical_mode_${itemId}`, String(next));
      } catch (err) {}
      return next;
    });
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleUpdateImages = (newImages: string[]) => {
    setImages(newImages);
    saveCustomGallery(itemId, newImages);
  };

  const handleResetImages = () => {
    setImages(defaultImages);
    resetCustomGallery(itemId);
    setCurrentIndex(0);
  };

  const handleMediaCardClick = () => {
    if (isVideo) {
      // Direct click plays video immediately
      setIsPlayingVideo(true);
    } else if (onOpenGallery) {
      // Photos open lightbox
      onOpenGallery({
        title: itemTitle,
        subtitle: itemSubtitle,
        images: images,
        initialIndex: currentIndex,
      });
    }
  };

  return (
    <div className="space-y-2 font-sans">
      {/* Main Media Container */}
      <div 
        onClick={handleMediaCardClick}
        className={`relative overflow-hidden bg-slate-950 border-2 border-slate-300 dark:border-slate-800 rounded-xl group/carousel shadow-lg cursor-pointer transition-all duration-300 ${
          isVerticalMode 
            ? 'aspect-[9/16] max-h-[580px] w-full max-w-[360px] mx-auto shadow-2xl ring-2 ring-pink-500/20' 
            : aspectRatioClass
        }`}
      >
        {/* Active Embed Player */}
        {mediaType === 'youtube' && isPlayingVideo && ytId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`}
            title={`${itemTitle} YouTube Video`}
            className="w-full h-full border-0 relative z-20"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : mediaType === 'instagram' && isPlayingVideo && instaEmbedUrl ? (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center overflow-hidden relative z-20">
            <iframe
              src={instaEmbedUrl}
              title={`${itemTitle} Instagram Post`}
              className="w-full h-full border-0 min-h-[350px]"
              allowTransparency={true}
              allowFullScreen
            />
          </div>
        ) : (
          /* Poster / Cover View */
          <>
            {mediaType === 'instagram' ? (
              <div className="w-full h-full bg-gradient-to-tr from-amber-500 via-rose-600 to-purple-800 flex flex-col items-center justify-center p-4 text-white text-center group/insta">
                <div className="p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/20 mb-3 group-hover/insta:scale-110 transition-transform">
                  <Instagram className="w-10 h-10 text-pink-300" />
                </div>
                <span className="font-extrabold text-sm uppercase tracking-wider bg-black/50 px-3 py-1 rounded-full border border-white/20">
                  Play Instagram {instaInfo?.type === 'reel' ? 'Reel' : 'Post'}
                </span>
                <span className="text-[11px] font-mono text-pink-200 mt-1">
                  Click to play inline
                </span>
              </div>
            ) : (
              <img
                src={currentThumb}
                alt={`${itemTitle} media ${currentIndex + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover/carousel:scale-105"
                referrerPolicy="no-referrer"
              />
            )}

            {/* Play Button for YouTube */}
            {mediaType === 'youtube' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover/carousel:bg-black/40 transition-colors pointer-events-none z-10">
                <div className="px-3 py-1.5 sm:px-4 sm:py-2 bg-red-600 group-hover/carousel:bg-red-700 text-white rounded-lg shadow-lg transition-transform transform group-hover/carousel:scale-105 flex items-center justify-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider border border-white/40">
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                  <span>PLAY VIDEO</span>
                </div>
              </div>
            )}

            {/* Hover overlay for Photos only */}
            {!isVideo && (
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 text-white font-mono text-xs font-bold uppercase tracking-wider pointer-events-none z-10">
                <div className="p-2.5 rounded-full bg-[#FF5F1F] text-white shadow-lg">
                  <ZoomIn className="w-5 h-5" />
                </div>
                <span className="bg-black/80 px-2.5 py-1 rounded text-[11px] border border-white/20">
                  Click to Expand ({images.length} Items)
                </span>
              </div>
            )}
          </>
        )}

        {/* Top Left Badges */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5 z-30 pointer-events-none">
          {mediaType === 'youtube' ? (
            <span className="bg-red-600 text-white px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded shadow flex items-center gap-1">
              <Youtube className="w-3.5 h-3.5" />
              <span>YOUTUBE</span>
            </span>
          ) : mediaType === 'instagram' ? (
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded shadow flex items-center gap-1">
              <Instagram className="w-3.5 h-3.5" />
              <span>INSTAGRAM</span>
            </span>
          ) : (
            <span className="bg-[#FF5F1F] text-white px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded shadow">
              {badgeText}
            </span>
          )}

          <span className="bg-black/70 text-white backdrop-blur-sm px-2 py-0.5 text-[10px] font-mono font-bold rounded flex items-center gap-1 shadow">
            <Camera className="w-3 h-3 text-[#FF5F1F]" />
            <span>{currentIndex + 1} / {images.length}</span>
          </span>
        </div>

        {/* Top Right Action Controls: Fullscreen / Lightbox + Add Media */}
        <div className="absolute top-2 right-2 z-30 flex items-center gap-1.5">
          {isVideo && onOpenGallery && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenGallery({
                  title: itemTitle,
                  subtitle: itemSubtitle,
                  images: images,
                  initialIndex: currentIndex,
                });
              }}
              className="bg-slate-900/90 hover:bg-slate-800 text-white backdrop-blur-md p-1.5 rounded shadow transition-colors border border-white/20"
              title="Open video in Fullscreen Lightbox"
            >
              <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsManagerOpen(true);
            }}
            className="bg-slate-900/90 hover:bg-[#FF5F1F] text-white backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase flex items-center gap-1 shadow transition-colors border border-white/20"
            title="Add YouTube, Instagram, or Photos to this card"
          >
            <Plus className="w-3.5 h-3.5 text-[#FF5F1F] group-hover:text-white" />
            <span>+ Add Media</span>
          </button>
        </div>

        {/* Previous / Next Arrows */}
        {images.length > 1 && !isPlayingVideo && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/70 hover:bg-[#FF5F1F] text-white rounded-full transition-colors z-30 shadow-lg border border-white/20"
              title="Previous Item"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-black/70 hover:bg-[#FF5F1F] text-white rounded-full transition-colors z-30 shadow-lg border border-white/20"
              title="Next Item"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      <div className="flex items-center justify-between gap-1.5 pt-1 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
          {images.map((imgUrl, idx) => {
            const mType = getMediaType(imgUrl);
            const thumbSrc = getMediaThumbnail(imgUrl);

            return (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setIsPlayingVideo(true); // Direct click on thumb also starts playing if video
                }}
                className={`relative w-11 h-9 rounded overflow-hidden shrink-0 border-2 transition-all ${
                  idx === currentIndex
                    ? 'border-[#FF5F1F] scale-105 shadow-md ring-1 ring-[#FF5F1F]/50'
                    : 'border-slate-300 opacity-60 hover:opacity-100'
                }`}
              >
                {mType === 'instagram' ? (
                  <div className="w-full h-full bg-gradient-to-tr from-purple-700 to-pink-600 flex items-center justify-center text-white">
                    <Instagram className="w-4 h-4" />
                  </div>
                ) : (
                  <img
                    src={thumbSrc}
                    alt={`Thumb ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}

                {mType === 'youtube' && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="w-3 h-3 text-red-500 fill-current" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setIsManagerOpen(true)}
          className="px-2 py-1 bg-slate-200 hover:bg-[#FF5F1F] text-slate-700 hover:text-white rounded text-[10px] font-mono font-bold uppercase shrink-0 transition-colors flex items-center gap-1"
          title="Manage gallery media"
        >
          <ImageIcon className="w-3 h-3" />
          <span>Manage</span>
        </button>
      </div>

      {/* Photo / Media Manager Modal */}
      <PhotoManagerModal
        isOpen={isManagerOpen}
        onClose={() => setIsManagerOpen(false)}
        itemId={itemId}
        itemTitle={itemTitle}
        images={images}
        defaultImages={defaultImages}
        onUpdateImages={handleUpdateImages}
        onResetImages={handleResetImages}
      />
    </div>
  );
};
