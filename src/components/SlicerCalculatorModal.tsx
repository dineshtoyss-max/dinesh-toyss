import React, { useState } from 'react';
import { X, Wrench, Layers, RefreshCw, Cpu, DollarSign, Clock, ShieldCheck, Sparkles } from 'lucide-react';

interface SlicerCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  isBlueprintMode: boolean;
}

export const SlicerCalculatorModal: React.FC<SlicerCalculatorModalProps> = ({
  isOpen,
  onClose,
  isBlueprintMode,
}) => {
  if (!isOpen) return null;

  const [material, setMaterial] = useState<'PLA' | 'PETG' | 'TPU' | 'CF-Nylon'>('PETG');
  const [layerHeight, setLayerHeight] = useState<number>(0.16);
  const [infillPercent, setInfillPercent] = useState<number>(30);
  const [infillPattern, setInfillPattern] = useState<'Gyroid' | '3D Honeycomb' | 'Grid' | 'Cubic'>('Gyroid');
  const [volumeCm3, setVolumeCm3] = useState<number>(120);

  // Density g/cm3
  const densityMap = {
    PLA: 1.24,
    PETG: 1.27,
    TPU: 1.21,
    'CF-Nylon': 1.18,
  };

  // Cost $/kg
  const costPerKgMap = {
    PLA: 22,
    PETG: 26,
    TPU: 32,
    'CF-Nylon': 65,
  };

  // Tensile strength factor
  const tensileBaseMap = {
    PLA: 55,
    PETG: 48,
    TPU: 35,
    'CF-Nylon': 75,
  };

  // Calculations
  const calculatedWeightGrams = Math.round(volumeCm3 * densityMap[material] * (0.2 + (infillPercent / 100) * 0.8));
  const calculatedCost = ((calculatedWeightGrams / 1000) * costPerKgMap[material]).toFixed(2);
  
  // Speed factor based on layer height
  const layerHeightFactor = 0.20 / layerHeight;
  const rawPrintTimeHours = ((volumeCm3 * 0.08 * (0.3 + (infillPercent / 100) * 0.7)) * layerHeightFactor).toFixed(1);
  
  // Tensile strength relative calculation
  const patternMultiplier = infillPattern === 'Gyroid' ? 1.15 : infillPattern === '3D Honeycomb' ? 1.2 : 1.0;
  const calculatedTensileMPa = Math.round(tensileBaseMap[material] * (0.3 + (infillPercent / 100) * 0.7) * patternMultiplier);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden my-auto ${
        isBlueprintMode 
          ? 'bg-[#0b192c] border-cyan-500/50 text-white' 
          : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Modal Header */}
        <div className={`px-6 py-4 flex items-center justify-between border-b ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-900 text-white'
        }`}>
          <div className="flex items-center gap-2 font-mono text-xs">
            <Wrench className="w-4 h-4 text-[#ff5500]" />
            <span className="font-bold text-[#ff5500]">MAKER LAB :: 3D PRINT SLICER SIMULATOR</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">PARAMETRIC ESTIMATOR</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Inputs Controls */}
            <div className="lg:col-span-7 space-y-5">
              
              {/* Material Selector */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#ff5500] mb-2">
                  1. Filament Material Family
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['PLA', 'PETG', 'TPU', 'CF-Nylon'] as const).map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setMaterial(mat)}
                      className={`p-2.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                        material === mat
                          ? 'bg-[#ff5500] text-white border-transparent shadow-md'
                          : isBlueprintMode
                          ? 'bg-slate-900 text-slate-300 border-cyan-500/30 hover:border-cyan-400'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Layer Height Selector */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase text-[#ff5500] mb-2">
                  <span>2. Layer Resolution</span>
                  <span className="text-slate-800 font-bold">{layerHeight} mm</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[0.12, 0.16, 0.20, 0.28].map((lh) => (
                    <button
                      key={lh}
                      onClick={() => setLayerHeight(lh)}
                      className={`p-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                        layerHeight === lh
                          ? 'bg-slate-900 text-white border-slate-800'
                          : isBlueprintMode
                          ? 'bg-slate-900 text-slate-400 border-cyan-500/30'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {lh}mm
                    </button>
                  ))}
                </div>
              </div>

              {/* Infill Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase text-[#ff5500] mb-2">
                  <span>3. Internal Infill Density</span>
                  <span className="text-slate-800 font-bold">{infillPercent}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={infillPercent}
                  onChange={(e) => setInfillPercent(Number(e.target.value))}
                  className="w-full accent-[#ff5500] h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

              {/* Infill Pattern */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#ff5500] mb-2">
                  4. Infill Lattice Geometry
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Gyroid', '3D Honeycomb', 'Grid', 'Cubic'] as const).map((pat) => (
                    <button
                      key={pat}
                      onClick={() => setInfillPattern(pat)}
                      className={`p-2 rounded-lg text-xs font-mono font-semibold border transition-all ${
                        infillPattern === pat
                          ? 'bg-slate-900 text-[#ff5500] border-slate-800 font-bold'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {pat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Cm3 Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-mono font-bold uppercase text-[#ff5500] mb-2">
                  <span>5. Component Bounding Volume</span>
                  <span className="text-slate-800 font-bold">{volumeCm3} cm³</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={volumeCm3}
                  onChange={(e) => setVolumeCm3(Number(e.target.value))}
                  className="w-full accent-[#ff5500] h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

            </div>

            {/* Right Output Calculation Telemetry Card */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="p-5 rounded-xl bg-slate-950 text-white border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-mono text-[#ff5500]">
                  <span className="font-bold">SLICER OUTPUT METRICS</span>
                  <span className="text-slate-400">BAMBU X1C TUNED</span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 flex items-center gap-1 text-[10px]">
                      <Clock className="w-3 h-3 text-[#ff5500]" />
                      EST. PRINT TIME
                    </div>
                    <div className="text-2xl font-black text-white mt-1">{rawPrintTimeHours} <span className="text-xs text-slate-400">hrs</span></div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 flex items-center gap-1 text-[10px]">
                      <Layers className="w-3 h-3 text-[#ff5500]" />
                      PART MASS
                    </div>
                    <div className="text-2xl font-black text-white mt-1">{calculatedWeightGrams} <span className="text-xs text-slate-400">g</span></div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 flex items-center gap-1 text-[10px]">
                      <DollarSign className="w-3 h-3 text-[#ff5500]" />
                      RAW MATERIAL COST
                    </div>
                    <div className="text-2xl font-black text-emerald-400 mt-1">${calculatedCost}</div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div className="text-slate-400 flex items-center gap-1 text-[10px]">
                      <ShieldCheck className="w-3 h-3 text-[#ff5500]" />
                      YIELD STRENGTH
                    </div>
                    <div className="text-2xl font-black text-[#ff5500] mt-1">{calculatedTensileMPa} <span className="text-xs text-slate-400">MPa</span></div>
                  </div>
                </div>

                {/* Layer Visualization Mockup */}
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-2">
                  <div className="flex justify-between text-slate-400 text-[10px]">
                    <span>CROSS-SECTION INFILL VISUALIZER ({infillPattern.toUpperCase()}):</span>
                    <span>{infillPercent}%</span>
                  </div>
                  <div className="h-20 bg-slate-950 rounded border border-slate-800 relative overflow-hidden flex items-center justify-center">
                    <svg className="w-full h-full text-[#ff5500]/40" viewBox="0 0 100 50" preserveAspectRatio="none">
                      <pattern id="infillPattern" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 0 10 L 10 0 M 0 0 L 10 10" fill="none" stroke="#ff5500" strokeWidth={`${0.5 + (infillPercent / 50)}`} />
                      </pattern>
                      <rect width="100" height="50" fill="url(#infillPattern)" />
                    </svg>
                    <span className="absolute text-[10px] font-bold text-white bg-slate-900/90 px-2 py-0.5 rounded border border-slate-700">
                      {material} • {layerHeight}mm • {infillPattern}
                    </span>
                  </div>
                </div>

              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl font-mono text-xs font-bold bg-[#ff5500] text-white hover:bg-[#e04a00] transition-colors"
              >
                APPLY PARAMETERS TO LESSON PLAN
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
