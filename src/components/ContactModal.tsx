import React, { useState } from 'react';
import { X, Calendar, Mail, CheckCircle2, Send, Wrench, GraduationCap, Building } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  isBlueprintMode: boolean;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  isBlueprintMode,
}) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    role: 'STEM Educator',
    interest: 'Book STEM Classroom Workshop / PD',
    gradeLevels: 'Middle School (Grades 6-8)',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden my-auto ${
        isBlueprintMode 
          ? 'bg-[#0b192c] border-cyan-500/50 text-white' 
          : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Modal Header */}
        <div className={`px-6 py-4 flex items-center justify-between border-b ${
          isBlueprintMode ? 'bg-slate-900 border-cyan-500/30' : 'bg-slate-900 text-white'
        }`}>
          <div className="flex items-center gap-2 font-mono text-xs">
            <Mail className="w-4 h-4 text-[#ff5500]" />
            <span className="font-bold text-[#ff5500]">MAKER LAB :: WORKSHOP & CONSULTING INQUIRY</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-12 text-center space-y-4 font-mono">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900">Inquiry Transmitted!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-bold text-[#ff5500]">{formData.fullName}</span>. Your inquiry regarding <span className="font-semibold">{formData.interest}</span> has been logged into our Maker Lab queue. We will contact you within 24 hours with syllabus specs and scheduling options.
              </p>
              <button
                onClick={onClose}
                className="mt-4 py-2.5 px-6 rounded-lg font-bold text-xs bg-[#0a192f] text-white hover:bg-[#ff5500] transition-colors"
              >
                RETURN TO PORTFOLIO
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Eleanor Vance"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="evance@school.edu"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Organization / School
                  </label>
                  <input
                    type="text"
                    placeholder="Innovation Academy K-12"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                    Your Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] outline-none bg-white"
                  >
                    <option value="STEM Educator">STEM Educator / Teacher</option>
                    <option value="School Principal / Director">School Administrator / Principal</option>
                    <option value="Maker Space Coordinator">Maker Space Coordinator</option>
                    <option value="EdTech Founder">EdTech Founder / Product Manager</option>
                    <option value="Science Museum Curator">Science Museum Curator</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                  Service / Collaboration Interest
                </label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] outline-none bg-white"
                >
                  <option value="Book STEM Classroom Workshop / PD">Book STEM Workshop or Educator PD Seminar</option>
                  <option value="Inquire About Educational Toy CAD Licensing">Inquire About Educational Toy CAD File Licensing</option>
                  <option value="Custom 3D Product Design & Prototyping">Custom 3D Educational Product Prototyping</option>
                  <option value="Keynote Speaker Engagement">Keynote Speaker / STEM Maker Workshop Host</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
                  Project Brief & Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your school's 3D printer lab setup, student count, or custom product design goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-2.5 rounded-lg border text-xs font-mono border-slate-300 focus:border-[#ff5500] focus:ring-1 focus:ring-[#ff5500] outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl font-mono text-xs font-bold flex items-center justify-center gap-2 bg-[#ff5500] text-white hover:bg-[#e04a00] transition-all shadow-md shadow-orange-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'TRANSMITTING TO MAKER LAB...' : 'TRANSMIT INQUIRY TO MAKER LAB'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
