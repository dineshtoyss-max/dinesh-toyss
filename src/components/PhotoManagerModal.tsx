import React, { useState, useRef } from 'react';
import { X, Upload, Link as LinkIcon, Trash2, Plus, RefreshCw, Check, Image as ImageIcon, Camera, Youtube, Instagram, Video } from 'lucide-react';
import { 
  isYouTubeUrl, 
  extractYouTubeId, 
  isInstagramUrl, 
  extractInstagramInfo, 
  getMediaType, 
  getMediaThumbnail 
} from '../utils/photoStorage';

interface PhotoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string;
  itemTitle: string;
  images: string[];
  defaultImages: string[];
  onUpdateImages: (newImages: string[]) => void;
  onResetImages: () => void;
}

export const PhotoManagerModal: React.FC<PhotoManagerModalProps> = ({
  isOpen,
  onClose,
  itemId,
  itemTitle,
  images,
  defaultImages,
  onUpdateImages,
  onResetImages,
}) => {
  const [urlInput, setUrlInput] = useState<string>('');
  const [videoInput, setVideoInput] = useState<string>('');
  const [urlError, setUrlError] = useState<string>('');
  const [videoError, setVideoError] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const newImageUrls: string[] = [];
    let processedCount = 0;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) {
        showToast('Please upload image files only.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          newImageUrls.push(e.target.result as string);
        }
        processedCount++;
        if (processedCount === files.length) {
          const updated = [...images, ...newImageUrls];
          onUpdateImages(updated);
          showToast(`Successfully added ${newImageUrls.length} photo(s)!`);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    const input = urlInput.trim();

    // Smart check if user pasted video link in general URL box
    if (isYouTubeUrl(input)) {
      const updated = [...images, input];
      onUpdateImages(updated);
      setUrlInput('');
      setUrlError('');
      showToast('YouTube video added!');
      return;
    }

    if (isInstagramUrl(input)) {
      const updated = [...images, input];
      onUpdateImages(updated);
      setUrlInput('');
      setUrlError('');
      showToast('Instagram link added!');
      return;
    }

    if (!input.startsWith('http://') && !input.startsWith('https://') && !input.startsWith('data:image/')) {
      setUrlError('Please enter a valid HTTP/HTTPS image URL');
      return;
    }

    setUrlError('');
    const updated = [...images, input];
    onUpdateImages(updated);
    setUrlInput('');
    showToast('Image URL added!');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoInput.trim()) return;

    const input = videoInput.trim();

    const isYt = isYouTubeUrl(input);
    const isInsta = isInstagramUrl(input);

    if (!isYt && !isInsta) {
      setVideoError('Please enter a valid YouTube or Instagram link (e.g. youtube.com/watch... or instagram.com/reel/...)');
      return;
    }

    setVideoError('');
    const updated = [...images, input];
    onUpdateImages(updated);
    setVideoInput('');
    showToast(isYt ? 'YouTube Video added!' : 'Instagram Reel / Post added!');
  };

  const handleDeleteImage = (indexToDelete: number) => {
    if (images.length <= 1) {
      showToast('A card must have at least 1 photo or video.');
      return;
    }
    const updated = images.filter((_, idx) => idx !== indexToDelete);
    onUpdateImages(updated);
    showToast('Item removed.');
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm font-sans animate-fadeIn">
      <div className="bg-slate-900 border-2 border-[#FF5F1F] rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden text-white shadow-2xl">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#FF5F1F] rounded-lg text-white font-bold">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-white uppercase tracking-tight flex items-center gap-2">
                <span>Manage Gallery Photos & Videos</span>
              </h3>
              <p className="text-xs text-slate-400 font-mono truncate max-w-md">
                {itemTitle} • ({images.length} media items)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {toastMessage && (
            <div className="p-3 bg-[#FF5F1F]/20 border border-[#FF5F1F] rounded-lg text-xs font-mono font-bold text-orange-300 flex items-center gap-2 animate-fadeIn">
              <Check className="w-4 h-4 text-[#FF5F1F]" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* Upload / Add Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Local File Upload Box */}
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`p-4 rounded-xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center space-y-2 group ${
                dragActive 
                  ? 'border-[#FF5F1F] bg-[#FF5F1F]/10 scale-[1.01]' 
                  : 'border-slate-700 bg-slate-800/50 hover:border-[#FF5F1F] hover:bg-slate-800'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <div className="p-2.5 bg-slate-700 group-hover:bg-[#FF5F1F] rounded-full text-white transition-colors">
                <Upload className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-bold text-xs uppercase tracking-wider text-slate-200 group-hover:text-white">
                  Upload Device Photos
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  Browse image files
                </span>
              </div>
            </div>

            {/* Paste Image URL Box */}
            <div className="p-3.5 rounded-xl border border-slate-700 bg-slate-800/50 space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 mb-0.5">
                  <LinkIcon className="w-3.5 h-3.5 text-[#FF5F1F]" />
                  <span>Add Photo URL</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">
                  Paste public image link
                </p>
              </div>

              <form onSubmit={handleAddUrl} className="space-y-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="https://.../photo.jpg"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#FF5F1F]"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 bg-[#FF5F1F] hover:bg-orange-600 text-white rounded-lg text-xs font-bold uppercase flex items-center gap-1 transition-colors shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
                {urlError && <p className="text-[10px] text-red-400 font-mono">{urlError}</p>}
              </form>
            </div>

            {/* Add YouTube / Instagram Link Box */}
            <div className="p-3.5 rounded-xl border border-red-900/60 bg-red-950/20 space-y-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400 mb-0.5">
                  <Youtube className="w-4 h-4 text-red-500" />
                  <Instagram className="w-4 h-4 text-pink-500" />
                  <span>YouTube / Instagram</span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono">
                  Paste video, short, or reel link
                </p>
              </div>

              <form onSubmit={handleAddVideo} className="space-y-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="YouTube or Instagram URL"
                    value={videoInput}
                    onChange={(e) => setVideoInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white rounded-lg text-xs font-bold uppercase flex items-center gap-1 transition-colors shrink-0"
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
                {videoError && <p className="text-[10px] text-red-400 font-mono">{videoError}</p>}
              </form>
            </div>

          </div>

          {/* Current Gallery Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#FF5F1F]" />
                <span>Gallery Media ({images.length})</span>
              </h4>

              <button
                type="button"
                onClick={onResetImages}
                className="text-[11px] font-mono text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
                title="Restore default photos"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset to Defaults</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {images.map((itemUrl, index) => {
                const mediaType = getMediaType(itemUrl);
                const thumb = getMediaThumbnail(itemUrl);

                return (
                  <div
                    key={index}
                    className="relative group rounded-lg overflow-hidden border border-slate-700 bg-slate-950 aspect-video sm:aspect-square flex items-center justify-center"
                  >
                    {mediaType === 'instagram' ? (
                      <div className="w-full h-full bg-gradient-to-tr from-purple-800 to-pink-600 flex flex-col items-center justify-center p-2 text-white">
                        <Instagram className="w-8 h-8 mb-1" />
                        <span className="text-[10px] font-mono font-bold uppercase">INSTAGRAM</span>
                      </div>
                    ) : (
                      <img
                        src={thumb}
                        alt={`Media ${index + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    
                    {/* Badge */}
                    {mediaType === 'youtube' ? (
                      <span className="absolute top-1 left-1 bg-red-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow flex items-center gap-1">
                        <Youtube className="w-3 h-3" />
                        <span>YOUTUBE</span>
                      </span>
                    ) : mediaType === 'instagram' ? (
                      <span className="absolute top-1 left-1 bg-pink-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow flex items-center gap-1">
                        <Instagram className="w-3 h-3" />
                        <span>INSTAGRAM</span>
                      </span>
                    ) : index === 0 ? (
                      <span className="absolute top-1 left-1 bg-[#FF5F1F] text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow">
                        COVER PHOTO
                      </span>
                    ) : null}

                    {/* Hover Overlay Controls */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                      <button
                        type="button"
                        onClick={() => handleDeleteImage(index)}
                        className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors shadow"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-400 font-mono">
            Media stored locally in your browser.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#FF5F1F] hover:bg-orange-600 text-white font-bold text-xs uppercase rounded-lg transition-colors shadow"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
