export interface Project {
  id: string;
  title: string;
  category: 'medical' | 'women' | 'community' | 'youth';
  description: string;
  fullDescription: string;
  image: string;
  impactStats: { label: string; value: string }[];
  partner?: string;
  location: string;
  features: string[];
  featured?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  category: 'medical' | 'charity' | 'workshop' | 'education' | 'youth';
  date: string;
  time: string;
  location: string;
  description: string;
  fullDetails: string;
  seatsTotal: number;
  seatsAvailable: number;
  image: string;
  isUpcoming: boolean;
  organizer: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  term: string;
  profession: string;
  quote: string;
  avatar: string;
  phone?: string;
  email?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'medical' | 'women' | 'charity' | 'youth' | 'community';
  image: string;
  date: string;
  description: string;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestArea: string;
  message: string;
  submittedAt: string;
  status: 'Pending' | 'Approved' | 'Contacted';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
}
