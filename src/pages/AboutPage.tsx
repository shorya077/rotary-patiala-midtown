import { useState } from 'react';
import {
  DIRECTORY_THEME,
  OFFICE_BEARERS_2026_2027,
  PATRONS_2026_2027,
  BOARD_OF_DIRECTORS_2026_2027,
  VICE_PRESIDENTS_2026_2027,
  CLUB_CHIEF_ADVISORS_2026_2027,
  COMMITTEES_2026_2027
} from '../data/teamDirectory';
import { Target, Eye, Heart, ShieldCheck, Sparkles, Phone, Search, Users, Award, Briefcase, UserCheck } from 'lucide-react';

interface AboutPageProps {
  onOpenVolunteer: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenVolunteer }) => {
  const [activeTab, setActiveTab] = useState<'office' | 'board' | 'vps' | 'advisors' | 'committees'>('office');
  const [committeeSearch, setCommitteeSearch] = useState('');

  const filteredCommittees = COMMITTEES_2026_2027.filter(
    (item) =>
      item.committee.toLowerCase().includes(committeeSearch.toLowerCase()) ||
      item.chairman.toLowerCase().includes(committeeSearch.toLowerCase()) ||
      item.viceChairman.toLowerCase().includes(committeeSearch.toLowerCase())
  );

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. Page Header */}
      <section className="rotary-gradient-bg text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 font-extrabold text-xs px-4 py-1.5 rounded-full border border-amber-400/40 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Theme: {DIRECTORY_THEME.motto} ({DIRECTORY_THEME.year})</span>
          </div>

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

      {/* 3. Official Club Directory (Text-Based - No Photographs) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {/* Directory Title Banner */}
          <div className="bg-[#0B2545] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b-4 border-amber-400">
            <div>
              <span className="text-xs font-extrabold uppercase text-amber-400 tracking-wider">
                Official Directory ({DIRECTORY_THEME.year})
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                ROTARY CLUB PATIALA MIDTOWN
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Theme: <strong className="text-amber-300">{DIRECTORY_THEME.motto}</strong> • RID 3090
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold bg-amber-400/20 text-amber-300 px-4 py-2 rounded-xl border border-amber-400/30">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Official Leadership Roster</span>
            </div>
          </div>

          {/* Directory Tab Selector */}
          <div className="bg-slate-100 p-3 sm:p-4 border-b border-slate-200 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold">
            <button
              onClick={() => setActiveTab('office')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'office'
                  ? 'bg-[#00246B] text-white shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Key Office Bearers</span>
            </button>

            <button
              onClick={() => setActiveTab('board')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'board'
                  ? 'bg-[#00246B] text-white shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Users className="w-4 h-4 text-amber-400" />
              <span>Board of Directors ({BOARD_OF_DIRECTORS_2026_2027.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('vps')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'vps'
                  ? 'bg-[#00246B] text-white shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <UserCheck className="w-4 h-4 text-amber-400" />
              <span>Vice Presidents ({VICE_PRESIDENTS_2026_2027.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('advisors')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'advisors'
                  ? 'bg-[#00246B] text-white shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Briefcase className="w-4 h-4 text-amber-400" />
              <span>Patrons & Chief Advisors</span>
            </button>

            <button
              onClick={() => setActiveTab('committees')}
              className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === 'committees'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Sparkles className="w-4 h-4 text-blue-900" />
              <span>Committees ({COMMITTEES_2026_2027.length})</span>
            </button>
          </div>

          {/* Directory Content Area */}
          <div className="p-6 sm:p-8 space-y-6">

            {/* 1. Office Bearers */}
            {activeTab === 'office' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {OFFICE_BEARERS_2026_2027.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-start gap-3 hover:border-amber-400 hover:bg-amber-50/50 transition-all shadow-sm"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#00246B] text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-600">
                          {item.title}
                        </p>
                        <h4 className="text-base font-extrabold text-slate-900 leading-tight">
                          {item.name}
                        </h4>
                        {item.phone && (
                          <div className="pt-1 flex items-center gap-1.5 text-xs text-blue-900 font-semibold">
                            <Phone className="w-3.5 h-3.5 text-amber-500" />
                            <a href={`tel:${item.phone.replace(/[^0-9]/g, '')}`} className="hover:underline">
                              {item.phone}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Board of Directors */}
            {activeTab === 'board' && (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">
                  Board of Directors (2026-2027)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {BOARD_OF_DIRECTORS_2026_2027.map((name, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center gap-3 hover:border-blue-500 transition-all"
                    >
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-[#00246B] font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-800">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Vice Presidents */}
            {activeTab === 'vps' && (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2">
                  Vice Presidents (2026-2027)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {VICE_PRESIDENTS_2026_2027.map((name, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center gap-3 hover:border-amber-400 transition-all"
                    >
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 font-bold text-xs flex items-center justify-center shrink-0">
                        VP {idx + 1}
                      </span>
                      <span className="text-sm font-bold text-slate-800">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Patrons & Chief Advisors */}
            {activeTab === 'advisors' && (
              <div className="space-y-8">
                {/* Patrons */}
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2 mb-3">
                    Patrons
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PATRONS_2026_2027.map((name, idx) => (
                      <div
                        key={idx}
                        className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-3"
                      >
                        <span className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-extrabold text-slate-900">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Club Chief Advisors */}
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 border-b border-slate-200 pb-2 mb-3">
                    Club Chief Advisors
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {CLUB_CHIEF_ADVISORS_2026_2027.map((name, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl flex items-center gap-3"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#00246B] text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-bold text-slate-800">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 5. Committee Leadership */}
            {activeTab === 'committees' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Committees, Chairmen & Vice Chairmen ({filteredCommittees.length})
                    </h3>
                    <p className="text-xs text-slate-500">Official committee leadership for 2026-2027</p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Search committee or leader..."
                      value={committeeSearch}
                      onChange={(e) => setCommitteeSearch(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#0B2545] text-amber-300 uppercase tracking-wider font-extrabold border-b border-blue-900">
                        <th className="py-3 px-4 rounded-tl-xl">#</th>
                        <th className="py-3 px-4">Name of the Committee</th>
                        <th className="py-3 px-4">Chairman</th>
                        <th className="py-3 px-4 rounded-tr-xl">Vice Chairman</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800 font-medium">
                      {filteredCommittees.map((item, idx) => (
                        <tr key={idx} className="hover:bg-amber-50/60 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-400">{idx + 1}</td>
                          <td className="py-3 px-4 font-extrabold text-[#00246B]">{item.committee}</td>
                          <td className="py-3 px-4 font-semibold text-slate-900 bg-amber-100/30">
                            {item.chairman || '—'}
                          </td>
                          <td className="py-3 px-4 text-slate-700">
                            {item.viceChairman || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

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
              Contact Rotary Midtown
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
