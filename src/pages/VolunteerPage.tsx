import React, { useState } from 'react';
import type { VolunteerApplication } from '../types';
import { CLUB_INFO } from '../data/mockData';
import { Heart, Send, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface VolunteerPageProps {
  onAddVolunteer: (application: VolunteerApplication) => void;
}

export const VolunteerPage: React.FC<VolunteerPageProps> = ({ onAddVolunteer }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interestArea: 'Medical Camps & Healthcare',
    message: '',
  });

  const [submittedApp, setSubmittedApp] = useState<VolunteerApplication | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const newApp: VolunteerApplication = {
      id: `vol-${Date.now()}`,
      name: formData.name,
      email: formData.email || 'N/A',
      phone: formData.phone,
      interestArea: formData.interestArea,
      message: formData.message,
      submittedAt: new Date().toLocaleString(),
      status: 'Pending',
    };

    onAddVolunteer(newApp);
    setSubmittedApp(newApp);

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
    });
  };

  const benefits = [
    { title: "Direct Community Impact", desc: "Participate in hands-on medical checkup camps, winter drives, and rural empowerment." },
    { title: "Leadership Development", desc: "Connect with district leaders, rotarians, and professionals across Punjab." },
    { title: "Official Certification", desc: "Earn official Rotary International District 3090 volunteer commendation certificates." }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Header */}
      <section className="rotary-gradient-bg text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <span className="bg-amber-400 text-slate-950 font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest shadow">
            Volunteer Network
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Join Hands With Us</h1>
          <p className="text-base sm:text-lg text-slate-200 font-medium">
            Become a part of Rotary Club of Patiala Midtown and contribute towards creating a better society.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
            {!submittedApp ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                    <Heart className="w-6 h-6 text-amber-500 fill-amber-500" />
                    Volunteer Application Form
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Fill out your details below and our club secretariat will reach out on WhatsApp/Phone.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jasmeet Kaur"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98140 xxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="you@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Primary Area of Interest</label>
                  <select
                    value={formData.interestArea}
                    onChange={(e) => setFormData({ ...formData, interestArea: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="Medical Camps & Healthcare">Medical Camps & Free Healthcare</option>
                    <option value="Women Vocational Training">Women Empowerment & Vocational Skills</option>
                    <option value="Winter Blanket Distribution">Winter Relief & Ration Distribution</option>
                    <option value="Youth Competitions & Rotaract">Youth Contests & Rotaract Leadership</option>
                    <option value="General Community Volunteering">General Community Volunteering</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Why do you wish to volunteer?</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us briefly about your background or availability..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#00246B] hover:bg-blue-900 text-white font-extrabold text-sm py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Submit Volunteer Registration</span>
                </button>
              </form>
            ) : (
              /* Success Confirmation Card */
              <div className="space-y-6 text-center py-6">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-slate-900">Application Submitted!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong>{submittedApp.name}</strong>. Your volunteer application ID is <span className="font-mono text-blue-900 font-bold">{submittedApp.id}</span>. Our secretariat will reach out shortly.
                  </p>
                </div>

                <button
                  onClick={() => setSubmittedApp(null)}
                  className="bg-amber-400 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-full shadow hover:bg-amber-300 cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            )}
          </div>

          {/* Benefits & Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B2545] text-white p-8 rounded-3xl space-y-6 shadow-xl">
              <h3 className="text-xl font-extrabold text-amber-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Why Volunteer with Rotary Midtown?
              </h3>

              <div className="space-y-4">
                {benefits.map((b, idx) => (
                  <div key={idx} className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-1">
                    <h4 className="font-bold text-sm text-white">{b.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl text-xs text-slate-800 space-y-2">
              <p className="font-bold text-sm text-slate-900">Need Immediate Assistance?</p>
              <p>Visit Rotary Bhawan, SST Nagar, Patiala or call our volunteer helpline:</p>
              <p className="font-extrabold text-blue-900 text-sm">{CLUB_INFO.phone}</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
