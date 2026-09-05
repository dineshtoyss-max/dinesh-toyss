import React, { useState, useRef } from 'react';
import { SERVICES_LIST } from '../data/portfolioData';
import { ServiceItem, GoodsItem, GalleryModalData } from '../types';
import { Wrench, Package, Check, ArrowRight, Sparkles, ZoomIn, Upload, Image as ImageIcon, X, Plus, Trash2, RotateCcw, Undo2 } from 'lucide-react';
import { AddProductModal } from './AddProductModal';
import { getStoredGoods, addGoodsToStorage, deleteGoodsFromStorage, restoreGoodsToStorage, resetGoodsToDefault } from '../utils/productStorage';

interface ServicesGoodsSectionProps {
  isBlueprintMode: boolean;
  onOpenContact: () => void;
  onOpenGallery?: (data: GalleryModalData) => void;
}

export const ServicesGoodsSection: React.FC<ServicesGoodsSectionProps> = ({
  isBlueprintMode,
  onOpenContact,
  onOpenGallery,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'services' | 'goods'>('all');
  
  // Custom uploaded/overridden images state
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  
  // Stored Goods / Products list
  const [goodsList, setGoodsList] = useState<GoodsItem[]>(() => getStoredGoods());
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  // Delete modal & toast states
  const [productToDelete, setProductToDelete] = useState<GoodsItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentlyDeletedProduct, setRecentlyDeletedProduct] = useState<{ product: GoodsItem; index: number } | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  // Lightbox Modal state
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string; subtitle: string } | null>(null);

  // File input refs for uploading photos per item
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingItemId, setUploadingItemId] = useState<string | null>(null);

  const showToast = (message: string) => {
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleTriggerUpload = (itemId: string) => {
    setUploadingItemId(itemId);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && uploadingItemId) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomImages(prev => ({
            ...prev,
            [uploadingItemId]: event.target!.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddNewProduct = (newProduct: GoodsItem) => {
    const updated = addGoodsToStorage(newProduct);
    setGoodsList(updated);
    showToast(`Product "${newProduct.title}" added to catalogue!`);
  };

  const handleOpenDeleteModal = (product: GoodsItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setProductToDelete(product);
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    const index = goodsList.findIndex(g => g.id === productToDelete.id);
    const updated = deleteGoodsFromStorage(productToDelete.id);
    setGoodsList(updated);
    setRecentlyDeletedProduct({ product: productToDelete, index });
    showToast(`Deleted "${productToDelete.title}" from catalogue`);
    setProductToDelete(null);
  };

  const handleUndoDelete = () => {
    if (!recentlyDeletedProduct) return;
    const restored = restoreGoodsToStorage(recentlyDeletedProduct.product, recentlyDeletedProduct.index);
    setGoodsList(restored);
    showToast(`Restored "${recentlyDeletedProduct.product.title}"`);
    setRecentlyDeletedProduct(null);
  };

  const handleResetGoods = () => {
    const restored = resetGoodsToDefault();
    setGoodsList(restored);
    showToast('Reset product catalogue to default.');
  };

  const getItemImage = (id: string, defaultImage: string) => {
    return customImages[id] || defaultImage;
  };

  return (
    <section id="services-goods" className={`py-12 sm:py-16 border-t-2 border-[#002B5B] transition-colors duration-300 ${
      isBlueprintMode 
        ? 'bg-[#001838] text-white' 
        : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Hidden File Input for Image Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 pb-6 border-[#002B5B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#f39c12] uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" />
              <span>DINESH TOYSS // CATALOGUE & SERVICES</span>
            </div>
            <h2 className={`text-3xl sm:text-4xl font-black uppercase tracking-tight ${
              isBlueprintMode ? 'text-white' : 'text-[#002B5B]'
            }`}>
              Services & Products
            </h2>
            <p className={`text-sm sm:text-base mt-2 max-w-2xl font-medium ${
              isBlueprintMode ? 'text-cyan-200' : 'text-slate-600'
            }`}>
              Providing end-to-end 3D CAD design, prototyping, 3D printing services, STEM workshop facilitation, and premium Maker hardware supplies.
            </p>
          </div>

          {/* Action Toolbar & Toggle Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-3.5 py-2 bg-[#f39c12] hover:bg-[#e08e0b] text-black font-mono text-xs font-black uppercase tracking-wider rounded shadow-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title="Add a new product to catalogue"
            >
              <Plus className="w-4 h-4 text-black stroke-[3]" />
              <span>+ Add Product (नया प्रोडक्ट जोड़ें)</span>
            </button>

            {/* Toggle Tabs */}
            <div className="flex items-center gap-1 font-mono text-xs uppercase font-bold">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-2 border-2 transition-all ${
                  activeTab === 'all'
                    ? 'bg-[#002B5B] text-white border-[#002B5B]'
                    : 'bg-white text-slate-800 border-slate-300 hover:border-[#f39c12]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab('services')}
                className={`px-3 py-2 border-2 transition-all ${
                  activeTab === 'services'
                    ? 'bg-[#f39c12] text-white border-[#f39c12]'
                    : 'bg-white text-slate-800 border-slate-300 hover:border-[#f39c12]'
                }`}
              >
                🛠️ Services
              </button>
              <button
                onClick={() => setActiveTab('goods')}
                className={`px-3 py-2 border-2 transition-all ${
                  activeTab === 'goods'
                    ? 'bg-[#002B5B] text-white border-[#002B5B]'
                    : 'bg-white text-slate-800 border-slate-300 hover:border-[#f39c12]'
                }`}
              >
                📦 Products ({goodsList.length})
              </button>
            </div>
          </div>
        </div>

        {/* SERVICES SECTION */}
        {(activeTab === 'all' || activeTab === 'services') && (
          <div className="space-y-6">
            <div className={`flex items-center gap-2 text-lg font-black font-mono uppercase tracking-tight border-l-4 border-[#f39c12] pl-3 ${
              isBlueprintMode ? 'text-white' : 'text-[#002B5B]'
            }`}>
              <Wrench className="w-5 h-5 text-[#f39c12]" />
              <span>Professional Services (3D & STEM)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES_LIST.map((service, index) => {
                const currentImg = getItemImage(service.id, service.image);
                return (
                  <div
                    key={service.id}
                    className={`border-2 border-[#002B5B] p-5 flex flex-col justify-between transition-all hover:shadow-2xl cad-corner-tl ${
                      isBlueprintMode
                        ? 'bg-[#001f42] text-white'
                        : 'bg-white text-slate-900'
                    }`}
                  >
                    <div className="space-y-4">
                      {/* Top Header Badge */}
                      <div className={`flex items-center justify-between border-b pb-3 ${
                        isBlueprintMode ? 'border-cyan-800' : 'border-slate-200'
                      }`}>
                        <span className="px-3 py-1 bg-[#f39c12] text-white font-mono text-[10px] font-black uppercase tracking-wider">
                          {service.badge}
                        </span>
                        <span className={`font-mono text-xs font-bold uppercase ${
                          isBlueprintMode ? 'text-cyan-300' : 'text-slate-600'
                        }`}>
                          SERVICE [0{index + 1}]
                        </span>
                      </div>

                      {/* Photo / Image Banner Section */}
                      <div className="relative group overflow-hidden border-2 border-[#002B5B] bg-slate-900 rounded-sm">
                        <img
                          src={currentImg}
                          alt={service.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-48 sm:h-56 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                        
                        {/* CAD Overlay Tag */}
                        <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 backdrop-blur-md border border-cyan-400/50 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <ImageIcon className="w-3 h-3 text-[#f39c12]" />
                          <span>CAD / WORKSHOP RENDER</span>
                        </div>

                        {/* Interactive Buttons over Image */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                          <button
                            onClick={() => {
                              if (onOpenGallery) {
                                onOpenGallery({
                                  title: service.title,
                                  subtitle: service.badge,
                                  images: service.galleryImages || [currentImg]
                                });
                              } else {
                                setLightboxImage({
                                  url: currentImg,
                                  title: service.title,
                                  subtitle: service.badge
                                });
                              }
                            }}
                            className="px-3 py-1.5 bg-[#002B5B]/90 hover:bg-[#f39c12] text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-lg"
                          >
                            <ZoomIn className="w-3.5 h-3.5 text-[#f39c12] hover:text-white" />
                            <span>Enlarge Gallery</span>
                          </button>

                          <button
                            onClick={() => handleTriggerUpload(service.id)}
                            className="px-2.5 py-1.5 bg-black/80 hover:bg-slate-800 text-white font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors border border-white/20"
                            title="Upload or change photo for this service"
                          >
                            <Upload className="w-3 h-3 text-cyan-400" />
                            <span>Add / Change Photo</span>
                          </button>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <h3 className={`text-xl font-extrabold uppercase ${
                        isBlueprintMode ? 'text-cyan-300' : 'text-[#002B5B]'
                      }`}>
                        {service.title}
                      </h3>

                      <p className={`text-xs sm:text-sm font-medium leading-relaxed ${
                        isBlueprintMode ? 'text-slate-100' : 'text-slate-700'
                      }`}>
                        {service.fullDesc}
                      </p>

                      {/* Capabilities */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[11px] font-mono font-bold text-[#f39c12] uppercase tracking-wider block">
                          KEY CAPABILITIES:
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono">
                          {service.highlights.map((item, idx) => (
                            <li key={idx} className={`flex items-center gap-1.5 ${
                              isBlueprintMode ? 'text-cyan-100' : 'text-slate-800'
                            }`}>
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Deliverables & Action */}
                    <div className={`pt-5 mt-4 border-t flex items-center justify-between gap-2 ${
                      isBlueprintMode ? 'border-cyan-800' : 'border-slate-200'
                    }`}>
                      <div className={`text-[11px] font-mono font-bold uppercase ${
                        isBlueprintMode ? 'text-cyan-300' : 'text-slate-600'
                      }`}>
                        DELIVERABLES: {service.deliverables.join(' • ')}
                      </div>
                      <button
                        onClick={onOpenContact}
                        className="px-4 py-2 bg-[#002B5B] hover:bg-[#f39c12] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors shrink-0"
                      >
                        <span>INQUIRE SERVICE</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* GOODS & PRODUCTS SECTION */}
        {(activeTab === 'all' || activeTab === 'goods') && (
          <div className="space-y-6 pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-l-4 border-[#002B5B] pl-3">
              <div className="flex items-center gap-2 text-lg font-black font-mono uppercase tracking-tight">
                <Package className={`w-5 h-5 ${
                  isBlueprintMode ? 'text-cyan-400' : 'text-[#002B5B]'
                }`} />
                <span className={isBlueprintMode ? 'text-white' : 'text-[#002B5B]'}>
                  Products & Supplies ({goodsList.length} Items)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetGoods}
                  className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold uppercase rounded flex items-center gap-1.5 transition-all"
                  title="Reset to default products"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  onClick={() => setIsAddProductOpen(true)}
                  className="px-3 py-1.5 bg-[#f39c12] hover:bg-[#e08e0b] text-black font-mono text-xs font-bold uppercase rounded flex items-center gap-1.5 transition-all shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 text-black stroke-[3]" />
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            {goodsList.length === 0 ? (
              <div className="p-12 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl space-y-4">
                <div className="inline-flex p-4 rounded-full bg-orange-100 text-[#f39c12]">
                  <Package className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-700 dark:text-slate-300">No Products in Catalogue</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto font-mono">
                  All catalogue items have been removed. You can add a new product or restore the default items.
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={handleResetGoods}
                    className="px-4 py-2 bg-[#002B5B] text-white text-xs font-mono font-bold uppercase rounded shadow flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Restore Default Products</span>
                  </button>
                  <button
                    onClick={() => setIsAddProductOpen(true)}
                    className="px-4 py-2 bg-[#f39c12] text-black text-xs font-mono font-bold uppercase rounded shadow flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Product</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {goodsList.map((goods) => {
                  const currentImg = getItemImage(goods.id, goods.image);
                  return (
                    <div
                      key={goods.id}
                      className={`border-2 border-[#002B5B] p-5 flex flex-col justify-between transition-all hover:shadow-xl group relative ${
                        isBlueprintMode
                          ? 'bg-[#001f42] text-white'
                          : 'bg-white text-slate-900'
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Top Badges */}
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 bg-[#002B5B] text-white font-mono text-[10px] font-black uppercase tracking-wider">
                            {goods.badge}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#f39c12]">
                            {goods.availability}
                          </span>
                        </div>

                        {/* Goods Image View */}
                        <div className="relative group overflow-hidden border border-[#002B5B] bg-slate-900 rounded-sm">
                          <img
                            src={currentImg}
                            alt={goods.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-36 object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                          
                          <div className="absolute bottom-2 right-2 flex items-center gap-1">
                            <button
                              onClick={() => {
                                if (onOpenGallery) {
                                  onOpenGallery({
                                    title: goods.title,
                                    subtitle: goods.badge,
                                    images: goods.galleryImages || [currentImg]
                                  });
                                } else {
                                  setLightboxImage({
                                    url: currentImg,
                                    title: goods.title,
                                    subtitle: goods.badge
                                  });
                                }
                              }}
                              className="p-1.5 bg-[#002B5B]/90 hover:bg-[#f39c12] text-white transition-colors"
                              title="View Photo Gallery"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleTriggerUpload(goods.id)}
                              className="p-1.5 bg-black/80 hover:bg-slate-800 text-cyan-300 transition-colors"
                              title="Add / Change Photo"
                            >
                              <Upload className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Title & Delete Action */}
                        <div className="flex items-start justify-between gap-1.5">
                          <h3 className={`text-lg font-black uppercase flex-1 ${
                            isBlueprintMode ? 'text-cyan-300' : 'text-[#002B5B]'
                          }`}>
                            {goods.title}
                          </h3>
                          <button
                            onClick={(e) => handleOpenDeleteModal(goods, e)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-all shrink-0 cursor-pointer"
                            title={`Delete product "${goods.title}"`}
                            aria-label={`Delete product ${goods.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {goods.price && (
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-black text-[#FF5F1F]">
                              {goods.price}
                            </span>
                          </div>
                        )}

                        <p className={`text-xs font-medium leading-relaxed ${
                          isBlueprintMode ? 'text-slate-100' : 'text-slate-700'
                        }`}>
                          {goods.shortDesc}
                        </p>

                        <div className="pt-2 space-y-1">
                          <span className="text-[10px] font-mono font-bold text-[#f39c12] uppercase tracking-wider block">
                            PRODUCT SPECS:
                          </span>
                          <ul className={`space-y-1 text-[11px] font-mono ${
                            isBlueprintMode ? 'text-cyan-100' : 'text-slate-800'
                          }`}>
                            {goods.specifications.map((spec, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-1.5">
                                <span className="text-[#f39c12] font-bold">•</span>
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className={`pt-4 mt-4 border-t ${
                        isBlueprintMode ? 'border-cyan-800' : 'border-slate-200'
                      }`}>
                        <button
                          onClick={onOpenContact}
                          className="w-full py-2 bg-[#f39c12] hover:bg-[#e08e0b] text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <span>ORDER / REQUEST QUOTE</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>

      {/* ADD PRODUCT MODAL */}
      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onAddProduct={handleAddNewProduct}
      />

      {/* CUSTOM PRODUCT DELETE MODAL */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-2 border-red-500 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
            <div className="px-6 py-4 bg-red-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Trash2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base uppercase tracking-tight">
                    Delete Product
                  </h3>
                  <span className="text-[11px] font-mono text-red-100 uppercase tracking-wider">
                    प्रोडक्ट हटाने की पुष्टि करें
                  </span>
                </div>
              </div>
              <button
                onClick={() => setProductToDelete(null)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                Are you sure you want to remove this product from your catalogue?
              </p>

              <div className="p-3.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-950/60 text-[#FF5F1F] border border-orange-200 dark:border-orange-900">
                  {productToDelete.badge}
                </span>
                <h4 className="font-black text-sm uppercase text-[#002B5B] dark:text-cyan-300">
                  {productToDelete.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {productToDelete.shortDesc}
                </p>
              </div>

              <p className="text-xs text-slate-500 font-mono">
                You can undo this action immediately after deleting or reset defaults anytime.
              </p>
            </div>

            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-red-600/30 flex items-center gap-2 transition-all"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Product</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Undo Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 bg-slate-900 text-white rounded-xl shadow-2xl border-2 border-[#f39c12] flex items-center justify-between gap-4 animate-slideUp">
          <div className="flex items-center gap-2.5 text-xs font-mono font-medium">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {recentlyDeletedProduct && (
              <button
                onClick={handleUndoDelete}
                className="px-2.5 py-1 bg-[#f39c12] hover:bg-amber-500 text-black text-xs font-mono font-bold uppercase rounded flex items-center gap-1 transition-all"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Undo</span>
              </button>
            )}
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 text-slate-400 hover:text-white rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* LIGHTBOX PHOTO MODAL */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-[#001838] border-2 border-[#f39c12] p-4 shadow-2xl text-white space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-3 border-cyan-800">
              <div>
                <span className="px-2 py-0.5 bg-[#f39c12] text-black font-mono text-[10px] font-bold uppercase">
                  {lightboxImage.subtitle}
                </span>
                <h3 className="text-xl font-extrabold uppercase mt-1 text-cyan-200">
                  {lightboxImage.title}
                </h3>
              </div>
              <button
                onClick={() => setLightboxImage(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative max-h-[75vh] overflow-hidden flex items-center justify-center bg-black/50 border border-cyan-900">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-cyan-900">
              <span>DINESH TOYSS // High Resolution CAD Photo View</span>
              <button
                onClick={() => setLightboxImage(null)}
                className="px-4 py-1.5 bg-[#002B5B] hover:bg-[#f39c12] text-white font-bold uppercase transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
