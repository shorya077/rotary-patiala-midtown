import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProjectModal } from './components/ProjectModal';
import { EventRegisterModal } from './components/EventRegisterModal';
import { LightboxModal } from './components/LightboxModal';
import { AdminModal } from './components/AdminModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { GalleryPage } from './pages/GalleryPage';
import { EventsPage } from './pages/EventsPage';
import { VolunteerPage } from './pages/VolunteerPage';
import { ContactPage } from './pages/ContactPage';

import type { Project, EventItem, GalleryItem, VolunteerApplication, ContactSubmission } from './types';
import { EVENTS_DATA, GALLERY_DATA, INITIAL_VOLUNTEERS, INITIAL_CONTACTS } from './data/mockData';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Persistent Client Storage State (No Database Required!)
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>(() => {
    const saved = localStorage.getItem('rcpm_volunteers');
    return saved ? JSON.parse(saved) : INITIAL_VOLUNTEERS;
  });

  const [contacts, setContacts] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('rcpm_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [eventsList, setEventsList] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem('rcpm_events');
    return saved ? JSON.parse(saved) : EVENTS_DATA;
  });

  useEffect(() => {
    localStorage.setItem('rcpm_volunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  useEffect(() => {
    localStorage.setItem('rcpm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('rcpm_events', JSON.stringify(eventsList));
  }, [eventsList]);

  const handleAddVolunteer = (newApp: VolunteerApplication) => {
    setVolunteers([newApp, ...volunteers]);
  };

  const handleAddContact = (newContact: ContactSubmission) => {
    setContacts([newContact, ...contacts]);
  };

  const handleAddEvent = (newEvent: EventItem) => {
    setEventsList([newEvent, ...eventsList]);
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomePage
            onNavigate={setActiveTab}
            onSelectProject={setSelectedProject}
            onSelectEvent={setSelectedEvent}
            onOpenVolunteer={() => setActiveTab('volunteer')}
          />
        );
      case 'about':
        return <AboutPage onOpenVolunteer={() => setActiveTab('volunteer')} />;
      case 'projects':
        return (
          <ProjectsPage
            onSelectProject={setSelectedProject}
            onOpenVolunteer={() => setActiveTab('volunteer')}
          />
        );
      case 'gallery':
        return <GalleryPage onSelectPhoto={setSelectedPhoto} />;
      case 'events':
        return <EventsPage onSelectEvent={setSelectedEvent} eventsList={eventsList} />;
      case 'volunteer':
        return <VolunteerPage onAddVolunteer={handleAddVolunteer} />;
      case 'contact':
        return <ContactPage onAddContact={handleAddContact} />;
      default:
        return (
          <HomePage
            onNavigate={setActiveTab}
            onSelectProject={setSelectedProject}
            onSelectEvent={setSelectedEvent}
            onOpenVolunteer={() => setActiveTab('volunteer')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenVolunteer={() => setActiveTab('volunteer')}
      />

      {/* Main Active Page Content */}
      <main className="flex-1">
        {renderActivePage()}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenVolunteer={() => setActiveTab('volunteer')}
      />

      {/* Floating Utilities */}
      <WhatsAppButton />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenVolunteer={() => {
          setSelectedProject(null);
          setActiveTab('volunteer');
        }}
      />

      <EventRegisterModal
        eventItem={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <LightboxModal
        item={selectedPhoto}
        items={GALLERY_DATA}
        onClose={() => setSelectedPhoto(null)}
        onSelect={setSelectedPhoto}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        volunteers={volunteers}
        contacts={contacts}
        events={eventsList}
        onAddEvent={handleAddEvent}
      />
    </div>
  );
}

export default App;
