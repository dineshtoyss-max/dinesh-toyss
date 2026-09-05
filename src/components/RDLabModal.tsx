import React from 'react';
import { RDExperiment } from '../types';
import { X, Cpu, CheckCircle2, BarChart2, Layers, AlertCircle, Wrench, Download } from 'lucide-react';

interface RDLabModalProps {
  experiment: RDExperiment | null;
  onClose: () => void;
  isBlueprintMode: boolean;
}

export const RDLabModal: React.FC<RDLabModalProps> = ({
  experiment,
  onClose,
  isBlueprintMode,
}) => {
  if (!experiment) return null;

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
            <Cpu className="w-4 h-4 text-[#ff5500]" />
            <span className="font-bold text-[#ff5500]">R&D LAB :: EXPERIMENTAL DATA SHEET</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">{experiment.experimentType}</span>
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
          {/* Title & Banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800">
              <img 
                src={experiment.image} 
                alt={experiment.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-[#ff5500] text-white px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                {experiment.status}
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span>DATE: {experiment.date}</span>
                <span>•</span>
                <span className="text-[#ff5500] font-bold">{experiment.experimentType}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{experiment.title}</h2>
              <p className="text-xs font-mono text-[#ff5500] font-semibold">{experiment.subtitle}</p>
              
              <div className="p-3 rounded-lg bg-slate-900 text-white text-xs font-mono space-y-1 border border-slate-800">
                <span className="text-[#ff5500] font-bold">HYPOTHESIS:</span>
                <p className="text-slate-300">{experiment.hypothesis}</p>
              </div>
            </div>
          </div>

          {/* Abstract */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm font-mono uppercase text-[#ff5500]">Research Abstract</h3>
            <p className={`text-sm leading-relaxed ${isBlueprintMode ? 'text-slate-300' : 'text-slate-700'}`}>
              {experiment.abstract}
            </p>
          </div>

          {/* Findings */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm font-mono uppercase text-[#ff5500]">Empirical Findings & Data Conclusions</h3>
            <div className="space-y-2">
              {experiment.findings.map((find, idx) => (
                <div key={idx} className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${
                  isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                }`}>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className={isBlueprintMode ? 'text-slate-300' : 'text-slate-700'}>{find}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Comparative Data Grid */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm font-mono uppercase text-[#ff5500]">Material Performance Comparison</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {experiment.specChartData.map((item, idx) => (
                <div key={idx} className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                  isBlueprintMode ? 'bg-slate-950 border-cyan-500/30' : 'bg-slate-900 text-white'
                }`}>
                  <div className="font-mono font-bold text-slate-200">{item.metric}</div>
                  <div className="space-y-1 text-[11px] font-mono">
                    <div className="flex justify-between text-slate-300">
                      <span>PLA:</span> <span className="text-[#ff5500] font-bold">{item.plaScore}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded">
                      <div className="h-full bg-[#ff5500] rounded" style={{ width: `${Math.min(100, item.plaScore)}%` }} />
                    </div>

                    <div className="flex justify-between text-slate-300 pt-1">
                      <span>PETG:</span> <span className="text-cyan-400 font-bold">{item.petgScore}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded">
                      <div className="h-full bg-cyan-400 rounded" style={{ width: `${Math.min(100, item.petgScore)}%` }} />
                    </div>

                    <div className="flex justify-between text-slate-300 pt-1">
                      <span>TPU:</span> <span className="text-emerald-400 font-bold">{item.tpuScore}</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded">
                      <div className="h-full bg-emerald-400 rounded" style={{ width: `${Math.min(100, item.tpuScore)}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Test Setup Parameters */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm font-mono uppercase text-[#ff5500]">Testing Rig Parameters</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              {experiment.testParameters.map((param, idx) => (
                <div key={idx} className={`p-3 rounded-lg border ${
                  isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-slate-400 text-[10px]">{param.label}</div>
                  <div className="font-bold text-slate-900 mt-1">{param.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className={`px-6 py-4 flex items-center justify-end border-t ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
        }`}>
          <button
            onClick={onClose}
            className="py-2.5 px-6 rounded-lg text-xs font-mono font-bold bg-[#0a192f] text-white hover:bg-[#ff5500] transition-colors"
          >
            CLOSE EXPERIMENT SHEET
          </button>
        </div>
      </div>
    </div>
  );
};
