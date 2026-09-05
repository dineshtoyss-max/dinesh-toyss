/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesGoodsSection } from './components/ServicesGoodsSection';
import { BentoSection } from './components/BentoSection';
import { ToyBoxModal } from './components/ToyBoxModal';
import { ClassroomModal } from './components/ClassroomModal';
import { RDLabModal } from './components/RDLabModal';
import { SlicerCalculatorModal } from './components/SlicerCalculatorModal';
import { ContactModal } from './components/ContactModal';
import { ImageGalleryModal } from './components/ImageGalleryModal';
import { Footer } from './components/Footer';

import { ToyItem, WorkshopItem, RDExperiment, SectionFilter, GalleryModalData } from './types';
import { TOY_ITEMS, WORKSHOP_ITEMS, RD_EXPERIMENTS } from './data/portfolioData';

export default function App() {
  const [isBlueprintMode, setIsBlueprintMode] = useState<boolean>(false);
  const [selectedFilter, setSelectedFilter] = useState<SectionFilter>('All');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Modals state
  const [selectedToy, setSelectedToy] = useState<ToyItem | null>(null);
  const [selectedWorkshop, setSelectedWorkshop] = useState<WorkshopItem | null>(null);
  const [selectedRD, setSelectedRD] = useState<RDExperiment | null>(null);
  const [isSlicerModalOpen, setIsSlicerModalOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);
  const [galleryModalData, setGalleryModalData] = useState<GalleryModalData | null>(null);

  const handleSelectSection = (sectionId: string) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (sectionId === 'contact') {
      setIsContactModalOpen(true);
    } else if (sectionId === 'toybox') {
      setSelectedFilter('The Toy Box');
    } else if (sectionId === 'classroom') {
      setSelectedFilter('The Classroom');
    } else if (sectionId === 'projects') {
      setSelectedFilter('Projects');
    } else if (sectionId === 'skills') {
      setSelectedFilter('Skills Grid');
    } else if (sectionId === 'hero') {
      setSelectedFilter('All');
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 selection:bg-[#ff5500] selection:text-white ${
      isBlueprintMode ? 'bg-[#0b192c]' : 'bg-white text-slate-900'
    }`}>
      {/* Navigation Header */}
      <Header
        isBlueprintMode={isBlueprintMode}
        onToggleBlueprint={() => setIsBlueprintMode(!isBlueprintMode)}
        onOpenContact={() => setIsContactModalOpen(true)}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
      />

      {/* Main Content Area - Render only the active page section */}
      <main className="min-h-[70vh]">
        {/* Home View */}
        {(activeSection === 'hero' || activeSection === 'contact') && (
          <Hero
            isBlueprintMode={isBlueprintMode}
            onSelectSection={handleSelectSection}
            onOpenSlicerModal={() => setIsSlicerModalOpen(true)}
            onOpenContact={() => setIsContactModalOpen(true)}
            onOpenGallery={(data) => setGalleryModalData(data)}
          />
        )}

        {/* Services View */}
        {activeSection === 'services' && (
          <ServicesGoodsSection
            isBlueprintMode={isBlueprintMode}
            onOpenContact={() => setIsContactModalOpen(true)}
            onOpenGallery={(data) => setGalleryModalData(data)}
          />
        )}

        {/* Shop / Workshops / Projects / Skills View */}
        {(activeSection === 'toybox' || activeSection === 'classroom' || activeSection === 'projects' || activeSection === 'skills') && (
          <BentoSection
            isBlueprintMode={isBlueprintMode}
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
            onOpenToyModal={(toy) => setSelectedToy(toy)}
            onOpenWorkshopModal={(workshop) => setSelectedWorkshop(workshop)}
            onOpenRDModal={(exp) => setSelectedRD(exp)}
            onOpenContact={() => setIsContactModalOpen(true)}
            onOpenGallery={(data) => setGalleryModalData(data)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        isBlueprintMode={isBlueprintMode}
        onToggleBlueprint={() => setIsBlueprintMode(!isBlueprintMode)}
        onSelectSection={handleSelectSection}
      />

      {/* Image Gallery Lightbox Modal */}
      <ImageGalleryModal
        isOpen={!!galleryModalData}
        onClose={() => setGalleryModalData(null)}
        data={galleryModalData}
      />

      {/* Modals & Inspection Drawers */}
      <ToyBoxModal
        toy={selectedToy}
        onClose={() => setSelectedToy(null)}
        isBlueprintMode={isBlueprintMode}
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenGallery={(data) => setGalleryModalData(data)}
      />

      <ClassroomModal
        workshop={selectedWorkshop}
        onClose={() => setSelectedWorkshop(null)}
        isBlueprintMode={isBlueprintMode}
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenGallery={(data) => setGalleryModalData(data)}
      />

      <RDLabModal
        experiment={selectedRD}
        onClose={() => setSelectedRD(null)}
        isBlueprintMode={isBlueprintMode}
      />

      <SlicerCalculatorModal
        isOpen={isSlicerModalOpen}
        onClose={() => setIsSlicerModalOpen(false)}
        isBlueprintMode={isBlueprintMode}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        isBlueprintMode={isBlueprintMode}
      />
    </div>
  );
}
