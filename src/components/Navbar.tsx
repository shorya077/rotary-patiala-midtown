import React, { useState } from 'react';
import { CLUB_INFO } from '../data/mockData';
import { Menu, X, ShieldAlert, Heart, Phone, MapPin, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdmin: () => void;
  onOpenVolunteer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAdmin,
  onOpenVolunteer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'projects', label: 'Our Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'events', label: 'Events' },
    { id: 'volunteer', label: 'Volunteer' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-lg">
      {/* Top Banner Bar */}
      <div className="bg-[#0B2545] text-amber-100 text-xs sm:text-sm py-2 px-4 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#F7AD19]" />
              Rotary Bhawan, SST Nagar, Patiala, Punjab
            </span>
            <span className="hidden md:inline-block text-blue-300">•</span>
            <span className="hidden md:inline flex items-center gap-1 text-amber-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#F7AD19]" />
              {CLUB_INFO.rid}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLUB_INFO.phone}`}
              className="flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#F7AD19]" />
              <span>{CLUB_INFO.phone}</span>
            </a>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1 text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 transition-all cursor-pointer"
              title="Toggle Club Admin CMS Portal"
            >
              <ShieldAlert className="w-3 h-3 text-[#F7AD19]" />
              <span>Club CMS Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <nav className="glass-nav text-white px-4 sm:px-6 py-3 border-b border-blue-800/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo & Branding */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-amber-400 p-1 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-[#00246B] flex items-center justify-center border-2 border-amber-300">
                <svg viewBox="0 0 100 100" className="w-8 h-8 text-amber-400 fill-current animate-pulse">
                  <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="8" fill="none" />
                  <circle cx="50" cy="50" r="16" fill="currentColor" />
                  <path d="M50 8 L50 20 M50 80 L50 92 M8 50 L20 50 M80 50 L92 50 M20 20 L28 28 M72 72 L80 80 M20 80 L28 72 M72 28 L80 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-amber-300 transition-colors leading-tight">
                ROTARY CLUB OF PATIALA MIDTOWN
              </h1>
              <p className="text-xs text-amber-400/90 font-medium tracking-wide">
                {CLUB_INFO.rid} • Patiala, Punjab
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenVolunteer}
              className="rotary-gold-gradient text-slate-950 hover:brightness-110 font-bold text-sm px-4 py-2 rounded-full shadow-lg shadow-amber-500/20 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-slate-950" />
              <span>Join Us</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenVolunteer}
              className="bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-full shadow flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-slate-950" />
              <span>Join</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-amber-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B2545] border-b border-blue-800 text-white px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
