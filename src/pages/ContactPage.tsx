import React, { useState } from 'react';
import { CLUB_INFO } from '../data/mockData';
import type { ContactSubmission } from '../types';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Globe, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactPageProps {
  onAddContact: (contact: ContactSubmission) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onAddContact }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) return;

    const newContact: ContactSubmission = {
      id: `cnt-${Date.now()}`,
      name: formData.name,
      email: formData.email || 'N/A',
      phone: formData.phone,
      subject: formData.subject || 'General Inquiry',
      message: formData.message,
      submittedAt: new Date().toLocaleString(),
    };

    onAddContact(newContact);
    setSubmitted(true);

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header */}
      <section className="rotary-gradient-bg text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="bg-amber-400/20 text-amber-300 font-extrabold text-xs px-3.5 py-1.5 rounded-full border border-amber-400/40 uppercase">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Contact Rotary Midtown</h1>
          <p className="text-sm sm:text-base text-slate-200">
            We welcome inquiries regarding community partnerships, health camp sponsorships, and member enrollments.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
              <h2 className="text-2xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Rotary Secretariat Office
              </h2>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Official Address</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {CLUB_INFO.location}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Telephone & WhatsApp</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{CLUB_INFO.phone}</p>
                    <p className="text-xs text-slate-600">{CLUB_INFO.altPhone}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Email Address</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{CLUB_INFO.email}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Weekly Club Assembly</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{CLUB_INFO.meetingDays}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Map Simulator Card */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4 border border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-amber-400 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Patiala Map Location
                </h3>
                <a
                  href="https://maps.google.com/?q=SST+Nagar+Patiala+Punjab"
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-amber-300 hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map visual card */}
              <div className="h-44 rounded-2xl bg-slate-800 border border-slate-700 relative overflow-hidden flex items-center justify-center text-center p-4">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#F7AD19_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-lg animate-bounce">
                    <MapPin className="w-6 h-6 fill-slate-950 text-amber-400" />
                  </div>
                  <p className="text-xs font-bold text-white">Rotary Bhawan, SST Nagar</p>
                  <p className="text-[11px] text-slate-300">Near Rajindra Hospital & SST Park, Patiala - 147003</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                    <MessageSquare className="w-6 h-6 text-blue-900" />
                    Send Us a Message
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Have a question or proposal? Drop us a message below.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Amarjit Singh"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="e.g. Sponsoring Free Eye Camp"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message or inquiry here..."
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
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div className="space-y-6 text-center py-10">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-extrabold text-slate-900">Message Received!</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for reaching out to Rotary Club of Patiala Midtown (RID 3090). Our team will respond shortly.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-amber-400 text-slate-950 font-bold text-xs px-6 py-2.5 rounded-full shadow hover:bg-amber-300 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};
