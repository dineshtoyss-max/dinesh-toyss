import React, { useState, useEffect } from 'react';
import { HERO_DATA } from '../data/portfolioData';
import dineshHeroImg from '../assets/images/dinesh_van_de_graaff_1786100021453.jpg';
import heroMakerLabImg from '../assets/images/hero_maker_lab_1786010013742.jpg';
import classroomStemImg from '../assets/images/classroom_stem_workshop_1786010049682.jpg';
import cadDesignImg from '../assets/images/cad_design_service_1786178204721.jpg';
import rapidProtoImg from '../assets/images/rapid_prototyping_service_1786178216553.jpg';
import filamentImg from '../assets/images/filament_supplies_1786178229753.jpg';
import rdPrinterImg from '../assets/images/rd_printer_experiment_1786010060507.jpg';
import toyboxGearImg from '../assets/images/toybox_gear_bot_1786010025477.jpg';
import toyboxRoverImg from '../assets/images/toybox_kinetic_rover_1786010038576.jpg';
import { 
  Wrench, Box, GraduationCap, Cpu, ArrowRight, Printer, Layers, Sparkles, 
  PhoneCall, Calendar, ChevronLeft, ChevronRight, Camera, Upload, Play, 
  Pause, RotateCcw, X, Plus, Check, Image as ImageIcon, ZoomIn, Maximize2 
} from 'lucide-react';
import { GalleryModalData } from '../types';

interface HeroProps {
  isBlueprintMode: boolean;
  onSelectSection: (sectionId: string) => void;
  onOpenSlicerModal: () => void;
  onOpenContact?: () => void;
  onOpenGallery?: (data: GalleryModalData) => void;
}

interface SlideImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  isCustom?: boolean;
}

const DEFAULT_HERO_IMAGES: SlideImage[] = [
  { id: '1', src: dineshHeroImg, alt: "Dinesh Toyss - Science Exhibit", title: "Van de Graaff Science Exhibit" },
  { id: '2', src: heroMakerLabImg, alt: "3D Printing Lab", title: "3D Printing & Maker Workshop Lab" },
  { id: '3', src: classroomStemImg, alt: "Classroom STEM Workshop", title: "Hands-on STEM Classroom Workshop" },
  { id: '4', src: cadDesignImg, alt: "3D CAD Design Service", title: "Parametric 3D CAD Design & Engineering" },
  { id: '5', src: rapidProtoImg, alt: "Rapid Prototyping", title: "Rapid Functional Product Prototyping" },
  { id: '6', src: rdPrinterImg, alt: "R&D 3D Printing Experiments", title: "Custom 3D Printer Hardware R&D" },
  { id: '7', src: toyboxGearImg, alt: "Gear Bot STEM Toy", title: "Kinematic Gear Bot STEM Toy" },
  { id: '8', src: toyboxRoverImg, alt: "Kinetic Rover Project", title: "Kinetic Rover STEM Toybox" },
  { id: '9', src: filamentImg, alt: "3D Printing Filament", title: "Specialized 3D Printing Filament & Supplies" },
];

