import { useState } from 'react';
import type { VolunteerApplication, ContactSubmission, EventItem } from '../types';
import { X, ShieldAlert, Users, Mail, PlusCircle, CheckCircle2, Search, Calendar } from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  volunteers: VolunteerApplication[];
  contacts: ContactSubmission[];
  events: EventItem[];
  onAddEvent: (newEvent: EventItem) => void;
}

export const AdminModal = ({
  isOpen,
  onClose,
  volunteers,
  contacts,
  events,
  onAddEvent,
}: AdminModalProps) => {
  const [activeTab, setActiveTab] = useState<'volunteers' | 'contacts' | 'newEvent'>('volunteers');
  const [searchTerm, setSearchTerm] = useState('');
  
  // New event form state
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventCategory, setNewEventCategory] = useState<'medical' | 'charity' | 'workshop' | 'education' | 'youth'>('medical');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('Rotary Bhawan, SST Nagar, Patiala');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [eventAddedToast, setEventAddedToast] = useState(false);

  if (!isOpen) return null;

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate) return;

    const created: EventItem = {
      id: `evt-${Date.now()}`,
      title: newEventTitle,
      category: newEventCategory,
      date: newEventDate,
      time: '10:00 AM IST',
      location: newEventLocation,
      description: newEventDesc,
      fullDetails: newEventDesc,
      seatsTotal: 250,
      seatsAvailable: 250,
      image: '/images/medical_camp.jpg',
      isUpcoming: true,
      organizer: 'Rotary Secretariat Patiala Midtown'
    };

    onAddEvent(created);
    setEventAddedToast(true);
    setTimeout(() => {
      setEventAddedToast(false);
      setNewEventTitle('');
      setNewEventDesc('');
      setActiveTab('volunteers');
    }, 2000);
  };

  const filteredVolunteers = volunteers.filter(
    (v) =>
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.interestArea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Admin Header */}
        <div className="bg-[#0B2545] text-white px-6 py-5 flex items-center justify-between border-b border-blue-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400 p-0.5 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-slate-950" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                Rotary Midtown CMS Portal
                <span className="text-xs bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-md">
                  RID 3090 Admin
                </span>
              </h2>
              <p className="text-xs text-amber-200">Manage volunteer leads, inquiries, and club calendar</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex flex-wrap items-center gap-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('volunteers')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'volunteers'
                ? 'bg-[#00246B] text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4 text-amber-400" />
            <span>Volunteer Leads ({volunteers.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'contacts'
                ? 'bg-[#00246B] text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Contact Inquiries ({contacts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('newEvent')}
            className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'newEvent'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-white text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Calendar className="w-4 h-4 text-[#00246B]" />
            <span>Manage & Add Event ({events.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">

          {/* Search bar for lists */}
          {activeTab !== 'newEvent' && (
            <div className="relative mb-4">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search leads by name, email, or interest..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          )}

          {/* Volunteers List View */}
          {activeTab === 'volunteers' && (
            <div className="space-y-3">
              {filteredVolunteers.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs">
                  No volunteer applications found.
                </div>
              ) : (
                filteredVolunteers.map((vol) => (
                  <div
                    key={vol.id}
                    className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:border-blue-400 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{vol.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                          {vol.interestArea}
                        </span>
                        <span className="text-[10px] text-slate-400">{vol.submittedAt}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        📞 {vol.phone} | ✉️ {vol.email}
                      </p>
                      <p className="text-xs text-slate-700 italic bg-white p-2.5 rounded-xl border border-slate-200 mt-1">
                        "{vol.message}"
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://wa.me/${vol.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl shadow cursor-pointer"
                      >
                        WhatsApp Lead
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Contact Submissions View */}
          {activeTab === 'contacts' && (
            <div className="space-y-3">
              {contacts.length === 0 ? (
                <div className="text-center py-10 text-slate-500 text-xs">
                  No contact inquiries recorded yet.
                </div>
              ) : (
                contacts.map((cnt) => (
                  <div key={cnt.id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 text-sm">{cnt.name}</span>
                      <span className="text-slate-400 text-[11px]">{cnt.submittedAt}</span>
                    </div>
                    <p className="text-xs font-semibold text-blue-900">Subject: {cnt.subject}</p>
                    <p className="text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                      {cnt.message}
                    </p>
                    <div className="text-xs text-slate-500 flex items-center gap-4 pt-1">
                      <span>Email: {cnt.email}</span>
                      <span>Phone: {cnt.phone}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Add New Event View */}
          {activeTab === 'newEvent' && (
            <form onSubmit={handleCreateEvent} className="space-y-4 max-w-xl mx-auto py-2">
              {eventAddedToast && (
                <div className="bg-emerald-100 border border-emerald-400 text-emerald-900 p-3 rounded-2xl text-xs flex items-center gap-2 font-bold animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>New event successfully published to Rotary Patiala Midtown calendar!</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tree Plantation Drive at SST Nagar Park"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newEventCategory}
                    onChange={(e: any) => setNewEventCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-800"
                  >
                    <option value="medical">Medical Camp</option>
                    <option value="workshop">Skill Workshop</option>
                    <option value="charity">Charity Drive</option>
                    <option value="youth">Youth Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. November 14, 2026"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Location Venue</label>
                <input
                  type="text"
                  value={newEventLocation}
                  onChange={(e) => setNewEventLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Event Description & Objective</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Details about the event..."
                  value={newEventDesc}
                  onChange={(e) => setNewEventDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-800"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#00246B] hover:bg-blue-900 text-white font-bold text-xs py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-amber-400" />
                <span>Publish Event to Live Website</span>
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
