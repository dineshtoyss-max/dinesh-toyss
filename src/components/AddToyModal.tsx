import React, { useState, useRef } from 'react';
import { ToyItem } from '../types';
import { X, Upload, Plus, Trash2, Box, Check, Image as ImageIcon, DollarSign, Sparkles } from 'lucide-react';

interface AddToyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToy: (toy: ToyItem) => void;
}

const DEFAULT_IMAGE_PLACEHOLDER = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800';

export const AddToyModal: React.FC<AddToyModalProps> = ({
  isOpen,
  onClose,
  onAddToy
}) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('Rs. 699.00');
  const [originalPrice, setOriginalPrice] = useState('Rs. 1,299.00');
  const [isOnSale, setIsOnSale] = useState(true);
  const [isSoldOut, setIsSoldOut] = useState(false);
  const [discountPercentage, setDiscountPercentage] = useState('46% OFF');
  const [subtitle, setSubtitle] = useState('STEM Learning Toy & Kit');
  const [ageRange, setAgeRange] = useState('Ages 4-12');
  const [tagline, setTagline] = useState('Build • Learn • Play • Innovate.');
  const [description, setDescription] = useState('');
  const [material, setMaterial] = useState('Eco-ABS / Wooden MDF');
  const [stemSubjects, setStemSubjects] = useState<string[]>(['Mechanical Learning', 'STEM Skills', 'Motor & Electronics']);
  const [newSubjectInput, setNewSubjectInput] = useState('');
  const [features, setFeatures] = useState<string[]>([
    'Mechanical Learning: Understand linkages, gear motion, and walking mechanisms.',
    'STEM Skills: Strengthen problem solving, spatial creativity, and logical thinking.',
    'Motor & Electronics: Hands-on experience with DC motors, batteries, and switches.'
  ]);
  const [newFeatureInput, setNewFeatureInput] = useState('');
  const [mainImage, setMainImage] = useState<string>(DEFAULT_IMAGE_PLACEHOLDER);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const galleryFileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleMainFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setMainImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setGalleryImages(prev => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleAddSubject = () => {
    if (newSubjectInput.trim()) {
      setStemSubjects(prev => [...prev, newSubjectInput.trim()]);
      setNewSubjectInput('');
    }
  };

  const handleRemoveSubject = (index: number) => {
    setStemSubjects(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleAddFeature = () => {
    if (newFeatureInput.trim()) {
      setFeatures(prev => [...prev, newFeatureInput.trim()]);
      setNewFeatureInput('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      if (mainImage === DEFAULT_IMAGE_PLACEHOLDER) {
        setMainImage(imageUrlInput.trim());
      } else {
        setGalleryImages(prev => [...prev, imageUrlInput.trim()]);
      }
      setImageUrlInput('');
    }
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a product / toy name.');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a short product description.');
      return;
    }

    const newToy: ToyItem = {
      id: `toy-custom-${Date.now()}`,
      title: title.trim(),
      category: 'Toy Box',
      price: price.trim() || 'Rs. 699.00',
      originalPrice: originalPrice.trim() || undefined,
      isOnSale: isOnSale,
      isSoldOut: isSoldOut,
      discountPercentage: discountPercentage.trim() || undefined,
      subtitle: subtitle.trim() || 'DND TECHBOX DIY Kit',
      tagline: tagline.trim() || 'Build • Learn • Play • Innovate.',
      ageRange: ageRange.trim() || 'Ages 4-12',
      stemSubject: stemSubjects.length > 0 ? stemSubjects : ['STEM Learning', 'Mechanics'],
      ngssStandard: 'MS-ETS1-2 (Engineering Design) & MS-PS3-5 (Energy Transfer)',
      image: mainImage,
      galleryImages: galleryImages.length > 0 ? [mainImage, ...galleryImages] : [mainImage],
      printTimeHours: 3.5,
      filamentGramWeight: 120,
      material: material.trim() || 'Eco-ABS / MDF',
      layerHeightMm: 0.16,
      infillPercent: 20,
      assemblyPartsCount: 15,
      description: description.trim(),
      keyFeatures: features.length > 0 ? features : ['Hands-on assembly', 'STEM learning kit'],
      stemLearningGoals: [
        'Understand kinetic motion and mechanical linkages.',
        'Hands-on motor circuit connection and troubleshooting.',
        'Develop creative engineering confidence.'
      ],
      assemblyInstructions: [
        'Step 1: Check all components in the kit package.',
        'Step 2: Assemble the mechanical chassis and linkages.',
        'Step 3: Connect the DC motor and power switch.',
        'Step 4: Power up and test your working DIY project!'
      ],
      cadSpecs: {
        dimensions: '150 x 120 x 130 mm',
        clearanceTolerances: '0.25 mm precision clearance',
        softwareUsed: 'Fusion 360 & Laser Vector CAD',
        recommendedNozzle: '0.4 mm Brass Nozzle / Laser Cut Parts'
      }
    };

    onAddToy(newToy);
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setPrice('Rs. 699.00');
    setOriginalPrice('Rs. 1,299.00');
    setIsOnSale(true);
    setIsSoldOut(false);
    setDiscountPercentage('46% OFF');
    setSubtitle('STEM Learning Toy & Kit');
    setAgeRange('Ages 4-12');
    setTagline('Build • Learn • Play • Innovate.');
    setDescription('');
    setMaterial('Eco-ABS / MDF');
    setStemSubjects(['Mechanical Learning', 'STEM Skills', 'Motor & Electronics']);
    setNewSubjectInput('');
    setFeatures([
      'Mechanical Learning: Understand linkages, gear motion, and walking mechanisms.',
      'STEM Skills: Strengthen problem solving, spatial creativity, and logical thinking.',
      'Motor & Electronics: Hands-on experience with DC motors, batteries, and switches.'
    ]);
    setNewFeatureInput('');
    setMainImage(DEFAULT_IMAGE_PLACEHOLDER);
    setGalleryImages([]);
    setImageUrlInput('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-white dark:bg-slate-900 border-2 border-[#002B5B] rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#002B5B] text-white flex items-center justify-between border-b-2 border-[#FF5F1F]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#FF5F1F] text-white rounded-lg shadow">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base uppercase tracking-tight">
                Add New Product to Shop // The Toy Box
              </h3>
              <span className="text-[11px] font-mono text-cyan-200 uppercase tracking-wider">
                दुकान में नया प्रोडक्ट जोड़ें // DINESH TOYSS & DND TECHBOX
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-xs sm:text-sm">
          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg font-mono text-xs">
              {error}
            </div>
          )}

          {/* Product Name & Pricing with Sale & Strikethrough options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-3 space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <span>Product / Toy Name *</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setError(''); }}
                placeholder="e.g. 1:24 Scale Remote Control Racing Car / 2-in-1 Pinball Game"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#FF5F1F]" />
                <span>Sale / Display Price *</span>
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. Rs. 719.00 / From Rs. 809.00"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <span className="line-through text-slate-400">Original Price</span>
              </label>
              <input
                type="text"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                placeholder="e.g. Rs. 1,499.00"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <span>Sale Tag & Status</span>
              </label>
              <div className="flex items-center gap-3 pt-1">
                <label className="flex items-center gap-1.5 text-xs font-mono cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isOnSale}
                    onChange={(e) => setIsOnSale(e.target.checked)}
                    className="w-4 h-4 text-[#FF5F1F] rounded accent-[#FF5F1F]"
                  />
                  <span className="font-bold text-red-500 bg-red-50 dark:bg-red-950 px-1.5 py-0.5 rounded border border-red-200">
                    🔥 Sale
                  </span>
                </label>
                <label className="flex items-center gap-1.5 text-xs font-mono cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSoldOut}
                    onChange={(e) => setIsSoldOut(e.target.checked)}
                    className="w-4 h-4 text-slate-600 rounded accent-slate-600"
                  />
                  <span className="font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded border border-slate-300">
                    Sold Out
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Subtitle & Age Range */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
                Subtitle / Brand Line
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. DND TECHBOX DIY Educational Kit"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
                Target Age Range & Material
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={ageRange}
                  onChange={(e) => setAgeRange(e.target.value)}
                  placeholder="e.g. Ages 8+"
                  className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
                />
                <input
                  type="text"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  placeholder="e.g. Eco-MDF / PLA"
                  className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
              Product Description / विवरण *
            </label>
            <textarea
              value={description}
              onChange={(e) => { setDescription(e.target.value); setError(''); }}
              placeholder="Describe what the kit is, how children learn from it, and what is included in the box..."
              rows={3}
              className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#FF5F1F] focus:outline-none text-slate-900 dark:text-white font-medium"
              required
            />
          </div>

          {/* STEM Subjects / Tags */}
          <div className="space-y-2">
            <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
              STEM Learning Subjects / Categories
            </label>
            <div className="flex flex-wrap gap-2">
              {stemSubjects.map((sub, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-100 dark:bg-orange-950/60 text-[#FF5F1F] border border-orange-200 dark:border-orange-900 font-mono text-xs font-bold rounded"
                >
                  <span>{sub}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSubject(sIdx)}
                    className="hover:text-red-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newSubjectInput}
                onChange={(e) => setNewSubjectInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSubject(); } }}
                placeholder="+ Add STEM subject (e.g. Robotics, Physics)..."
                className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <button
                type="button"
                onClick={handleAddSubject}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold rounded uppercase cursor-pointer"
              >
                Add Tag
              </button>
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-2">
            <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
              Key Features & Learning Highlights
            </label>
            <div className="space-y-1.5">
              {features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-center gap-2">
                  <span className="text-[#FF5F1F] font-bold font-mono">•</span>
                  <input
                    type="text"
                    value={feat}
                    onChange={(e) => {
                      const updated = [...features];
                      updated[fIdx] = e.target.value;
                      setFeatures(updated);
                    }}
                    className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(fIdx)}
                    className="p-1.5 text-slate-400 hover:text-red-500 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newFeatureInput}
                onChange={(e) => setNewFeatureInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddFeature(); } }}
                placeholder="+ Add another feature highlight..."
                className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold rounded uppercase cursor-pointer"
              >
                Add Feature
              </button>
            </div>
          </div>

          {/* Product Photos & Upload */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#FF5F1F]" />
                <span>Product Photos / Gallery</span>
              </label>
              <span className="text-[11px] font-mono text-slate-500">
                Upload from device or paste image URL
              </span>
            </div>

            {/* Hidden file inputs */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleMainFileUpload}
              accept="image/*"
              className="hidden"
            />
            <input
              type="file"
              ref={galleryFileInputRef}
              onChange={handleGalleryFileUpload}
              accept="image/*"
              multiple
              className="hidden"
            />

            {/* Upload Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-2 bg-[#002B5B] hover:bg-[#003875] text-white text-xs font-mono font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#FF5F1F]" />
                <span>Upload Cover Photo</span>
              </button>

              <button
                type="button"
                onClick={() => galleryFileInputRef.current?.click()}
                className="px-3.5 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-mono font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-500" />
                <span>+ Add Extra Photos</span>
              </button>
            </div>

            {/* URL input */}
            <div className="flex gap-2">
              <input
                type="url"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste direct image URL (https://...)"
                className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white font-mono text-xs font-bold rounded uppercase cursor-pointer"
              >
                Attach URL
              </button>
            </div>

            {/* Thumbnail Preview strip */}
            <div className="flex items-center gap-3 overflow-x-auto p-2 bg-slate-100 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="relative group shrink-0 w-24 h-20 rounded border-2 border-[#FF5F1F] overflow-hidden bg-slate-900">
                <img
                  src={mainImage}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-0 left-0 right-0 bg-[#FF5F1F] text-white font-mono text-[9px] font-black text-center uppercase">
                  Cover Photo
                </span>
              </div>

              {galleryImages.map((img, gIdx) => (
                <div key={gIdx} className="relative group shrink-0 w-20 h-20 rounded border border-slate-300 dark:border-slate-600 overflow-hidden bg-slate-900">
                  <img
                    src={img}
                    alt={`Gallery ${gIdx}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveGalleryImage(gIdx)}
                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                    title="Remove this photo"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t-2 border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-500">
            Dinesh Toyss Shop Management
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-[#FF5F1F] hover:bg-[#e04e00] text-white font-mono text-xs font-black uppercase tracking-wider rounded-xl shadow-lg hover:shadow-orange-500/20 active:scale-95 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Check className="w-4 h-4 text-white" />
              <span>Save & Publish to Shop</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
