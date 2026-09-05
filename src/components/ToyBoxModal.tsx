import React, { useState } from 'react';
import { ToyItem, GalleryModalData } from '../types';
import { X, Wrench, Download, CheckCircle2, Box, Layers, Cpu, ArrowRight, FileText, Compass, Sparkles, ZoomIn } from 'lucide-react';

interface ToyBoxModalProps {
  toy: ToyItem | null;
  onClose: () => void;
  isBlueprintMode: boolean;
  onOpenContact: () => void;
  onOpenGallery?: (data: GalleryModalData) => void;
}

export const ToyBoxModal: React.FC<ToyBoxModalProps> = ({
  toy,
  onClose,
  isBlueprintMode,
  onOpenContact,
  onOpenGallery,
}) => {
  if (!toy) return null;

  const [activeTab, setActiveTab] = useState<'overview' | 'cadSpecs' | 'assembly' | 'stemGoals'>('overview');
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleSimulateDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden my-auto ${
        isBlueprintMode 
          ? 'bg-[#0b192c] border-cyan-500/50 text-white' 
          : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Modal Header Bar */}
        <div className={`px-6 py-4 flex items-center justify-between border-b ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-900 text-white'
        }`}>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5500] animate-pulse"></span>
            <span className="font-bold text-[#ff5500]">THE TOY BOX :: CAD INSPECTOR</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">{toy.id.toUpperCase()}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Main Title Banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div 
              onClick={() => {
                if (onOpenGallery) {
                  onOpenGallery({
                    title: toy.title,
                    subtitle: `${toy.category} • ${toy.price}`,
                    images: toy.galleryImages || [toy.image]
                  });
                }
              }}
              className="md:col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800 cursor-pointer group"
            >
              <img 
                src={toy.image} 
                alt={toy.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-[#ff5500] text-white px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                {toy.ageRange}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 text-white font-mono text-xs font-bold uppercase tracking-wider">
                <div className="p-2.5 rounded-full bg-[#ff5500] text-white shadow-lg">
                  <ZoomIn className="w-5 h-5" />
                </div>
                <span className="bg-black/70 px-2.5 py-0.5 rounded text-[10px]">
                  Expand Photos ({toy.galleryImages?.length || 1})
                </span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {toy.isOnSale && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E53E3E] text-white font-bold text-[11px]">
                    Sale
                  </span>
                )}
                {toy.isSoldOut && (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold text-[11px]">
                    Sold Out
                  </span>
                )}
                <span className="px-2 py-0.5 rounded bg-[#ff5500]/10 text-[#ff5500] font-bold border border-[#ff5500]/20">
                  {toy.material}
                </span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-slate-600">Print Time: {toy.printTimeHours} hrs</span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-slate-600">{toy.filamentGramWeight}g Mass</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{toy.title}</h2>
              <p className="text-xs font-mono text-[#ff5500] font-semibold">{toy.subtitle}</p>

              {/* Pricing section with original price and discount */}
              <div className="flex items-baseline gap-2.5 py-1">
                {toy.originalPrice && toy.isOnSale && (
                  <span className="line-through text-slate-400 text-sm font-normal">
                    {toy.originalPrice}
                  </span>
                )}
                <span className="text-2xl font-black text-[#ff5500]">
                  {toy.price}
                </span>
                {toy.discountPercentage && (
                  <span className="text-xs font-bold font-mono text-red-600 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded border border-red-200">
                    {toy.discountPercentage}
                  </span>
                )}
              </div>

              <p className={`text-sm leading-relaxed ${isBlueprintMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {toy.description}
              </p>

              {/* Subject Badges */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {toy.stemSubject.map((subj, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 text-slate-800 font-semibold border border-slate-200">
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex border-b border-slate-200 font-mono text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2.5 font-bold border-b-2 transition-all ${
                activeTab === 'overview'
                  ? 'border-[#ff5500] text-[#ff5500]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Key Features
            </button>
            <button
              onClick={() => setActiveTab('cadSpecs')}
              className={`px-4 py-2.5 font-bold border-b-2 transition-all ${
                activeTab === 'cadSpecs'
                  ? 'border-[#ff5500] text-[#ff5500]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              CAD & Print Specs
            </button>
            <button
              onClick={() => setActiveTab('assembly')}
              className={`px-4 py-2.5 font-bold border-b-2 transition-all ${
                activeTab === 'assembly'
                  ? 'border-[#ff5500] text-[#ff5500]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Assembly Guide
            </button>
            <button
              onClick={() => setActiveTab('stemGoals')}
              className={`px-4 py-2.5 font-bold border-b-2 transition-all ${
                activeTab === 'stemGoals'
                  ? 'border-[#ff5500] text-[#ff5500]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              NGSS & STEM Goals
            </button>
          </div>

          {/* Tab 1: Overview / Key Features */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase font-mono text-[#ff5500]">Key Product Innovations</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {toy.keyFeatures.map((feat, idx) => (
                  <div key={idx} className={`p-3 rounded-lg border text-xs space-y-1 ${
                    isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ff5500]" />
                      <span>Innovation #{idx + 1}</span>
                    </div>
                    <p className={isBlueprintMode ? 'text-slate-300' : 'text-slate-600'}>{feat}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: CAD Specs */}
          {activeTab === 'cadSpecs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className={`p-4 rounded-xl border space-y-2 ${
                isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-slate-400">DIMENSIONS (X, Y, Z):</div>
                <div className="text-base font-bold">{toy.cadSpecs.dimensions}</div>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${
                isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-slate-400">CLEARANCE TOLERANCES:</div>
                <div className="text-base font-bold text-[#ff5500]">{toy.cadSpecs.clearanceTolerances}</div>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${
                isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-slate-400">CAD SOFTWARE:</div>
                <div className="text-base font-bold">{toy.cadSpecs.softwareUsed}</div>
              </div>

              <div className={`p-4 rounded-xl border space-y-2 ${
                isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="text-slate-400">RECOMMENDED NOZZLE & TEMP:</div>
                <div className="text-base font-bold">{toy.cadSpecs.recommendedNozzle}</div>
              </div>
            </div>
          )}

          {/* Tab 3: Step-by-Step Assembly Guide */}
          {activeTab === 'assembly' && (
            <div className="space-y-3">
              <h4 className="font-bold text-sm font-mono text-[#ff5500]">Step-By-Step Assembly Process</h4>
              <div className="space-y-2">
                {toy.assemblyInstructions.map((step, idx) => (
                  <div key={idx} className={`p-3 rounded-lg border text-xs flex items-start gap-3 ${
                    isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <span className="w-6 h-6 rounded-full bg-[#ff5500] text-white flex items-center justify-center font-bold font-mono shrink-0">
                      {idx + 1}
                    </span>
                    <p className={`pt-0.5 ${isBlueprintMode ? 'text-slate-300' : 'text-slate-700'}`}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: STEM Learning Goals */}
          {activeTab === 'stemGoals' && (
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-[#ff5500]/10 border border-[#ff5500]/30 text-xs font-mono">
                <span className="font-bold text-[#ff5500]">NGSS ALIGNMENT: </span>
                <span className="text-slate-800 font-semibold">{toy.ngssStandard}</span>
              </div>
              <div className="space-y-2">
                {toy.stemLearningGoals.map((goal, idx) => (
                  <div key={idx} className={`p-3 rounded-lg border text-xs flex items-center gap-2 ${
                    isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <Sparkles className="w-4 h-4 text-[#ff5500] shrink-0" />
                    <span>{goal}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className={`px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
        }`}>
          <button
            onClick={handleSimulateDownload}
            disabled={downloading}
            className="w-full sm:w-auto py-2.5 px-5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 bg-slate-900 text-white hover:bg-slate-800 transition-all border border-slate-700"
          >
            <Download className="w-4 h-4 text-[#ff5500]" />
            <span>
              {downloading ? 'GENERATING STL PACKAGE...' : downloadSuccess ? '✓ STL BUNDLE DOWNLOADED' : 'DOWNLOAD STL FILES & ASSEMBLY PDF'}
            </span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="w-full sm:w-auto py-2.5 px-5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 bg-[#ff5500] text-white hover:bg-[#e04a00] transition-all shadow-md shadow-orange-500/20"
          >
            <FileText className="w-4 h-4" />
            <span>REQUEST CLASSROOM KIT BUNDLE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
