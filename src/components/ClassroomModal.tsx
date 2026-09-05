import React, { useState } from 'react';
import { WorkshopItem, GalleryModalData } from '../types';
import { X, GraduationCap, Clock, BookOpen, CheckCircle2, Download, Users, Quote, FileText, ZoomIn } from 'lucide-react';

interface ClassroomModalProps {
  workshop: WorkshopItem | null;
  onClose: () => void;
  isBlueprintMode: boolean;
  onOpenContact: () => void;
  onOpenGallery?: (data: GalleryModalData) => void;
}

export const ClassroomModal: React.FC<ClassroomModalProps> = ({
  workshop,
  onClose,
  isBlueprintMode,
  onOpenContact,
  onOpenGallery,
}) => {
  if (!workshop) return null;

  const [downloadingLesson, setDownloadingLesson] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadLesson = () => {
    setDownloadingLesson(true);
    setTimeout(() => {
      setDownloadingLesson(false);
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
        {/* Modal Header */}
        <div className={`px-6 py-4 flex items-center justify-between border-b ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-900 text-white'
        }`}>
          <div className="flex items-center gap-2 font-mono text-xs">
            <GraduationCap className="w-4 h-4 text-[#ff5500]" />
            <span className="font-bold text-[#ff5500]">THE CLASSROOM :: CURRICULUM SYLLABUS</span>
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
          {/* Main Title & Banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div 
              onClick={() => {
                if (onOpenGallery) {
                  onOpenGallery({
                    title: workshop.title,
                    subtitle: workshop.subtitle,
                    images: workshop.galleryImages || [workshop.image]
                  });
                }
              }}
              className="md:col-span-5 relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800 cursor-pointer group"
            >
              <img 
                src={workshop.image} 
                alt={workshop.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 bg-[#ff5500] text-white px-2 py-0.5 rounded text-[10px] font-mono font-bold">
                {workshop.format}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-1.5 text-white font-mono text-xs font-bold uppercase tracking-wider">
                <div className="p-2.5 rounded-full bg-[#ff5500] text-white shadow-lg">
                  <ZoomIn className="w-5 h-5" />
                </div>
                <span className="bg-black/70 px-2.5 py-0.5 rounded text-[10px]">
                  Expand Photos ({workshop.galleryImages?.length || 1})
                </span>
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-900 font-bold border border-slate-200">
                  {workshop.targetAudience}
                </span>
                <span className="text-slate-400">•</span>
                <span className="font-semibold text-slate-600 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#ff5500]" />
                  {workshop.duration}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{workshop.title}</h2>
              <p className="text-xs font-mono text-[#ff5500] font-semibold">{workshop.subtitle}</p>
              <p className={`text-sm leading-relaxed ${isBlueprintMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {workshop.description}
              </p>

              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-600 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>NGSS ALIGNMENT: {workshop.ngssAlignment}</span>
              </div>
            </div>
          </div>

          {/* Curriculum Sessions Breakdown */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm uppercase font-mono text-[#ff5500] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>Curriculum Session Breakdown</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {workshop.curriculumModules.map((mod) => (
                <div key={mod.session} className={`p-3.5 rounded-xl border text-xs space-y-1 ${
                  isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between font-mono font-bold text-slate-900">
                    <span className="text-[#ff5500]">SESSION {mod.session}</span>
                    <span className="text-slate-500">{mod.title}</span>
                  </div>
                  <p className={isBlueprintMode ? 'text-slate-300' : 'text-slate-600'}>{mod.topic}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Required Materials & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Learning Outcomes */}
            <div className={`p-4 rounded-xl border space-y-2 text-xs ${
              isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
            }`}>
              <h4 className="font-bold font-mono text-slate-900 uppercase">Key Learning Outcomes</h4>
              <ul className="space-y-1.5 list-disc pl-4 text-slate-600">
                {workshop.outcomes.map((out, idx) => (
                  <li key={idx} className={isBlueprintMode ? 'text-slate-300' : 'text-slate-700'}>{out}</li>
                ))}
              </ul>
            </div>

            {/* Required Materials */}
            <div className={`p-4 rounded-xl border space-y-2 text-xs ${
              isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
            }`}>
              <h4 className="font-bold font-mono text-slate-900 uppercase">Lab Materials & Equipment</h4>
              <ul className="space-y-1.5 list-disc pl-4 text-slate-600">
                {workshop.requiredMaterials.map((mat, idx) => (
                  <li key={idx} className={isBlueprintMode ? 'text-slate-300' : 'text-slate-700'}>{mat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Educator Testimonial Callout if present */}
          {workshop.testimonial && (
            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2 border border-slate-800">
              <div className="flex items-center gap-2 text-[#ff5500]">
                <Quote className="w-4 h-4" />
                <span className="font-mono text-xs font-bold uppercase">Educator Testimonial</span>
              </div>
              <p className="text-sm italic text-slate-200">"{workshop.testimonial.quote}"</p>
              <div className="text-xs font-mono text-slate-400">
                — {workshop.testimonial.author}, <span className="text-[#ff5500]">{workshop.testimonial.role}</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className={`px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-50 border-slate-200'
        }`}>
          <button
            onClick={handleDownloadLesson}
            disabled={downloadingLesson}
            className="w-full sm:w-auto py-2.5 px-5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 bg-slate-900 text-white hover:bg-slate-800 transition-all border border-slate-700"
          >
            <Download className="w-4 h-4 text-[#ff5500]" />
            <span>
              {downloadingLesson ? 'PACKAGING LESSON PLAN PDF...' : downloadSuccess ? '✓ LESSON PLAN DOWNLOADED' : 'DOWNLOAD SAMPLE SYLLABUS PDF'}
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
            <span>BOOK WORKSHOP FOR YOUR SCHOOL</span>
          </button>
        </div>
      </div>
    </div>
  );
};
