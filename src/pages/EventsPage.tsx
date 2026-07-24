import React, { useState } from 'react';
import { EVENTS_DATA } from '../data/mockData';
import type { EventItem } from '../types';
import { Calendar, MapPin, Ticket, CheckCircle2 } from 'lucide-react';

interface EventsPageProps {
  onSelectEvent: (eventItem: EventItem) => void;
  eventsList: EventItem[];
}

export const EventsPage: React.FC<EventsPageProps> = ({ onSelectEvent, eventsList }) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

  const displayedEvents = (eventsList.length > 0 ? eventsList : EVENTS_DATA).filter((evt) =>
    activeTab === 'upcoming' ? evt.isUpcoming : !evt.isUpcoming
  );

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header */}
      <section className="rotary-gradient-bg text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="bg-amber-400/20 text-amber-300 font-extrabold text-xs px-3.5 py-1.5 rounded-full border border-amber-400/40 uppercase">
            Rotary Calendar
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Events & Community Drives</h1>
          <p className="text-sm sm:text-base text-slate-200">
            Join our upcoming medical checkup camps, vocational workshops, and youth talent competitions in Patiala.
          </p>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-[#00246B] text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Upcoming Events
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'past'
                ? 'bg-[#00246B] text-white shadow-lg scale-105'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Previous Drives
          </button>
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedEvents.map((evt) => (
            <div
              key={evt.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col group"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={evt.image}
                  alt={evt.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-amber-400 text-slate-950 font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {evt.category}
                </span>

                {evt.isUpcoming && (
                  <span className="absolute top-4 right-4 bg-emerald-600 text-white font-bold text-[11px] px-3 py-1 rounded-full shadow flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                    {evt.seatsAvailable} Seats Left
                  </span>
                )}
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-900 transition-colors">
                    {evt.title}
                  </h3>

                  <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{evt.date} • {evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{evt.location}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                    {evt.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  {evt.isUpcoming ? (
                    <button
                      onClick={() => onSelectEvent(evt)}
                      className="w-full bg-[#00246B] hover:bg-blue-900 text-white font-bold text-xs py-3.5 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Ticket className="w-4 h-4 text-amber-400" />
                      <span>Register Free Attendance & Get Pass</span>
                    </button>
                  ) : (
                    <div className="bg-slate-100 text-slate-600 text-xs p-3 rounded-2xl text-center font-semibold flex items-center justify-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Completed Event • Impact Archived</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
