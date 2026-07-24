import React, { useState } from 'react';
import type { EventItem } from '../types';
import { X, Calendar, MapPin, Ticket, CheckCircle2, QrCode, Download, User } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EventRegisterModalProps {
  eventItem: EventItem | null;
  onClose: () => void;
}

export const EventRegisterModal: React.FC<EventRegisterModalProps> = ({ eventItem, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attendees: '1',
  });
  const [passData, setPassData] = useState<{ passId: string; name: string; attendees: string } | null>(null);

  if (!eventItem) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const passId = `RCPM-${Math.floor(1000 + Math.random() * 9000)}`;
    setPassData({
      passId,
      name: formData.name,
      attendees: formData.attendees,
    });

    // Trigger celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        
        {/* Header Bar */}
        <div className="bg-[#0B2545] text-white p-6 rounded-t-3xl relative">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Ticket className="w-4 h-4" />
            <span>Free Registration</span>
          </div>
          <h3 className="text-xl font-extrabold pr-8 leading-tight">{eventItem.title}</h3>
          
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/70 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {!passData ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Event Info Brief */}
              <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl text-xs space-y-1.5 text-slate-800">
                <div className="flex items-center gap-2 font-medium">
                  <Calendar className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{eventItem.date} ({eventItem.time})</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{eventItem.location}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Balwinder Singh"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98140 xxxxx"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Number of Attendees</label>
                <select
                  value={formData.attendees}
                  onChange={(e) => setFormData({ ...formData, attendees: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4+ Family Group</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00246B] hover:bg-blue-900 text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer mt-4"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400" />
                <span>Confirm Free Event Registration</span>
              </button>
            </form>
          ) : (
            /* Digital Pass Ticket View */
            <div className="space-y-4 text-center">
              <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-3 rounded-2xl text-xs flex items-center justify-center gap-2 font-semibold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Registration Confirmed! Digital Entry Pass Generated.</span>
              </div>

              {/* Printable Ticket Badge */}
              <div className="bg-gradient-to-br from-[#0B2545] to-[#00246B] text-white p-6 rounded-3xl shadow-xl relative border-2 border-amber-400/80 text-left">
                <div className="flex items-center justify-between border-b border-amber-400/30 pb-3 mb-3">
                  <div>
                    <h4 className="text-xs font-extrabold text-amber-400 uppercase tracking-widest">
                      Rotary Event Pass
                    </h4>
                    <p className="text-[11px] text-slate-300">RID 3090 • Patiala Midtown</p>
                  </div>
                  <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full">
                    {passData.passId}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-2">{eventItem.title}</h3>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-200 mb-4">
                  <div>
                    <p className="text-[10px] text-amber-300 font-bold uppercase">Attendee</p>
                    <p className="font-semibold flex items-center gap-1">
                      <User className="w-3 h-3 text-amber-400" />
                      {passData.name} ({passData.attendees} seat)
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-amber-300 font-bold uppercase">Date & Time</p>
                    <p className="font-semibold">{eventItem.date}</p>
                  </div>
                </div>

                <div className="bg-white/10 p-3 rounded-2xl flex items-center justify-between backdrop-blur-md">
                  <div className="text-[11px]">
                    <p className="font-bold text-amber-300">Venue</p>
                    <p className="text-slate-200">{eventItem.location}</p>
                  </div>
                  <div className="bg-white p-1.5 rounded-lg text-slate-950">
                    <QrCode className="w-9 h-9" />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => alert(`Event pass ${passData.passId} saved! Present this at Rotary Bhawan.`)}
                  className="flex-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs py-3 rounded-xl shadow flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Digital Pass</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs px-5 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
