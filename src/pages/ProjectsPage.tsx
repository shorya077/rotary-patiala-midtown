import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/mockData';
import type { Project } from '../types';
import { Building2, CheckCircle2, ArrowRight, HeartHandshake } from 'lucide-react';

interface ProjectsPageProps {
  onSelectProject: (project: Project) => void;
  onOpenVolunteer: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectProject, onOpenVolunteer }) => {
  const [selectedCat, setSelectedCat] = useState<'all' | 'medical' | 'women' | 'community' | 'youth'>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'medical', label: 'Medical Camps' },
    { id: 'women', label: 'Women Empowerment' },
    { id: 'community', label: 'Community Welfare' },
    { id: 'youth', label: 'Youth Initiatives' },
  ];

  const filteredProjects = selectedCat === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === selectedCat);

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. Page Banner */}
      <section className="rotary-gradient-bg text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="bg-amber-400/20 text-amber-300 font-extrabold text-xs px-3.5 py-1.5 rounded-full border border-amber-400/40 uppercase">
            Community Transformation
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Our Social Projects</h1>
          <p className="text-sm sm:text-base text-slate-200">
            Explore our continuous service initiatives bringing healthcare, empowerment, and aid to Patiala.
          </p>
        </div>
      </section>

      {/* 2. Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id as any)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#00246B] text-white shadow-lg scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col group"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#00246B] text-amber-300 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
                    {proj.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {proj.description}
                  </p>

                  {proj.partner && (
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs text-slate-700 flex items-center gap-2 font-medium">
                      <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Partner: <strong>{proj.partner}</strong></span>
                    </div>
                  )}
                </div>

                {/* Features Snippet */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-slate-400 uppercase">Key Features</p>
                  <ul className="space-y-1">
                    {proj.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    onClick={() => onSelectProject(proj)}
                    className="bg-[#00246B] hover:bg-blue-900 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>

                  <button
                    onClick={onOpenVolunteer}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>Volunteer</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
