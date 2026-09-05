import React from 'react';
import { Layers, Calendar, Compass, Atom } from 'lucide-react';

interface HeaderProps {
  isBlueprintMode: boolean;
  onToggleBlueprint: () => void;
  onOpenContact: () => void;
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isBlueprintMode,
  onToggleBlueprint,
  onOpenContact,
  activeSection,
  onSelectSection,
}) => {
  const navItems = [
    { id: 'hero', label: 'HOME' },
    { id: 'classroom', label: 'WORKSHOPS' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'toybox', label: 'SHOP' },
    { id: 'contact', label: 'CONTACT' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 border-b ${
      isBlueprintMode 
        ? 'bg-[#001f42]/95 border-cyan-400 text-white' 
        : 'bg-white/95 border-slate-200 text-slate-900 shadow-sm'
    } backdrop-blur-md`}>
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand / Logo (India STEM Foundation layout style) */}
        <button 
          onClick={() => onSelectSection('hero')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-10 h-10 bg-[#002B5B] rounded-sm flex items-center justify-center text-white shadow-md group-hover:bg-[#f39c12] transition-colors">
            <Atom className="w-6 h-6 text-[#f39c12] group-hover:text-white transition-colors" />
          </div>
          <div className="flex flex-col">
            <span className={`font-black text-2xl tracking-tight uppercase leading-none ${
              isBlueprintMode ? 'text-white' : 'text-[#002B5B]'
            }`}>
              DINESH <span className="text-[#f39c12]">TOYSS</span>
            </span>
            <span className={`text-[10px] font-mono tracking-wider uppercase font-semibold mt-1 ${
              isBlueprintMode ? 'text-cyan-300' : 'text-slate-500'
            }`}>
              Celebrating STEM, 3D & Toys
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-bold tracking-wider">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                className={`transition-colors py-1 uppercase tracking-wider ${
                  isActive
                    ? 'text-[#f39c12] font-extrabold border-b-2 border-[#f39c12]'
                    : isBlueprintMode
                    ? 'text-slate-200 hover:text-cyan-400'
                    : 'text-slate-700 hover:text-[#f39c12]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Blueprint Mode Toggle */}
          <button
            onClick={onToggleBlueprint}
            className={`px-3 py-2 text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5 border transition-all ${
              isBlueprintMode
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-100 text-slate-800 border-slate-300 hover:border-[#f39c12] hover:text-[#f39c12]'
            }`}
            title="Toggle Blueprint View"
          >
            <Compass className={`w-3.5 h-3.5 ${isBlueprintMode ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">
              {isBlueprintMode ? 'CAD BLUEPRINT' : 'BLUEPRINT'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};


