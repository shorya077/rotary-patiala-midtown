import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { CLUB_INFO } from '../data/mockData';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('Hello Rotary Club Patiala Midtown, I would like to inquire about upcoming community projects.');

  const handleSendWhatsApp = () => {
    const encodedText = encodeURIComponent(quickMsg);
    const url = `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodedText}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* WhatsApp Chat Popover Box */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-400 p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#00246B] flex items-center justify-center">
                  <span className="text-amber-300 font-extrabold text-xs">RC</span>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-sm">Rotary Club Patiala Midtown</h4>
                <p className="text-[11px] text-emerald-200">Online • RID 3090 Secretariat</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-[#E5DDD5]/40 space-y-3">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-sm text-xs text-slate-700 leading-relaxed">
              👋 Sat Sri Akal / Welcome! How can we assist you with our free medical camps or community initiatives today?
            </div>
            
            <textarea
              rows={3}
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <button
              onClick={handleSendWhatsApp}
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs py-2.5 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Start WhatsApp Chat</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform duration-200 flex items-center justify-center group cursor-pointer border-2 border-white"
        aria-label="Contact Rotary Club Patiala Midtown on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
          Chat With Us
        </span>
      </button>
    </div>
  );
};
