import React from 'react';
import { CLUB_INFO, CLUB_STATS, PROJECTS_DATA, EVENTS_DATA } from '../data/mockData';
import type { Project, EventItem } from '../types';
import { Award, HeartPulse, Users, CheckCircle2, MapPin, Sparkles, ArrowRight, Heart, Calendar, ShieldCheck, ChevronRight, HandHeart, Quote, Star } from 'lucide-react';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onSelectProject: (project: Project) => void;
  onSelectEvent: (eventItem: EventItem) => void;
  onOpenVolunteer: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProject,
  onSelectEvent,
  onOpenVolunteer,
}) => {
  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award': return <Award className="w-8 h-8 text-amber-400" />;
      case 'HeartPulse': return <HeartPulse className="w-8 h-8 text-amber-400" />;
      case 'Users': return <Users className="w-8 h-8 text-amber-400" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-8 h-8 text-amber-400" />;
      default: return <Sparkles className="w-8 h-8 text-amber-400" />;
    }
  };

  const testimonials = [
    {
      quote: "Partnering with Rotary Club Patiala Midtown for free cardiac checkups enabled us to diagnose and treat over 400 rural patients early at Patiala Heart Hospital.",
      name: "Dr. G. S. Gill",
      title: "Senior Cardiologist, Patiala Heart Hospital",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200"
    },
    {
      quote: "Receiving a professional sewing machine from Rotary Midtown changed my life. Today, I earn independently and support my children's education in Patiala.",
      name: "Manpreet Kaur",
      title: "Beneficiary, Vocational Skill Drive",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    },
    {
      quote: "Our joint winter blanket distribution drives across Patiala night shelters bring real relief to hundreds of underprivileged families every single winter.",
      name: "S. Resham Singh",
      title: "President, Apna Farz Sewa Society",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center bg-[#0B2545] text-white overflow-hidden">
        {/* Background Banner Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero_banner.jpg"
            alt="Rotary Club Patiala Midtown Community Service"
            className="w-full h-full object-cover scale-105 filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#00246B]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl space-y-6">
            
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 px-4 py-1.5 rounded-full text-xs font-bold backdrop-blur-md animate-pulse-glow">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{CLUB_INFO.rid} • Community Service Organization</span>
            </div>

            {/* Main Headings */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-md">
              Serving Humanity, <br className="hidden sm:inline" />
              <span className="text-amber-400">Building Communities</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-200 font-medium leading-relaxed max-w-2xl drop-shadow">
              {CLUB_INFO.subheading}
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenVolunteer}
                className="rotary-gold-gradient text-slate-950 hover:brightness-110 font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-xl shadow-amber-500/25 flex items-center gap-2.5 hover:scale-105 transition-all cursor-pointer"
              >
                <Heart className="w-5 h-5 fill-slate-950" />
                <span>Join Us</span>
              </button>

              <button
                onClick={() => onNavigate('projects')}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/40 font-bold text-sm sm:text-base px-6 py-3.5 rounded-full backdrop-blur-md flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
              >
                <span>View Our Projects</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>

              <button
                onClick={() => onNavigate('about')}
                className="text-slate-300 hover:text-amber-300 font-semibold text-xs sm:text-sm underline underline-offset-4 transition-colors cursor-pointer px-2"
              >
                About Rotary Club
              </button>
            </div>

            {/* Location Pill */}
            <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-semibold text-amber-100">{CLUB_INFO.location}</span>
              </div>
              <span className="hidden sm:inline text-white/40">•</span>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Affiliation: {CLUB_INFO.rid}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Club Overview Snippet & Location Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-extrabold tracking-wider uppercase text-blue-900 bg-blue-100 px-3 py-1 rounded-full">
              About Our Organization
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Rotary Club of Patiala Midtown (RID 3090)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {CLUB_INFO.description}
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              Guided by the Rotary International philosophy of <strong className="text-slate-800">"Service Above Self"</strong>, our dedicated team of Rotarians works closely with healthcare professionals, civic leaders, and local communities in Patiala, Punjab.
            </p>
          </div>

          <div className="lg:col-span-4 bg-gradient-to-br from-[#0B2545] to-[#00246B] text-white p-6 rounded-2xl space-y-4 shadow-lg">
            <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Club Secretariat & Venue
            </h3>
            <div className="text-xs space-y-2 text-slate-200">
              <p className="font-semibold text-white">{CLUB_INFO.location}</p>
              <p>📅 Meetings: {CLUB_INFO.meetingDays}</p>
              <p>🏛️ Affiliation: {CLUB_INFO.rid}</p>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow"
            >
              Get Directions & Visit Us
            </button>
          </div>

        </div>
      </section>

      {/* 3. Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Our Community Impact in Numbers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Transforming lives across Patiala district through continuous dedication
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLUB_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/10 rounded-full blur-xl group-hover:bg-amber-400/20 transition-colors" />
              
              <div className="w-14 h-14 rounded-2xl bg-[#00246B] flex items-center justify-center mb-4 shadow-md">
                {getStatIcon(stat.icon)}
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight group-hover:text-blue-900 transition-colors">
                {stat.value}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider bg-amber-100 px-3 py-1 rounded-full">
              Social Welfare Initiatives
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Featured Community Projects
            </h2>
          </div>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs sm:text-sm font-bold text-[#00246B] hover:text-amber-600 flex items-center gap-1 cursor-pointer group"
          >
            <span>Explore All Projects</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.slice(0, 2).map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col group"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#00246B] text-amber-300 font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {proj.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(proj)}
                    className="text-xs font-bold text-[#00246B] hover:text-amber-600 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {proj.partner && (
                    <span className="text-[11px] text-slate-500 font-medium truncate max-w-[180px]">
                      🤝 {proj.partner}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Upcoming Mega Event Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0B2545] via-[#00246B] to-[#134074] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 font-extrabold text-xs px-3.5 py-1 rounded-full shadow">
                <Calendar className="w-3.5 h-3.5" />
                <span>Upcoming Flagship Camp</span>
              </div>
              
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {EVENTS_DATA[0].title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {EVENTS_DATA[0].description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-amber-300">
                <span>📅 {EVENTS_DATA[0].date}</span>
                <span>•</span>
                <span>⏰ {EVENTS_DATA[0].time}</span>
                <span>•</span>
                <span>📍 {EVENTS_DATA[0].location}</span>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onSelectEvent(EVENTS_DATA[0])}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all cursor-pointer"
                >
                  Register Free Now ({EVENTS_DATA[0].seatsAvailable} Seats Left)
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full h-48 sm:h-56 rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-xl">
                <img
                  src={EVENTS_DATA[0].image}
                  alt={EVENTS_DATA[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Testimonials & Community Voices */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-extrabold uppercase text-blue-900 bg-blue-100 px-3 py-1 rounded-full">
            Impact Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Voices from Our Community
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Hear from medical partners, project beneficiaries, and community leaders in Patiala
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-amber-400 opacity-60" />
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-amber-400" />
                <div>
                  <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">{t.name}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Call to Action Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-400 rounded-3xl p-8 sm:p-10 text-slate-950 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-black">
              Want to Make a Positive Difference in Patiala?
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-800">
              Join Rotary Club of Patiala Midtown as a volunteer, donor, or strategic partner.
            </p>
          </div>

          <button
            onClick={onOpenVolunteer}
            className="bg-[#00246B] hover:bg-blue-900 text-white font-extrabold text-sm px-8 py-3.5 rounded-full shadow-lg flex items-center gap-2.5 hover:scale-105 transition-transform cursor-pointer shrink-0"
          >
            <HandHeart className="w-5 h-5 text-amber-400" />
            <span>Become a Volunteer</span>
          </button>
        </div>
      </section>

    </div>
  );
};