export const Hero: React.FC<HeroProps> = ({
  isBlueprintMode,
  onSelectSection,
  onOpenSlicerModal,
  onOpenContact,
  onOpenGallery,
}) => {
  // Load custom images from localStorage if present
  const [images, setImages] = useState<SlideImage[]>(() => {
    try {
      const saved = localStorage.getItem('dinesh_custom_hero_images');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error("Failed to load custom hero images", e);
    }
    return DEFAULT_HERO_IMAGES;
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slideSpeed, setSlideSpeed] = useState(4000); // 4s
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [customTitleInput, setCustomTitleInput] = useState('');

  // Auto slide timer
  useEffect(() => {
    if (!isPlaying || images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, slideSpeed);
    return () => clearInterval(timer);
  }, [isPlaying, images.length, slideSpeed]);

  // Save custom images to localStorage safely
  const updateImagesList = (newImages: SlideImage[]) => {
    setImages(newImages);
    try {
      localStorage.setItem('dinesh_custom_hero_images', JSON.stringify(newImages));
    } catch (e) {
      console.warn("localStorage quota exceeded, attempting compressed backup:", e);
      try {
        // Fallback: prune oversized custom base64 strings if quota exceeded
        const optimized = newImages.map(img => {
          if (img.isCustom && img.src.length > 300000) {
            // Keep in state but don't blow up localStorage
            return img;
          }
          return img;
        });
        const storageSafe = optimized.filter(img => !img.isCustom || img.src.length <= 300000);
        localStorage.setItem('dinesh_custom_hero_images', JSON.stringify(storageSafe));
      } catch (innerError) {
        console.warn("Could not persist custom hero images to localStorage:", innerError);
      }
    }
  };

  const handleNext = () => {
    if (images.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    if (images.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  // Helper to compress uploaded images to prevent localStorage QuotaExceededError
  const compressImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 1200;
        const maxHeight = 900;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.75));
        } else {
          resolve(base64Str);
        }
      };
      img.onerror = () => resolve(base64Str);
      img.src = base64Str;
    });
  };

  // Upload local photo file
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const rawBase64 = event.target?.result as string;
      if (rawBase64) {
        const compressedBase64 = await compressImage(rawBase64);
        const newImage: SlideImage = {
          id: Date.now().toString(),
          src: compressedBase64,
          alt: file.name,
          title: customTitleInput.trim() || file.name.replace(/\.[^/.]+$/, ""),
          isCustom: true
        };
        const updated = [...images, newImage];
        updateImagesList(updated);
        setCurrentSlide(updated.length - 1);
        setCustomTitleInput('');
      }
    };
    reader.readAsDataURL(file);
  };

  // Add URL Photo
  const handleAddUrlPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrlInput.trim()) return;

    const newImage: SlideImage = {
      id: Date.now().toString(),
      src: customUrlInput.trim(),
      alt: customTitleInput.trim() || "Custom Photo",
      title: customTitleInput.trim() || "Custom Hero Photo",
      isCustom: true
    };
    const updated = [...images, newImage];
    updateImagesList(updated);
    setCurrentSlide(updated.length - 1);
    setCustomUrlInput('');
    setCustomTitleInput('');
  };

  // Remove photo
  const handleRemovePhoto = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (images.length <= 1) {
      alert("At least one photo is required for the hero banner.");
      return;
    }
    const updated = images.filter((img) => img.id !== id);
    updateImagesList(updated);
    if (currentSlide >= updated.length) {
      setCurrentSlide(0);
    }
  };

  // Reset to default gallery photos
  const handleResetPhotos = () => {
    updateImagesList(DEFAULT_HERO_IMAGES);
    setCurrentSlide(0);
  };

  const activeImage = images[currentSlide] || images[0] || DEFAULT_HERO_IMAGES[0];

  return (
    <section id="hero" className="relative bg-slate-100">
      {/* Main Full-Width Hero Banner Container with Animated Background Slideshow */}
      <div className="relative min-h-[540px] sm:min-h-[600px] flex items-center justify-start overflow-hidden bg-slate-900">
        
        {/* Scrolling Background Photos with Smooth Transitions */}
        <div className="absolute inset-0 z-0">
          {images.map((image, index) => (
            <div
              key={image.id || index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className={`w-full h-full object-cover object-right md:object-center transition-transform duration-[6000ms] ease-out ${
                  index === currentSlide ? 'scale-105' : 'scale-100'
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
          ))}

          {/* Dark gradient scrim for maximum legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent z-15"></div>

          {/* Quick Photo Control Overlay Bar - Top Right */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-30 flex items-center gap-2">
            {onOpenGallery && (
              <button
                onClick={() => {
                  onOpenGallery({
                    title: activeImage?.title || "Dinesh Toyss Portfolio Gallery",
                    subtitle: "Hero Showcase & Science Exhibits",
                    images: images.map(img => img.src)
                  });
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-[#FF5F1F] text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/20 hover:border-[#FF5F1F] transition-all shadow-lg flex items-center gap-1.5 group"
                title="Open Lightbox Gallery"
              >
                <Maximize2 className="w-4 h-4 text-[#FF5F1F] group-hover:text-white transition-colors" />
                <span>Gallery View</span>
              </button>
            )}

            <button
              onClick={() => setIsPhotoModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-[#f39c12] text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/20 hover:border-[#f39c12] transition-all shadow-lg flex items-center gap-2 group"
              title="Change or Upload Background Photos"
            >
              <Camera className="w-4 h-4 text-[#f39c12] group-hover:text-white transition-colors" />
              <span>Change Photo ({images.length})</span>
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white backdrop-blur-md border border-white/20 transition-all shadow-lg"
              title={isPlaying ? "Pause auto slide" : "Play auto slide"}
            >
              {isPlaying ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>

          {/* Bottom Interactive Thumbnail Selector & Slide Controls */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 z-20 flex flex-col md:flex-row items-end md:items-center justify-between gap-3">
            
            {/* Slide Title Tag */}
            <div className="bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-white text-xs font-semibold flex items-center gap-2 shadow-lg max-w-md truncate">
              <span className="w-2 h-2 rounded-full bg-[#f39c12] animate-pulse"></span>
              <span className="text-[#f39c12] font-mono font-bold">{currentSlide + 1}/{images.length}</span>
              <span className="truncate text-slate-200">{activeImage?.title}</span>
            </div>

            {/* Thumbnail Navigation Bar & Arrows */}
            <div className="flex items-center space-x-2 bg-black/60 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-2xl max-w-full overflow-x-auto">
              <button
                onClick={handlePrev}
                className="p-1.5 text-white hover:text-[#f39c12] hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Scrollable Mini Thumbnails */}
              <div className="flex items-center space-x-2 overflow-x-auto max-w-[280px] sm:max-w-[420px] py-1 px-1">
                {images.map((img, index) => (
                  <button
                    key={img.id || index}
                    onClick={() => {
                      setCurrentSlide(index);
                      setIsPlaying(false);
                    }}
                    className={`relative w-12 h-10 sm:w-14 sm:h-10 rounded-lg overflow-hidden flex-shrink-0 transition-all duration-300 border-2 ${
                      index === currentSlide
                        ? 'border-[#f39c12] scale-105 shadow-md shadow-[#f39c12]/30 ring-2 ring-[#f39c12]/40'
                        : 'border-white/30 opacity-60 hover:opacity-100 hover:border-white'
                    }`}
                    title={img.title}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <button
                onClick={handleNext}
                className="p-1.5 text-white hover:text-[#f39c12] hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pb-36 w-full">
          <div className="max-w-4xl lg:max-w-5xl space-y-6">
            
            {/* Transparent Banner Box with High Contrast Accent Line */}
            <div className="bg-transparent p-5 sm:p-6 md:p-8 text-white rounded-xl border-l-8 border-[#f39c12] w-full">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                3D DESIGNING • 3D PRINTING • PRODUCT DESIGNING • RAPID PROTOTYPING • STEM ACTIVITIES • HANDS-ON LEARNING
              </h1>
              <p className="mt-3 text-xs sm:text-sm font-extrabold tracking-wider text-[#f39c12] uppercase font-mono drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                INNOVATIVE STEM TOYS, PROTOTYPING & HANDS-ON LEARNING KITS
              </p>
              <p className="mt-4 text-xs sm:text-sm md:text-base text-slate-100 font-medium leading-relaxed max-w-3xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                Empowering educators, students, and makers across India with custom 3D CAD designing, 3D printing, 
                rapid prototyping services, product designing, and interactive hands-on STEM activity exhibits.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* PHOTO MANAGER & CHANGE MODAL */}
      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 text-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#f39c12]/20 text-[#f39c12]">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white uppercase tracking-wider">Change Hero Background Photos</h3>
                  <p className="text-xs text-slate-400">Select active photo, upload custom images, or add photo URLs</p>
                </div>
              </div>
              <button 
                onClick={() => setIsPhotoModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              
              {/* Add / Upload Section */}
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f39c12] flex items-center gap-2">
                  <Plus className="w-4 h-4" /> Add New Custom Photo
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* File Upload Option */}
                  <div className="flex flex-col justify-between p-4 rounded-xl border-2 border-dashed border-slate-600 hover:border-[#f39c12] bg-slate-900/50 text-center transition-colors group cursor-pointer relative">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    />
                    <div className="space-y-2 flex flex-col items-center justify-center py-2">
                      <Upload className="w-8 h-8 text-[#f39c12] group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-slate-200">Upload Photo from PC / Phone</span>
                      <span className="text-[10px] text-slate-400">JPG, PNG, WEBP supported</span>
                    </div>
                  </div>

                  {/* URL Input Form */}
                  <form onSubmit={handleAddUrlPhoto} className="flex flex-col space-y-3 justify-between">
                    <div>
                      <label className="text-[11px] font-semibold text-slate-300 block mb-1">Image Web Link (URL)</label>
                      <input 
                        type="url" 
                        placeholder="https://example.com/photo.jpg" 
                        value={customUrlInput}
                        onChange={(e) => setCustomUrlInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#f39c12]"
                      />
                    </div>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Photo Title (optional)" 
                        value={customTitleInput}
                        onChange={(e) => setCustomTitleInput(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#f39c12]"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={!customUrlInput.trim()}
                      className="w-full py-2 bg-[#f39c12] hover:bg-amber-500 disabled:opacity-50 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-colors"
                    >
                      Add Photo URL
                    </button>
                  </form>
                </div>
              </div>

              {/* Photo Gallery Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#f39c12]" /> Available Hero Gallery ({images.length} Photos)
                  </h4>
                  <button 
                    onClick={handleResetPhotos}
                    className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset to Original Photos
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img, index) => (
                    <div 
                      key={img.id || index}
                      onClick={() => {
                        setCurrentSlide(index);
                        setIsPhotoModalOpen(false);
                      }}
                      className={`relative group rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                        index === currentSlide 
                          ? 'border-[#f39c12] ring-2 ring-[#f39c12]/50 shadow-lg' 
                          : 'border-slate-700 hover:border-slate-400 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-video w-full overflow-hidden bg-slate-950">
                        <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>

                      <div className="p-2 bg-slate-950/90 text-left">
                        <p className="text-[11px] font-semibold truncate text-slate-200">{img.title}</p>
                      </div>

                      {/* Active Tag */}
                      {index === currentSlide && (
                        <div className="absolute top-2 left-2 bg-[#f39c12] text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                          <Check className="w-3 h-3" /> ACTIVE
                        </div>
                      )}

                      {/* Delete Button */}
                      <button 
                        onClick={(e) => handleRemovePhoto(img.id, e)}
                        className="absolute top-2 right-2 p-1.5 bg-red-600/90 hover:bg-red-700 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slide Settings */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span>Slideshow Speed:</span>
                  <select 
                    value={slideSpeed} 
                    onChange={(e) => setSlideSpeed(Number(e.target.value))}
                    className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                  >
                    <option value={3000}>Fast (3 sec)</option>
                    <option value={4000}>Medium (4 sec)</option>
                    <option value={6000}>Slow (6 sec)</option>
                    <option value={10000}>Very Slow (10 sec)</option>
                  </select>
                </div>

                <button 
                  onClick={() => setIsPhotoModalOpen(false)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Done
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Floating 4-Card Grid Overlapping Hero Banner */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* CARD 1: 3D Designing & Prototyping */}
          <div 
            onClick={() => onSelectSection('services')}
            className="bg-white/95 backdrop-blur-md border border-slate-200/80 hover:border-[#f39c12] rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between cursor-pointer"
          >
            {/* Top Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f39c12] via-amber-400 to-[#002B5B] group-hover:h-2 transition-all"></div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/20 text-[#f39c12] flex items-center justify-center font-bold border border-amber-300/40 group-hover:scale-110 group-hover:rotate-3 group-hover:from-[#f39c12] group-hover:to-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Box className="w-6 h-6 transition-colors" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#f39c12] bg-slate-100 group-hover:bg-amber-50 px-2.5 py-1 rounded-full transition-colors border border-transparent group-hover:border-amber-200">
                  #01 CAD
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black uppercase text-[#002B5B] tracking-tight group-hover:text-slate-900 transition-colors">
                  3D DESIGN & PROTOTYPING
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-medium">
                  Professional 3D parametric CAD modeling, kinematic gear trains, snap-fit mechanics, and functional prototyping for educational tools.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 2: Projects */}
          <div 
            onClick={() => onSelectSection('projects')}
            className="bg-white/95 backdrop-blur-md border border-slate-200/80 hover:border-[#f39c12] rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between cursor-pointer"
          >
            {/* Top Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f39c12] via-amber-400 to-[#002B5B] group-hover:h-2 transition-all"></div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/20 text-[#f39c12] flex items-center justify-center font-bold border border-amber-300/40 group-hover:scale-110 group-hover:rotate-3 group-hover:from-[#f39c12] group-hover:to-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Cpu className="w-6 h-6 transition-colors" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#f39c12] bg-slate-100 group-hover:bg-amber-50 px-2.5 py-1 rounded-full transition-colors border border-transparent group-hover:border-amber-200">
                  #02 PROJECTS
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black uppercase text-[#002B5B] tracking-tight group-hover:text-slate-900 transition-colors">
                  PROJECTS
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-medium">
                  Interactive STEM science exhibits, motorized DIY mechanical kits, teacher workshops, and hands-on learning models.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 3: STEM Workshops & Training */}
          <div 
            onClick={() => onSelectSection('classroom')}
            className="bg-white/95 backdrop-blur-md border border-slate-200/80 hover:border-[#f39c12] rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between cursor-pointer"
          >
            {/* Top Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f39c12] via-amber-400 to-[#002B5B] group-hover:h-2 transition-all"></div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/20 text-[#f39c12] flex items-center justify-center font-bold border border-amber-300/40 group-hover:scale-110 group-hover:rotate-3 group-hover:from-[#f39c12] group-hover:to-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <GraduationCap className="w-6 h-6 transition-colors" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#f39c12] bg-slate-100 group-hover:bg-amber-50 px-2.5 py-1 rounded-full transition-colors border border-transparent group-hover:border-amber-200">
                  #03 STEM
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black uppercase text-[#002B5B] tracking-tight group-hover:text-slate-900 transition-colors">
                  STEM WORKSHOPS & TRAINING
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-medium">
                  Hands-on workshops for students, teacher pedagogy training, and interactive science & math exhibit setups for schools.
                </p>
              </div>
            </div>
          </div>

          {/* CARD 4: 3D Printers, Filament & Toys */}
          <div 
            onClick={() => onSelectSection('services')}
            className="bg-white/95 backdrop-blur-md border border-slate-200/80 hover:border-[#f39c12] rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between cursor-pointer"
          >
            {/* Top Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f39c12] via-amber-400 to-[#002B5B] group-hover:h-2 transition-all"></div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/20 text-[#f39c12] flex items-center justify-center font-bold border border-amber-300/40 group-hover:scale-110 group-hover:rotate-3 group-hover:from-[#f39c12] group-hover:to-amber-500 group-hover:text-white transition-all duration-300 shadow-sm">
                  <Printer className="w-6 h-6 transition-colors" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-[#f39c12] bg-slate-100 group-hover:bg-amber-50 px-2.5 py-1 rounded-full transition-colors border border-transparent group-hover:border-amber-200">
                  #04 FABRICATION
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black uppercase text-[#002B5B] tracking-tight group-hover:text-slate-900 transition-colors">
                  FILAMENT, PRINTERS & TOYS
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed font-medium">
                  High-grade PLA/PETG filaments, desktop 3D printers, custom mechanical STEM toys, and interactive math puzzles.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Action Contact Button placed right below the 4 cards */}
        <div className="mt-8 flex justify-center sm:justify-start">
          <button
            onClick={onOpenContact}
            className="px-8 py-4 text-sm sm:text-base font-black uppercase tracking-wider bg-gradient-to-r from-[#f39c12] to-amber-500 hover:from-[#e08e0b] hover:to-amber-600 text-slate-950 shadow-xl hover:shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 rounded-xl flex items-center gap-3 active:scale-95 group border border-amber-300/50"
          >
            <Calendar className="w-5 h-5 text-slate-950 group-hover:rotate-12 transition-transform" />
            <span>INQUIRE / CONTACT</span>
            <ArrowRight className="w-5 h-5 text-slate-950 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};


