import React, { useState, useRef } from 'react';
import { GoodsItem } from '../types';
import { X, Upload, Plus, Trash2, Package, Sparkles, Check, Image as ImageIcon, DollarSign } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: GoodsItem) => void;
}

const PRESET_BADGES = [
  '3D MATERIALS',
  'STEM TOYS & KITS',
  'ELECTRONICS',
  'HARDWARE',
  'CUSTOM PRODUCT',
  'NEW ARRIVAL',
  'BESTSELLER'
];

const DEFAULT_IMAGE_PLACEHOLDER = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800';

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct
}) => {
  const [title, setTitle] = useState('');
  const [badge, setBadge] = useState('STEM TOYS & KITS');
  const [customBadge, setCustomBadge] = useState('');
  const [price, setPrice] = useState('₹499');
  const [availability, setAvailability] = useState('In Stock & Ready');
  const [shortDesc, setShortDesc] = useState('');
  const [specs, setSpecs] = useState<string[]>([
    'High precision components with smooth assembly',
    'Includes step-by-step instruction guide',
    'Tested for durability and STEM learning'
  ]);
  const [newSpecInput, setNewSpecInput] = useState('');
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

  const handleAddSpec = () => {
    if (newSpecInput.trim()) {
      setSpecs(prev => [...prev, newSpecInput.trim()]);
      setNewSpecInput('');
    }
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs(prev => prev.filter((_, idx) => idx !== index));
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
      setError('Please enter a product title / name.');
      return;
    }
    if (!shortDesc.trim()) {
      setError('Please enter a short description for the product.');
      return;
    }

    const selectedBadge = customBadge.trim() || badge;

    const newProduct: GoodsItem = {
      id: `goods-custom-${Date.now()}`,
      title: title.trim(),
      category: 'Goods & Supplies',
      badge: selectedBadge.toUpperCase(),
      iconName: 'Package',
      shortDesc: shortDesc.trim(),
      specifications: specs.length > 0 ? specs : ['High durability & premium finish'],
      availability: availability.trim() || 'In Stock',
      price: price.trim() || 'Contact for Price',
      image: mainImage,
      galleryImages: galleryImages.length > 0 ? [mainImage, ...galleryImages] : [mainImage]
    };

    onAddProduct(newProduct);
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setBadge('STEM TOYS & KITS');
    setCustomBadge('');
    setPrice('₹499');
    setAvailability('In Stock & Ready');
    setShortDesc('');
    setSpecs([
      'High precision components with smooth assembly',
      'Includes step-by-step instruction guide',
      'Tested for durability and STEM learning'
    ]);
    setNewSpecInput('');
    setMainImage(DEFAULT_IMAGE_PLACEHOLDER);
    setGalleryImages([]);
    setImageUrlInput('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-3xl max-h-[92vh] bg-white dark:bg-slate-900 border-2 border-[#002B5B] rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#002B5B] text-white flex items-center justify-between border-b-2 border-[#f39c12]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#f39c12] text-black rounded-lg">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base uppercase tracking-tight">
                Add New Product / Item
              </h3>
              <span className="text-[11px] font-mono text-cyan-200 uppercase tracking-wider">
                नया प्रोडक्ट जोड़ें // DND TECHBOX & DINESH TOYSS
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {error && (
            <div className="p-3 bg-red-100 dark:bg-red-950/60 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 rounded-lg font-mono text-xs">
              {error}
            </div>
          )}

          {/* Title & Badge */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <span>Product Name / Title *</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setError(''); }}
                placeholder="e.g. DIY Hydraulic Arm Kit / Silk Dual-Color Filament"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
                Badge / Tag
              </label>
              <div className="flex gap-2">
                <select
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="flex-1 px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
                >
                  {PRESET_BADGES.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                  <option value="CUSTOM">Custom Tag...</option>
                </select>
                {badge === 'CUSTOM' && (
                  <input
                    type="text"
                    value={customBadge}
                    onChange={(e) => setCustomBadge(e.target.value)}
                    placeholder="Enter tag"
                    className="w-32 px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Price & Availability */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-[#f39c12]" />
                <span>Price / Cost</span>
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. ₹499 / ₹1,200 / Quote on Request"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
                Stock / Availability
              </label>
              <input
                type="text"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                placeholder="e.g. In Stock & Ready / Made to Order"
                className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
              Short Description / Summary *
            </label>
            <textarea
              value={shortDesc}
              onChange={(e) => { setShortDesc(e.target.value); setError(''); }}
              placeholder="Describe the product, what is included, who it is for, and key mechanical or educational benefits..."
              rows={2}
              className="w-full px-3 py-2 border-2 border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:border-[#f39c12] focus:outline-none text-slate-900 dark:text-white font-medium"
              required
            />
          </div>

          {/* Specifications */}
          <div className="space-y-2">
            <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300">
              Product Specifications & Key Features
            </label>
            <div className="space-y-1.5">
              {specs.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-[#f39c12] font-bold font-mono">•</span>
                  <input
                    type="text"
                    value={spec}
                    onChange={(e) => {
                      const updated = [...specs];
                      updated[index] = e.target.value;
                      setSpecs(updated);
                    }}
                    className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(index)}
                    className="p-1.5 text-slate-400 hover:text-red-500 rounded"
                    title="Remove spec"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newSpecInput}
                onChange={(e) => setNewSpecInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSpec(); } }}
                placeholder="+ Add another specification bullet point..."
                className="flex-1 px-3 py-1.5 border border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <button
                type="button"
                onClick={handleAddSpec}
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold rounded uppercase flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Photo & Media Upload */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="font-bold text-xs font-mono uppercase text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-[#f39c12]" />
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
                className="px-3.5 py-2 bg-[#002B5B] hover:bg-[#003875] text-white text-xs font-mono font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
              >
                <Upload className="w-3.5 h-3.5 text-[#f39c12]" />
                <span>Upload Cover Photo</span>
              </button>

              <button
                type="button"
                onClick={() => galleryFileInputRef.current?.click()}
                className="px-3.5 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-mono font-bold uppercase rounded-lg flex items-center gap-1.5 transition-all"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-500" />
                <span>+ Add Extra Photos</span>
              </button>
            </div>

            {/* URL input fallback */}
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
                className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white font-mono text-xs font-bold rounded uppercase"
              >
                Attach URL
              </button>
            </div>

            {/* Thumbnail Preview strip */}
            <div className="flex items-center gap-3 overflow-x-auto p-2 bg-slate-100 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700">
              {/* Main Cover */}
              <div className="relative group shrink-0 w-24 h-20 rounded border-2 border-[#f39c12] overflow-hidden bg-slate-900">
                <img
                  src={mainImage}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-0 left-0 right-0 bg-[#f39c12] text-black font-mono text-[9px] font-black text-center uppercase">
                  Cover Photo
                </span>
              </div>

              {/* Additional Photos */}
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
                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-80 hover:opacity-100 transition-opacity"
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
            Dinesh Toyss Catalogue System
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-[#f39c12] hover:bg-[#e08e0b] text-black font-mono text-xs font-black uppercase tracking-wider rounded-xl shadow-lg hover:shadow-orange-500/20 active:scale-95 flex items-center gap-2 transition-all"
            >
              <Check className="w-4 h-4 text-black" />
              <span>Save & Publish Product</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
