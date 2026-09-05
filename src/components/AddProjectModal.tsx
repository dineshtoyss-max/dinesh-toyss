import React, { useState } from 'react';
import { X, FolderPlus, Image as ImageIcon, Link as LinkIcon, Plus, Sparkles, Check, Trash2 } from 'lucide-react';
import { ProjectItem } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: ProjectItem) => void;
}

const SAMPLE_PRESET_IMAGES = [
  {
    label: 'STEM Workshop / Classroom',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: '3D Printer / Lab',
    url: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'Robotics & Hardware',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80'
  },
  {
    label: 'DIY Electronics',
    url: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=800&q=80'
  }
];

export const AddProjectModal: React.FC<AddProjectModalProps> = ({
  isOpen,
  onClose,
  onAddProject,
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [badge, setBadge] = useState('NEW INNOVATION');
  const [description, setDescription] = useState('');
  const [mediaUrls, setMediaUrls] = useState<string[]>(['']);
  const [selectedPreset, setSelectedPreset] = useState<string>(SAMPLE_PRESET_IMAGES[0].url);

  if (!isOpen) return null;

  const handleAddMediaField = () => {
    setMediaUrls([...mediaUrls, '']);
  };

  const handleUpdateMediaField = (index: number, val: string) => {
    const updated = [...mediaUrls];
    updated[index] = val;
    setMediaUrls(updated);
  };

  const handleRemoveMediaField = (index: number) => {
    if (mediaUrls.length <= 1) {
      setMediaUrls(['']);
      return;
    }
    setMediaUrls(mediaUrls.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Filter valid URLs or fallback to selected preset image
    const validUrls = mediaUrls.map(u => u.trim()).filter(Boolean);
    const finalImages = validUrls.length > 0 ? validUrls : [selectedPreset];

    const newProject: ProjectItem = {
      id: `proj-custom-${Date.now()}`,
      title: title.trim(),
      category: 'Projects',
      subtitle: subtitle.trim() || 'Interactive STEM Exhibit & Innovation',
      badge: badge.trim().toUpperCase() || 'PROJECT',
      image: finalImages[0],
      galleryImages: finalImages,
      description: description.trim() || 'Designed and fabricated for experiential STEM learning.',
      highlights: [],
      toolsUsed: []
    };

    onAddProject(newProject);
    
    // Reset fields
    setTitle('');
    setSubtitle('');
    setBadge('NEW INNOVATION');
    setDescription('');
    setMediaUrls(['']);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border-2 border-[#002B5B] dark:border-cyan-500/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#002B5B] text-white">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#FF5F1F] rounded-lg text-white">
              <FolderPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-wide uppercase">
                Add New Project (नया प्रोजेक्ट जोड़ें)
              </h3>
              <p className="text-xs text-slate-300 font-mono">
                Create & Publish STEM Exhibits or Innovations
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-slate-800 dark:text-slate-100 text-sm">
          {/* Project Title */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#002B5B] dark:text-cyan-300 mb-1">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Smart Solar Tracker STEM Exhibit"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium focus:border-[#FF5F1F] outline-none"
            />
          </div>

          {/* Subtitle & Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#002B5B] dark:text-cyan-300 mb-1">
                Badge Category Label
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="e.g. SOLAR TECH, CCL EXHIBIT"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono font-bold uppercase focus:border-[#FF5F1F] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-bold uppercase text-[#002B5B] dark:text-cyan-300 mb-1">
                Subtitle / One-Line Summary
              </label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Automated Dual-Axis Solar Model for Schools"
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium focus:border-[#FF5F1F] outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase text-[#002B5B] dark:text-cyan-300 mb-1">
              Project Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a brief overview of the project, mechanics, or learning outcomes..."
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium focus:border-[#FF5F1F] outline-none resize-none"
            />
          </div>

          {/* Media Links / Photos / Videos */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold uppercase text-[#002B5B] dark:text-cyan-300 flex items-center gap-1.5">
                <LinkIcon className="w-4 h-4 text-[#FF5F1F]" />
                <span>Media & Photos (Image URL, YouTube, Instagram)</span>
              </label>
              <button
                type="button"
                onClick={handleAddMediaField}
                className="text-xs font-mono font-bold text-[#FF5F1F] hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add URL</span>
              </button>
            </div>

            <div className="space-y-2">
              {mediaUrls.map((url, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => handleUpdateMediaField(idx, e.target.value)}
                    placeholder="https://... (Image URL, YouTube video / Shorts, or Instagram Reel)"
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-mono focus:border-[#FF5F1F] outline-none"
                  />
                  {mediaUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMediaField(idx)}
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                      title="Remove field"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Sample Presets */}
            <div className="pt-2">
              <span className="text-[11px] font-mono text-slate-500 uppercase font-bold block mb-1.5">
                Or pick a default sample image:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAMPLE_PRESET_IMAGES.map((preset, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(preset.url);
                      if (!mediaUrls[0]) {
                        handleUpdateMediaField(0, preset.url);
                      }
                    }}
                    className={`p-1.5 rounded-lg border-2 text-left transition-all ${
                      selectedPreset === preset.url
                        ? 'border-[#FF5F1F] bg-[#FF5F1F]/5 ring-1 ring-[#FF5F1F]'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="w-full h-14 object-cover rounded mb-1"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[10px] font-mono font-bold line-clamp-1 block text-slate-700 dark:text-slate-300">
                      {preset.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-xs font-bold uppercase hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#FF5F1F] hover:bg-orange-600 text-white font-mono text-xs font-bold uppercase shadow-lg hover:shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish Project</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
