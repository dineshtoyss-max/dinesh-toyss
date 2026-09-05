import React, { useState, useRef } from 'react';
import { WORKSHOP_ITEMS, RD_EXPERIMENTS, SKILL_CATEGORIES } from '../data/portfolioData';
import { ToyItem, WorkshopItem, RDExperiment, SectionFilter, GalleryModalData, ProjectItem } from '../types';
import { Box, GraduationCap, Cpu, Layers, ArrowRight, Eye, Wrench, Clock, BookOpen, CheckCircle2, ShoppingCart, FolderKanban, Images, ZoomIn, Plus, Trash2, RotateCcw, AlertTriangle, Undo2, X, Check, Sparkles, Tag, ChevronLeft, ChevronRight, LayoutGrid, Columns3, Package, Users } from 'lucide-react';
import { PhotoCardCarousel } from './PhotoCardCarousel';
import { AddProjectModal } from './AddProjectModal';
import { AddToyModal } from './AddToyModal';
import { getStoredProjects, addProjectToStorage, deleteProjectFromStorage, restoreProjectToStorage, resetProjectsToDefault } from '../utils/projectStorage';
import { getStoredToys, addToyToStorage, deleteToyFromStorage, restoreToyToStorage, resetToysToDefault } from '../utils/toyStorage';

interface BentoSectionProps {
  isBlueprintMode: boolean;
  selectedFilter: SectionFilter;
  onSelectFilter: (filter: SectionFilter) => void;
  onOpenToyModal: (toy: ToyItem) => void;
  onOpenWorkshopModal: (workshop: WorkshopItem) => void;
  onOpenRDModal: (experiment: RDExperiment) => void;
  onOpenContact?: () => void;
  onOpenGallery?: (data: GalleryModalData) => void;
}

