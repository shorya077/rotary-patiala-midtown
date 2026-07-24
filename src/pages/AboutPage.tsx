import React from 'react';
import { CLUB_INFO, LEADERSHIP_TEAM } from '../data/mockData';
import { Target, Eye, Heart, ShieldCheck, Mail } from 'lucide-react';

interface AboutPageProps {
  onOpenVolunteer: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenVolunteer }) => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Page Header */}
      <section className="rotary-gradient-bg text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="bg-amber-400/20 text-amber-300 font-extrabold text-xs px-4 py-1.5 rounded-full border border-amber-400/40 uppercase tracking-widest">
            {CLUB_INFO.rid} • Organization Profile
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white">Who We Are</h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
            "Rotary Club of Patiala Midtown works towards creating positive social change through sustainable community initiatives. Our mission is to serve society by supporting healthcare, education, empowerment, and humanitarian causes."
          </p>
        </div>
      </section>

      {/* 2. Mission, Vision, Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mission */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-4 hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To improve lives in Patiala by delivering free accessible healthcare, vocational skill training to women, youth leadership mentorship, and rapid humanitarian relief to vulnerable families.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-4 hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-[#00246B]">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              To build an inclusive, empowered, and resilient Patiala where every individual has access to quality medical care, economic opportunity, and educational growth regardless of background.
            </p>
          </div>

          {/* Core Values */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg space-y-4 hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Core Values</h3>
            <ul className="text-xs sm:text-sm text-slate-600 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Service Above Self
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Integrity & Financial Transparency
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Diversity & Inclusive Leadership
              </li>
              <li className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">✓</span> Sustainable Community Partnerships
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* 3. Leadership Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase text-blue-900 bg-blue-100 px-3 py-1 rounded-full">
            Executive Board (2025-26)
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Rotary Midtown Leadership
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Dedicated leaders driving social service and community welfare in Patiala
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP_TEAM.map((leader) => (
            <div
              key={leader.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col group"
            >
              <div className="h-60 w-full overflow-hidden relative bg-slate-100">
                <img
                  src={leader.avatar}
                  alt={leader.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 bg-[#00246B] text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  {leader.role}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{leader.name}</h3>
                  <p className="text-xs font-semibold text-blue-900">{leader.profession}</p>
                </div>

                <p className="text-xs text-slate-600 italic bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  "{leader.quote}"
                </p>

                {leader.email && (
                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="truncate">{leader.email}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Affiliation & Rotary District 3090 Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs">
              <ShieldCheck className="w-5 h-5" />
              <span>Rotary International District 3090</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Rooted in Global Heritage & Local Action
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              District 3090 encompasses clubs across Punjab, Haryana, and Himachal Pradesh. Rotary Club of Patiala Midtown has been a cornerstone of humanitarian action, sponsoring Rotaract youth chapters, free eye care clinics, and environmental green drives across Patiala.
            </p>
          </div>

          <div className="lg:col-span-4 text-center lg:text-right space-y-3">
            <button
              onClick={onOpenVolunteer}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm py-3.5 px-6 rounded-full shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              Become a Rotary Midtown Volunteer
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
