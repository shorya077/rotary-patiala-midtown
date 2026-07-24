import React, { useState } from 'react';
import { CLUB_INFO } from '../data/mockData';
import { MapPin, Phone, Mail, Clock, Send, Heart, CheckCircle2, Globe } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenVolunteer: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenVolunteer }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setSubscribed(false);
    }, 4000);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'projects', label: 'Our Projects' },
    { id: 'gallery', label: 'Photo Gallery' },
    { id: 'events', label: 'Upcoming Events' },
    { id: 'volunteer', label: 'Become a Volunteer' },
    { id: 'contact', label: 'Contact Us' },
  ];

  return (
    <footer className="bg-[#0B2545] text-slate-200 pt-16 pb-8 border-t-4 border-[#F7AD19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Organization Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-400 p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#00246B] flex items-center justify-center">
                  <span className="text-amber-400 font-extrabold text-xs">RID</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight leading-tight">
                  Rotary Club of Patiala Midtown
                </h3>
                <p className="text-xs text-amber-400 font-semibold">{CLUB_INFO.rid}</p>
              </div>
            </div>
            
            <p className="text-sm text-slate-300 leading-relaxed">
              {CLUB_INFO.description}
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenVolunteer}
                className="rotary-gold-gradient text-slate-950 font-extrabold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-slate-950" />
                <span>Join Hands With Us</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white mb-4 pb-2 border-b border-blue-800/60 flex items-center gap-2">
              <Globe className="w-4 h-4 text-amber-400" />
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-amber-400 transition-colors flex items-center gap-2 group text-left cursor-pointer"
                  >
                    <span className="text-amber-400 text-xs transition-transform group-hover:translate-x-1">▸</span>
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Meetings */}
          <div>
            <h4 className="text-base font-bold text-white mb-4 pb-2 border-b border-blue-800/60 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              Rotary Bhawan Address
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span className="text-slate-300">{CLUB_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${CLUB_INFO.phone}`} className="hover:text-amber-400 transition-colors">
                  {CLUB_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${CLUB_INFO.email}`} className="hover:text-amber-400 transition-colors text-xs sm:text-sm">
                  {CLUB_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-xs text-amber-300">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span>{CLUB_INFO.meetingDays}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div>
            <h4 className="text-base font-bold text-white mb-4 pb-2 border-b border-blue-800/60">
              Community Newsletter
            </h4>
            <p className="text-xs text-slate-300 mb-3 leading-relaxed">
              Stay updated with our upcoming free medical camps, community drives, and social initiatives in Patiala.
            </p>

            {subscribed ? (
              <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 p-3 rounded-xl text-xs flex items-start gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Thank you for subscribing! We will keep you updated on upcoming Rotary initiatives.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full bg-slate-900/90 border border-blue-700/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Subscribe Now</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="pt-8 border-t border-blue-900/50 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Rotary Club of Patiala Midtown (RID 3090). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-amber-400 font-medium">Service Above Self</span>
            <span>•</span>
            <span>Patiala, Punjab, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
