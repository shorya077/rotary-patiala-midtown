import React from 'react';
import type { Project } from '../types';
import { X, MapPin, Building2, CheckCircle2, Heart, Award } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenVolunteer: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenVolunteer }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        
        {/* Header Banner */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
            <span className="self-start text-xs font-bold uppercase tracking-wider bg-amber-400 text-slate-950 px-3 py-1 rounded-full mb-2 shadow">
              {project.category} Initiative
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950 text-white p-2 rounded-full backdrop-blur-md transition-all cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Metadata badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase">Location</p>
                <p className="text-xs font-semibold text-slate-800">{project.location}</p>
              </div>
            </div>

            {project.partner && (
              <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <Building2 className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Collab Partner</p>
                  <p className="text-xs font-semibold text-slate-800">{project.partner}</p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Project Overview</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{project.fullDescription}</p>
          </div>

          {/* Impact Metrics */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Community Impact Metrics
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {project.impactStats.map((stat, idx) => (
                <div key={idx} className="bg-blue-900 text-white p-3.5 rounded-2xl text-center shadow-md">
                  <p className="text-xl sm:text-2xl font-extrabold text-amber-400">{stat.value}</p>
                  <p className="text-[11px] font-medium text-slate-200 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Deliverables / Features */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Key Deliverables & Services</h3>
            <ul className="space-y-2.5">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={() => {
                onClose();
                onOpenVolunteer();
              }}
              className="w-full sm:w-auto bg-[#00246B] hover:bg-blue-900 text-white font-bold text-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Volunteer for this Project</span>
            </button>
            <button
              onClick={onClose}
              className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
