import React from 'react';
import { Instagram, Linkedin, MessageCircle, MapPin, ExternalLink, ArrowUp, Compass } from 'lucide-react';

interface FooterProps {
  isBlueprintMode: boolean;
  onToggleBlueprint: () => void;
  onSelectSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  isBlueprintMode,
  onToggleBlueprint,
  onSelectSection,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t transition-colors duration-300 font-sans ${
      isBlueprintMode 
        ? 'bg-[#0a1628] border-cyan-500/30 text-slate-200' 
        : 'bg-[#333333] border-slate-700 text-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Brand, Mission Quote, Socials & Map Box */}
          <div className="lg:col-span-6 space-y-6 lg:pr-8 lg:border-r border-white/10">
            
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              {/* Brand Logo Stack */}
              <div className="border-l-2 border-[#FF5F1F] pl-3 py-0.5">
                <span className="block font-black text-white text-base tracking-wider uppercase leading-tight font-sans">
                  DINESH<br />TOYSS<br />STEM LAB
                </span>
              </div>

              {/* Mission Statement */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md font-normal">
                Our educators no longer believe that subjects like programming and robotics are recreational or extra-curricular activities. They are crucial educational tools to develop the necessary survival skills of the 21st century.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5F1F] text-white flex items-center justify-center transition-all hover:scale-110 shadow"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5F1F] text-white flex items-center justify-center transition-all hover:scale-110 shadow"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/918200459616" 
                target="_blank" 
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#FF5F1F] text-white flex items-center justify-center transition-all hover:scale-110 shadow"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

            {/* Embedded Google Map Preview Box */}
            <div className="relative rounded-xl overflow-hidden border border-slate-600/60 bg-slate-800/80 shadow-inner h-44 sm:h-48 group">
              {/* Map background graphic */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-700"
                style={{ 
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')` 
                }}
              />
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px]"></div>

              {/* Top Left Open in Maps badge */}
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="absolute top-3 left-3 bg-white text-slate-900 hover:bg-slate-100 text-[11px] font-bold px-3 py-1.5 rounded-md shadow-md flex items-center gap-1.5 transition-colors z-10"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3 h-3 text-slate-600" />
              </a>

              {/* Map Pin Indicator */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 pointer-events-none z-10">
                <div className="relative flex flex-col items-center animate-bounce">
                  <MapPin className="w-8 h-8 text-red-500 fill-red-500 drop-shadow-md" />
                </div>
                <div className="bg-black/80 backdrop-blur-md text-white font-bold text-xs px-3 py-1 rounded-md mt-1 border border-white/20 shadow-lg">
                  The STEM Educators - Dinesh Toyss
                </div>
              </div>

              {/* Bottom map overlay credits */}
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] text-white/80 font-mono bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm">
                <span>Google Map Data ©2026</span>
                <span className="hidden sm:inline">STEM Lab Headquarters</span>
              </div>
            </div>

          </div>

          {/* Right Columns Grid: Engage with TSE & Projects Nav */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">

            {/* Engage with TSE Column */}
            <div className="space-y-4">
              <h3 className="font-bold text-white text-lg tracking-tight">
                Engage with TSE
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-normal">
                <div className="text-slate-200 leading-snug">
                  <span className="block text-slate-400 text-[11px] uppercase font-mono font-semibold">Contact:</span>
                  <a href="tel:+918200459616" className="hover:text-[#FF5F1F] transition-colors">+91 8200459616</a>
                </div>
                <div className="text-slate-200 leading-snug break-all">
                  <span className="block text-slate-400 text-[11px] uppercase font-mono font-semibold">Email:</span>
                  <a href="mailto:dineshtoyss@gmail.com" className="hover:text-[#FF5F1F] transition-colors">dineshtoyss@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Quick Links / Projects Column */}
            <div className="space-y-4">
              <h3 className="font-bold text-white text-lg tracking-tight">
                Explore Options
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-normal">
                <li>
                  <button onClick={() => onSelectSection('projects')} className="hover:text-[#FF5F1F] transition-colors font-medium">
                    → Projects
                  </button>
                </li>
                <li>
                  <button onClick={() => onSelectSection('classroom')} className="hover:text-[#FF5F1F] transition-colors font-medium">
                    → Workshops
                  </button>
                </li>
                <li>
                  <button onClick={() => onSelectSection('services')} className="hover:text-[#FF5F1F] transition-colors font-medium">
                    → Services
                  </button>
                </li>
                <li>
                  <button onClick={() => onSelectSection('toybox')} className="hover:text-[#FF5F1F] transition-colors font-medium">
                    → Shop
                  </button>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* Footer Bottom copyright & back to top */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Dinesh Toyss • The STEM Educators. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onToggleBlueprint}
              className="hover:text-[#FF5F1F] text-slate-300 flex items-center gap-1.5 transition-colors font-mono text-[11px]"
            >
              <Compass className="w-3.5 h-3.5 text-[#FF5F1F]" />
              <span>{isBlueprintMode ? 'BLUEPRINT MODE ON' : 'BLUEPRINT MODE OFF'}</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-800 hover:bg-[#FF5F1F] text-white rounded-md transition-colors shadow"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};