export const BentoSection: React.FC<BentoSectionProps> = ({
  isBlueprintMode,
  selectedFilter,
  onSelectFilter,
  onOpenToyModal,
  onOpenWorkshopModal,
  onOpenRDModal,
  onOpenContact,
  onOpenGallery,
}) => {
  const [boughtSuccess, setBoughtSuccess] = useState(false);
  const [projectsList, setProjectsList] = useState<ProjectItem[]>(() => getStoredProjects());
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);

  // Toys / Shop State
  const [toysList, setToysList] = useState<ToyItem[]>(() => getStoredToys());
  const [activeToyId, setActiveToyId] = useState<string>(() => {
    const list = getStoredToys();
    return list[0]?.id || '';
  });
  const [isAddToyOpen, setIsAddToyOpen] = useState(false);
  const [toyToDelete, setToyToDelete] = useState<ToyItem | null>(null);
  const [recentlyDeletedToy, setRecentlyDeletedToy] = useState<{ toy: ToyItem; index: number } | null>(null);
  const [toyCategoryFilter, setToyCategoryFilter] = useState<'All' | 'Sale' | 'RC' | 'Puzzles' | 'Active'>('All');
  const [shopViewMode, setShopViewMode] = useState<'vertical-grid' | 'carousel'>('vertical-grid');
  const [cartItems, setCartItems] = useState<{ [id: string]: number }>({});
  const [cartCount, setCartCount] = useState<number>(0);
  const [addedToyId, setAddedToyId] = useState<string | null>(null);
  const toyCarouselRef = useRef<HTMLDivElement | null>(null);

  const scrollToyCarousel = (direction: 'left' | 'right') => {
    if (toyCarouselRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      toyCarouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (toy: ToyItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (toy.isSoldOut) return;
    setCartItems(prev => ({ ...prev, [toy.id]: (prev[toy.id] || 0) + 1 }));
    setCartCount(prev => prev + 1);
    setAddedToyId(toy.id);
    showToast(`Added "${toy.title}" to cart! 🛒`);
    setTimeout(() => {
      setAddedToyId(null);
    }, 1600);
  };

  const handlePrevToy = () => {
    const currentIndex = toysList.findIndex(t => t.id === activeToyId);
    if (currentIndex > 0) {
      setActiveToyId(toysList[currentIndex - 1].id);
    } else {
      setActiveToyId(toysList[toysList.length - 1].id);
    }
  };

  const handleNextToy = () => {
    const currentIndex = toysList.findIndex(t => t.id === activeToyId);
    if (currentIndex >= 0 && currentIndex < toysList.length - 1) {
      setActiveToyId(toysList[currentIndex + 1].id);
    } else {
      setActiveToyId(toysList[0].id);
    }
  };
  
  // Custom Project Delete Modal & Toast States
  const [projectToDelete, setProjectToDelete] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentlyDeleted, setRecentlyDeleted] = useState<{ project: ProjectItem; index: number } | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    if (toastTimeoutRef.current) {
      window.clearTimeout(toastTimeoutRef.current);
    }
    setToastMessage(message);
    toastTimeoutRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 6000);
  };

  const handleBuy = () => {
    setBoughtSuccess(true);
    setTimeout(() => {
      setBoughtSuccess(false);
      if (onOpenContact) {
        onOpenContact();
      }
    }, 1200);
  };

  // Toy Actions
  const handleAddNewToy = (newToy: ToyItem) => {
    const updated = addToyToStorage(newToy);
    setToysList(updated);
    setActiveToyId(newToy.id);
    showToast(`Product "${newToy.title}" added to Shop successfully!`);
  };

  const handleOpenDeleteToyModal = (toy: ToyItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setToyToDelete(toy);
  };

  const handleConfirmDeleteToy = () => {
    if (!toyToDelete) return;
    const index = toysList.findIndex(t => t.id === toyToDelete.id);
    const updated = deleteToyFromStorage(toyToDelete.id);
    setToysList(updated);
    if (activeToyId === toyToDelete.id && updated.length > 0) {
      setActiveToyId(updated[0].id);
    }
    setRecentlyDeletedToy({ toy: toyToDelete, index });
    showToast(`Deleted "${toyToDelete.title}" from Shop`);
    setToyToDelete(null);
  };

  const handleUndoDeleteToy = () => {
    if (!recentlyDeletedToy) return;
    const restored = restoreToyToStorage(recentlyDeletedToy.toy, recentlyDeletedToy.index);
    setToysList(restored);
    setActiveToyId(recentlyDeletedToy.toy.id);
    showToast(`Restored "${recentlyDeletedToy.toy.title}" to Shop`);
    setRecentlyDeletedToy(null);
  };

  const handleResetToys = () => {
    const restored = resetToysToDefault();
    setToysList(restored);
    if (restored.length > 0) {
      setActiveToyId(restored[0].id);
    }
    showToast('Reset all shop products to default.');
  };

  // Project Actions
  const handleAddNewProject = (newProject: ProjectItem) => {
    const updated = addProjectToStorage(newProject);
    setProjectsList(updated);
    showToast(`Project "${newProject.title}" added successfully!`);
  };

  const handleOpenDeleteModal = (project: ProjectItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setProjectToDelete(project);
  };

  const handleConfirmDelete = () => {
    if (!projectToDelete) return;
    const index = projectsList.findIndex(p => p.id === projectToDelete.id);
    const updated = deleteProjectFromStorage(projectToDelete.id);
    setProjectsList(updated);
    setRecentlyDeleted({ project: projectToDelete, index });
    showToast(`Deleted "${projectToDelete.title}"`);
    setProjectToDelete(null);
  };

  const handleUndoDelete = () => {
    if (!recentlyDeleted) return;
    const restored = restoreProjectToStorage(recentlyDeleted.project, recentlyDeleted.index);
    setProjectsList(restored);
    showToast(`Restored "${recentlyDeleted.project.title}"`);
    setRecentlyDeleted(null);
  };

  const handleResetProjects = () => {
    const restored = resetProjectsToDefault();
    setProjectsList(restored);
    showToast('Reset all projects to default.');
  };

  const activeToy = toysList.find(t => t.id === activeToyId) || toysList[0] || null;

  return (
    <section id="bento-main" className={`py-12 md:py-20 transition-colors duration-300 ${
      isBlueprintMode 
        ? 'bg-[#001f42] text-white' 
        : 'bg-white bg-grid-pattern text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* SECTION: THE TOY BOX (SHOP & PRODUCTS) - CLEAN & SIMPLE */}
          {(selectedFilter === 'All' || selectedFilter === 'The Toy Box') && (
            <div id="shop-section" className="col-span-12 space-y-6">
              
              {/* Simple Clean Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      Products
                    </h2>
                    <span className="px-2.5 py-0.5 text-xs font-semibold bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 rounded-full">
                      {toysList.length} item{toysList.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Featured STEM toys and mechanical kits
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {cartCount > 0 && (
                    <div className="px-4 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4 text-[#FF5F1F]" />
                      <span>Cart ({cartCount})</span>
                    </div>
                  )}

                  <button
                    id="add-product-shop-btn"
                    onClick={() => setIsAddToyOpen(true)}
                    className="px-5 py-2.5 bg-[#FF5F1F] hover:bg-[#e04e00] text-white font-semibold text-sm rounded-xl shadow-md active:scale-95 flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    <span>+ Add Product</span>
                  </button>
                </div>
              </div>

              {/* Simple Product Cards Grid */}
              {toysList.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                  {toysList.map((toy) => {
                    const isAdded = addedToyId === toy.id;

                    return (
                      <div
                        key={toy.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-4 sm:p-5 flex flex-col justify-between hover:shadow-2xl hover:shadow-orange-500/10 hover:border-orange-300 dark:hover:border-orange-500/30 hover:-translate-y-1.5 transition-all duration-300 group relative"
                      >
                        <div>
                          {/* Square Aspect Ratio Big Photo Stage */}
                          <div 
                            onClick={() => onOpenToyModal(toy)}
                            className="aspect-square w-full rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/80 dark:from-slate-950 dark:to-slate-900/90 border border-slate-100 dark:border-slate-800/80 flex items-center justify-center p-5 sm:p-7 mb-4 cursor-pointer overflow-hidden relative group/img shadow-inner"
                          >
                            <img
                              src={toy.image}
                              alt={toy.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain group-hover/img:scale-110 transition-transform duration-500 ease-out drop-shadow-sm"
                            />
                            
                            {/* Status / Sale Discount Badge */}
                            {toy.isSoldOut ? (
                              <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm tracking-wide">
                                Sold out
                              </span>
                            ) : toy.isOnSale ? (
                              <span className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-[#FF5F1F] text-white text-xs font-extrabold px-3 py-1.5 rounded-xl shadow-md tracking-wide">
                                {toy.discountPercentage || 'SALE'}
                              </span>
                            ) : null}

                            {/* Delete button on hover */}
                            <button
                              onClick={(e) => handleOpenDeleteToyModal(toy, e)}
                              className="absolute top-3 right-3 p-2 bg-white/95 dark:bg-slate-800/95 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer z-10"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Product Name */}
                          <h3 
                            onClick={() => onOpenToyModal(toy)}
                            className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white cursor-pointer hover:text-[#FF5F1F] dark:hover:text-[#FF5F1F] transition-colors leading-snug line-clamp-2"
                            title={toy.title}
                          >
                            {toy.title}
                          </h3>
                        </div>

                        {/* Price & Action */}
                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-medium text-slate-400">Price</div>
                            <div className="flex items-baseline gap-2">
                              <span className="font-extrabold text-slate-900 dark:text-white text-xl sm:text-2xl tracking-tight">
                                {toy.price}
                              </span>
                              {toy.originalPrice && toy.isOnSale && (
                                <span className="text-xs text-slate-400 line-through font-medium">
                                  {toy.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={(e) => {
                              if (toy.isSoldOut) return;
                              if (toy.price.toLowerCase().includes('from')) {
                                onOpenToyModal(toy);
                              } else {
                                handleAddToCart(toy, e);
                              }
                            }}
                            disabled={toy.isSoldOut}
                            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm ${
                              toy.isSoldOut
                                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                                : isAdded
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                : 'bg-[#FF5F1F] hover:bg-[#e04e00] text-white active:scale-95 shadow-orange-500/20'
                            }`}
                          >
                            {toy.isSoldOut ? (
                              'Sold Out'
                            ) : isAdded ? (
                              <>
                                <Check className="w-4 h-4 stroke-[2.5]" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-4 h-4" />
                                <span>Buy Now</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center max-w-md mx-auto">
                  <Package className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">
                    No products added yet.
                  </p>
                  <button
                    onClick={() => setIsAddToyOpen(true)}
                    className="mt-3 px-4 py-2 bg-[#FF5F1F] text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer"
                  >
                    + Add Product
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SECTION: THE CLASSROOM WORKSHOPS */}
          {(selectedFilter === 'All' || selectedFilter === 'The Classroom') && (
            <div className="col-span-12 space-y-6">
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#002B5B] pb-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF5F1F] uppercase tracking-widest">
                    <GraduationCap className="w-5 h-5 text-[#002B5B]" />
                    <span>THE CLASSROOM & WORKSHOPS ({WORKSHOP_ITEMS.length})</span>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                    Hands-On STEM Bootcamps
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onOpenContact}
                    className="px-4 py-2 bg-[#FF5F1F] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase rounded-lg shadow-sm flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
                  >
                    <span>Request a Workshop</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Workshops List */}
              <div className="space-y-6">
                {WORKSHOP_ITEMS.map((workshop, index) => (
                  <div
                    key={workshop.id}
                    className={`border-2 border-[#002B5B] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl group p-5 sm:p-7 ${
                      isBlueprintMode ? 'bg-[#001f42] text-white' : 'bg-white text-slate-900'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono font-black px-2.5 py-1 rounded bg-[#002B5B] text-white">
                          WORKSHOP 0{index + 1}
                        </span>
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200">
                          {workshop.format}
                        </span>
                        {workshop.studentProjectsCount && (
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {workshop.studentProjectsCount}+ Participants
                          </span>
                        )}
                      </div>
                      <span className="text-[#FF5F1F] font-mono text-xs font-black">
                        [{String(index + 1).padStart(2, '0')}]
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-6">
                        <PhotoCardCarousel
                          itemId={workshop.id}
                          itemTitle={workshop.title}
                          itemSubtitle={workshop.subtitle}
                          defaultImages={workshop.galleryImages || [workshop.image]}
                          badgeText={`SESSION 0${index + 1}`}
                          aspectRatioClass="aspect-[4/3] sm:aspect-[16/10]"
                          onOpenGallery={onOpenGallery}
                        />
                      </div>

                      <div className="md:col-span-6 space-y-3.5">
                        <div className="flex items-center gap-2 text-xs font-mono text-[#FF5F1F] font-bold uppercase flex-wrap">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{workshop.duration}</span>
                          <span>•</span>
                          <span>{workshop.targetAudience}</span>
                        </div>

                        <h4 
                          onClick={() => onOpenWorkshopModal(workshop)}
                          className={`text-xl sm:text-2xl font-black uppercase tracking-tight cursor-pointer transition-colors ${
                            isBlueprintMode ? 'text-cyan-300 hover:text-[#FF5F1F]' : 'text-[#002B5B] hover:text-[#FF5F1F]'
                          }`}
                        >
                          {workshop.title}
                        </h4>

                        <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                          {workshop.subtitle}
                        </p>

                        <p className={`text-sm leading-relaxed font-medium line-clamp-3 ${
                          isBlueprintMode ? 'text-slate-200' : 'text-slate-600'
                        }`}>
                          {workshop.description}
                        </p>

                        {/* Outcomes Pills */}
                        {workshop.outcomes && workshop.outcomes.length > 0 && (
                          <div className="space-y-1.5 pt-1">
                            <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                              Key Learning Outcomes:
                            </div>
                            <div className="space-y-1">
                              {workshop.outcomes.slice(0, 2).map((outcome, oIdx) => (
                                <div key={oIdx} className="flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                  <span className="line-clamp-1">{outcome}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
                          {workshop.ngssAlignment && (
                            <span className="text-[11px] font-mono text-slate-400 truncate max-w-[200px]" title={workshop.ngssAlignment}>
                              {workshop.ngssAlignment}
                            </span>
                          )}

                          <div className="flex items-center gap-2 ml-auto">
                            <button
                              onClick={() => onOpenWorkshopModal(workshop)}
                              className="py-2.5 px-4 text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 bg-[#002B5B] text-white hover:bg-[#FF5F1F] transition-colors rounded-lg shadow-sm cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Curriculum</span>
                            </button>
                            <button
                              onClick={onOpenContact}
                              className="py-2.5 px-3.5 text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors rounded-lg cursor-pointer"
                            >
                              <span>Book</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: PROJECTS */}
          {(selectedFilter === 'All' || selectedFilter === 'Projects') && (
            <div className="col-span-12 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#002B5B] pb-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF5F1F] uppercase tracking-widest">
                  <FolderKanban className="w-4 h-4 text-[#002B5B]" />
                  <span>FEATURED PROJECTS & INNOVATIONS ({projectsList.length})</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetProjects}
                    className="px-3 py-1.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold uppercase rounded shadow-sm flex items-center gap-1.5 transition-all"
                    title="Restore default projects"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                  <button
                    onClick={() => setIsAddProjectOpen(true)}
                    className="px-3 py-1.5 bg-[#FF5F1F] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase rounded shadow-md flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
                    title="Add a new project showcase"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add Project</span>
                  </button>
                </div>
              </div>

              {projectsList.length === 0 ? (
                <div className="p-12 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-orange-100 text-[#FF5F1F]">
                    <FolderKanban className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-700 dark:text-slate-300">No Projects in Showcase</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto font-mono">
                    All project cards have been removed. You can add a new project or reset the default showcase items.
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={handleResetProjects}
                      className="px-4 py-2 bg-[#002B5B] text-white text-xs font-mono font-bold uppercase rounded shadow flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Restore Default Projects</span>
                    </button>
                    <button
                      onClick={() => setIsAddProjectOpen(true)}
                      className="px-4 py-2 bg-[#FF5F1F] text-white text-xs font-mono font-bold uppercase rounded shadow flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Project</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {projectsList.map((project) => (
                    <div
                      key={project.id}
                      className={`border-2 border-[#002B5B] rounded-xl overflow-hidden p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl group relative ${
                        isBlueprintMode ? 'bg-[#001f42] text-white' : 'bg-slate-50 text-slate-900'
                      }`}
                    >
                      <div className="space-y-3">
                        <PhotoCardCarousel
                          itemId={project.id}
                          itemTitle={project.title}
                          itemSubtitle={project.subtitle}
                          defaultImages={project.galleryImages || [project.image]}
                          badgeText={project.badge}
                          aspectRatioClass="aspect-[16/10]"
                          onOpenGallery={onOpenGallery}
                        />
                        <div className="flex items-start justify-between gap-2">
                          <h4 className={`text-lg font-black uppercase tracking-tight flex-1 ${
                            isBlueprintMode ? 'text-cyan-300' : 'text-[#002B5B]'
                          }`}>
                            {project.title}
                          </h4>
                          <button
                            onClick={(e) => handleOpenDeleteModal(project, e)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-all shrink-0 cursor-pointer"
                            title={`Delete project "${project.title}"`}
                            aria-label={`Delete project ${project.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className={`text-xs font-medium leading-relaxed ${
                          isBlueprintMode ? 'text-slate-200' : 'text-slate-600'
                        }`}>
                          {project.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SECTION: SKILLS GRID CARD */}
          {(selectedFilter === 'All' || selectedFilter === 'Skills Grid') && (
            <div className={`col-span-12 border-2 border-[#002B5B] p-6 transition-all ${
              isBlueprintMode 
                ? 'bg-[#001f42] text-white' 
                : 'bg-white text-slate-900'
            }`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b-2 border-[#002B5B] pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF5F1F] uppercase tracking-widest">
                    <Wrench className="w-4 h-4" />
                    TECHNICAL PROFICIENCY MATRIX
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-[#002B5B] mt-1">
                    CAD, Fabrication & Pedagogy Skills
                  </h3>
                </div>
                <div className="text-xs font-mono text-slate-500 font-bold uppercase">
                  FUSION 360 • SOLIDWORKS • FDM/SLA • NGSS PEDAGOGY
                </div>
              </div>

              {/* Skills Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SKILL_CATEGORIES.map((cat, idx) => (
                  <div key={idx} className="p-4 border border-slate-300 bg-slate-50">
                    <h4 className="font-extrabold text-sm uppercase tracking-wider mb-3 text-[#002B5B]">
                      {cat.categoryName}
                    </h4>
                    <div className="space-y-3">
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono font-bold">
                            <span className="text-slate-800 uppercase">{skill.name}</span>
                            <span className="text-[#FF5F1F]">{skill.level}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 border border-slate-300">
                            <div 
                              className="h-full bg-[#002B5B] transition-all duration-1000"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-slate-500 uppercase font-medium">
                            {skill.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Add Project Modal */}
      <AddProjectModal
        isOpen={isAddProjectOpen}
        onClose={() => setIsAddProjectOpen(false)}
        onAddProject={handleAddNewProject}
      />

      {/* Add Toy / Product to Shop Modal */}
      <AddToyModal
        isOpen={isAddToyOpen}
        onClose={() => setIsAddToyOpen(false)}
        onAddToy={handleAddNewToy}
      />

      {/* Custom Toy / Shop Item Delete Confirmation Modal */}
      {toyToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-2 border-red-500 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-red-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Trash2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base uppercase tracking-tight">
                    Delete Shop Product
                  </h3>
                  <span className="text-[11px] font-mono text-red-100 uppercase tracking-wider">
                    दुकान से प्रोडक्ट हटाने की पुष्टि करें
                  </span>
                </div>
              </div>
              <button
                onClick={() => setToyToDelete(null)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                Are you sure you want to remove this product from your Toy Box Shop catalogue?
              </p>

              {/* Product snippet */}
              <div className="flex items-center gap-3 p-3 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <img
                  src={toyToDelete.image}
                  alt={toyToDelete.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-slate-300 dark:border-slate-600"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-950/60 text-[#FF5F1F] border border-orange-200 dark:border-orange-900">
                    {toyToDelete.price}
                  </span>
                  <h4 className="font-black text-sm uppercase text-[#002B5B] dark:text-cyan-300 truncate mt-1">
                    {toyToDelete.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {toyToDelete.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500 font-mono">
                You can undo this action immediately after deleting, or restore default shop items anytime.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setToyToDelete(null)}
                className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteToy}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-red-600/30 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Product</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
          <div className="relative w-full max-w-md bg-white dark:bg-slate-900 border-2 border-red-500 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-red-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Trash2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base uppercase tracking-tight">
                    Delete Project
                  </h3>
                  <span className="text-[11px] font-mono text-red-100 uppercase tracking-wider">
                    हटाने की पुष्टि करें
                  </span>
                </div>
              </div>
              <button
                onClick={() => setProjectToDelete(null)}
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                Are you sure you want to delete this project card from your showcase?
              </p>

              {/* Project snippet */}
              <div className="p-3.5 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-950/60 text-[#FF5F1F] border border-orange-200 dark:border-orange-900">
                  {projectToDelete.badge}
                </span>
                <h4 className="font-black text-sm uppercase text-[#002B5B] dark:text-cyan-300">
                  {projectToDelete.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {projectToDelete.description}
                </p>
              </div>

              <p className="text-xs text-slate-500 font-mono">
                You can undo this action immediately after deleting, or restore defaults anytime.
              </p>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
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
                <span>Delete Project</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Undo Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 bg-slate-900 text-white rounded-xl shadow-2xl border-2 border-[#FF5F1F] flex items-center justify-between gap-4 animate-slideUp">
          <div className="flex items-center gap-2.5 text-xs font-mono font-medium">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {recentlyDeleted && (
              <button
                onClick={handleUndoDelete}
                className="px-2.5 py-1 bg-[#FF5F1F] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase rounded flex items-center gap-1 transition-all cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Undo Project</span>
              </button>
            )}
            {recentlyDeletedToy && (
              <button
                onClick={handleUndoDeleteToy}
                className="px-2.5 py-1 bg-[#FF5F1F] hover:bg-orange-600 text-white text-xs font-mono font-bold uppercase rounded flex items-center gap-1 transition-all cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>Undo Product</span>
              </button>
            )}
            <button
              onClick={() => setToastMessage(null)}
              className="p-1 text-slate-400 hover:text-white rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

