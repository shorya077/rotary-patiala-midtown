import type { Project, EventItem, Leader, GalleryItem, VolunteerApplication, ContactSubmission } from '../types';

export const CLUB_INFO = {
  name: "Rotary Club of Patiala Midtown",
  rid: "RID 3090",
  tagline: "Serving Humanity, Building Communities",
  subheading: "Making a Difference Through Service Across Patiala & Beyond",
  description: "Rotary Club of Patiala Midtown (RID 3090) is an active social welfare organization dedicated to improving lives through healthcare initiatives, skill development, youth programs, and community welfare projects.",
  location: "Rotary Bhawan, SST Nagar, Patiala, Punjab - 147003",
  meetingDays: "Every Wednesday at 7:30 PM (Rotary Bhawan, Patiala)",
  email: "info@rotarypatialamidtown.org",
  phone: "+91 98141 23456",
  altPhone: "+91 98720 98765",
  whatsappNumber: "919814123456",
  socials: {
    facebook: "https://facebook.com/rotarypatialamidtown",
    instagram: "https://instagram.com/rotarypatialamidtown",
    youtube: "https://youtube.com/@rotarypatialamidtown",
    linkedin: "https://linkedin.com/company/rotary-patiala-midtown"
  }
};

export const CLUB_STATS = [
  { label: "Years of Dedicated Service", value: "28+", icon: "Award" },
  { label: "Free Medical Camps Organized", value: "450+", icon: "HeartPulse" },
  { label: "Lives Positively Impacted", value: "150,000+", icon: "Users" },
  { label: "Community Projects Completed", value: "620+", icon: "CheckCircle2" }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "Free Healthcare & Cardiology Camps",
    category: "medical",
    description: "Organizing free health check-ups, cardiac screening, and diagnostic drives in collaboration with Patiala Heart Hospital.",
    fullDescription: "Rotary Club of Patiala Midtown regularly hosts mega medical checkup drives offering comprehensive blood tests, ECG, diabetes screening, cardiac consultation, and free medicine distribution. Partnered with expert specialists from Patiala Heart Hospital, these camps reach rural villages and underserved urban areas of Patiala.",
    image: "/images/medical_camp.jpg",
    partner: "Patiala Heart Hospital & Rotary Eye Care Center",
    location: "Rotary Bhawan & Rural Health Centers, Patiala",
    featured: true,
    impactStats: [
      { label: "Patients Screened", value: "12,500+" },
      { label: "Free Consultations", value: "450+ Doctors" },
      { label: "Medicines Distributed", value: "₹18 Lakhs+" }
    ],
    features: [
      "Free comprehensive health & cardiac screening",
      "Specialist doctor consultations (Cardiologists, Ophthalmologists, Orthopedics)",
      "Free prescription medicines and diagnostic blood tests",
      "Awareness seminars on hypertension & diabetes management"
    ]
  },
  {
    id: "proj-2",
    title: "Self-Reliance Women Empowerment Drive",
    category: "women",
    description: "Supporting underprivileged women by providing heavy-duty sewing machines and vocational training to promote financial independence.",
    fullDescription: "Empowering women forms the backbone of sustainable community development. Under this flagship project, Rotary Midtown provides free professional sewing machines, cloth cutting tools, and 3-month tailoring certificate courses to widows and young women from economically weaker sections in Patiala.",
    image: "/images/women_empowerment.jpg",
    partner: "District Skill Development Mission, Patiala",
    location: "Rotary Vocational Training Center, SST Nagar, Patiala",
    featured: true,
    impactStats: [
      { label: "Sewing Machines Gifted", value: "380+" },
      { label: "Women Trained", value: "750+" },
      { label: "Self-Employed Graduates", value: "85%" }
    ],
    features: [
      "3-month free certified tailoring & handicraft course",
      "Distribution of brand-new motorized sewing machines",
      "Micro-entrepreneurship & financial literacy guidance",
      "Connecting artisans directly with local garment markets"
    ]
  },
  {
    id: "proj-3",
    title: "Winter Care & Warm Blanket Drives",
    category: "community",
    description: "Collaborating with Apna Farz Sewa Society to distribute warm winter clothing, quilts, and emergency supplies to families in need.",
    fullDescription: "During harsh Punjabi winters, thousands of night shelter dwellers and daily-wage workers suffer without proper warmth. Rotary Club of Patiala Midtown joins hands with Apna Farz Sewa Society annually to distribute heavy woolen blankets, jackets, socks, and hot meals across night shelters and slum settlements.",
    image: "/images/winter_drive.jpg",
    partner: "Apna Farz Sewa Society, Patiala",
    location: "Bus Stand Shelter, Railway Station & Urban Slums, Patiala",
    featured: true,
    impactStats: [
      { label: "Blankets Distributed", value: "5,000+" },
      { label: "Warm Clothes Kits", value: "3,200+" },
      { label: "Volunteers Involved", value: "180+" }
    ],
    features: [
      "Annual winter warm clothes collection & sanitization drives",
      "Distribution of high-density thermal blankets",
      "Night patrol teams serving hot soup and dry ration kits",
      "Special child sweater distribution in rural government primary schools"
    ]
  },
  {
    id: "proj-4",
    title: "Youth Leadership & Talent Competitions",
    category: "youth",
    description: "Encouraging young minds through inter-school painting contests, debate forums, and Rotaract youth leadership programs.",
    fullDescription: "Fostering tomorrow's ethical leaders by providing students a vibrant platform to showcase creative arts, public speaking skills, and civic responsibility. We organize district-wide painting competitions, tree plantation drives, and Rotaract leadership summits.",
    image: "/images/youth_contest.jpg",
    partner: "Rotaract Club Patiala Midtown & Local Schools",
    location: "Rotary Bhawan Auditorium, Patiala",
    featured: true,
    impactStats: [
      { label: "Students Participated", value: "4,500+" },
      { label: "Schools Engaged", value: "42" },
      { label: "Scholarships Awarded", value: "₹5 Lakhs+" }
    ],
    features: [
      "Annual District Inter-School Painting Competition",
      "Rotary Youth Leadership Awards (RYLA) Residential Workshops",
      "Career counselling & Digital Literacy Bootcamp for youth",
      "Student environmental stewardship & tree plantation drives"
    ]
  }
];

export const LEADERSHIP_TEAM: Leader[] = [
  {
    id: "lead-1",
    name: "Rtn. Er. Jaswinder Singh",
    role: "President (2025-26)",
    term: "2025 - 2026",
    profession: "Senior Civil Engineer & Environmental Activist",
    quote: "Service above self is not just a motto; it is our living promise to every family in Patiala.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    phone: "+91 98141 11223",
    email: "president@rotarypatialamidtown.org"
  },
  {
    id: "lead-2",
    name: "Rtn. Dr. Ramanpreet Kaur",
    role: "Club Secretary",
    term: "2025 - 2026",
    profession: "Associate Professor & Public Health Advocate",
    quote: "When we unite for healthcare and education, transformation becomes unstoppable.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    phone: "+91 98720 33445",
    email: "secretary@rotarypatialamidtown.org"
  },
  {
    id: "lead-3",
    name: "Rtn. Harvinder Sharma",
    role: "Vice President",
    term: "2025 - 2026",
    profession: "Industrialist & Philanthropist",
    quote: "Connecting local resources with community needs creates sustainable social dignity.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "lead-4",
    name: "Rtn. CA Sanjeev Goyal",
    role: "Treasurer & Director Service Projects",
    term: "2025 - 2026",
    profession: "Chartered Accountant",
    quote: "Transparent stewardship ensures every rupee raised directly touches human lives.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: "evt-1",
    title: "Mega Free Cardiac & General Health Checkup Camp",
    category: "medical",
    date: "August 15, 2026",
    time: "09:00 AM - 03:00 PM IST",
    location: "Rotary Bhawan, SST Nagar, Patiala",
    description: "In partnership with Patiala Heart Hospital doctors. Free ECG, blood sugar, lipid profile, cardiac consultation, and medicines.",
    fullDetails: "Join us for our flagship Independence Day Medical Camp. A panel of senior cardiologists, orthopedic surgeons, and general physicians from Patiala Heart Hospital will conduct free screenings. Attendees get free laboratory tests and complimentary medicine kits.",
    seatsTotal: 500,
    seatsAvailable: 142,
    image: "/images/medical_camp.jpg",
    isUpcoming: true,
    organizer: "Medical Services Committee"
  },
  {
    id: "evt-2",
    title: "Women Vocational Skill Training & Sewing Machine Ceremony",
    category: "workshop",
    date: "September 05, 2026",
    time: "10:30 AM - 01:30 PM IST",
    location: "Rotary Vocational Center, SST Nagar, Patiala",
    description: "Graduation ceremony for 50 trained women and distribution of brand new sewing machines to empower self-reliance.",
    fullDetails: "Celebrating the graduation of our 14th batch of women tailors! Each graduate will be awarded a government-recognized skill certificate and a heavy-duty sewing machine funded by Rotary Club Midtown donors.",
    seatsTotal: 150,
    seatsAvailable: 35,
    image: "/images/women_empowerment.jpg",
    isUpcoming: true,
    organizer: "Empowerment Committee"
  },
  {
    id: "evt-3",
    title: "Inter-School Environment & Peace Painting Competition",
    category: "youth",
    date: "October 10, 2026",
    time: "09:30 AM - 12:30 PM IST",
    location: "Rotary Bhawan Main Lawn, Patiala",
    description: "Drawing and painting contest for students from classes 4th to 10th. Theme: 'Green Patiala, Peaceful Tomorrow'. Free art kits.",
    fullDetails: "Open to all government and private school students across Patiala district. Trophies, certificates, and school scholarships worth ₹50,000 to be awarded by District Governor RID 3090.",
    seatsTotal: 300,
    seatsAvailable: 88,
    image: "/images/youth_contest.jpg",
    isUpcoming: true,
    organizer: "Youth & Rotaract Committee"
  },
  {
    id: "evt-4",
    title: "Annual Winter Blanket & Ration Drive",
    category: "charity",
    date: "December 20, 2025",
    time: "06:00 PM - 09:00 PM IST",
    location: "Multiple Night Shelters across Patiala",
    description: "Past event: Distributed 1,200 warm blankets and dry ration packages in collaboration with Apna Farz Sewa Society.",
    fullDetails: "Successfully conducted during the peak cold spell. 40 Rotarians and volunteers covered 8 shelter zones across Patiala City.",
    seatsTotal: 200,
    seatsAvailable: 0,
    image: "/images/winter_drive.jpg",
    isUpcoming: false,
    organizer: "Community Welfare Committee"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Free Cardiology Checkup Drive at Patiala Heart Hospital Wing",
    category: "medical",
    image: "/images/medical_camp.jpg",
    date: "May 2026",
    description: "Senior doctors examining elderly patients during the summer mega health drive."
  },
  {
    id: "gal-2",
    title: "Women Receiving Sewing Machines for Sustainable Livelihood",
    category: "women",
    image: "/images/women_empowerment.jpg",
    date: "April 2026",
    description: "Empowering rural women with vocational equipment at Rotary Bhawan Patiala."
  },
  {
    id: "gal-3",
    title: "Winter Relief Blanket Distribution with Apna Farz Sewa Society",
    category: "charity",
    image: "/images/winter_drive.jpg",
    date: "January 2026",
    description: "Volunteers sharing warmth and smiles with community members in winter."
  },
  {
    id: "gal-4",
    title: "Patiala District Inter-School Student Painting Contest",
    category: "youth",
    image: "/images/youth_contest.jpg",
    date: "February 2026",
    description: "Young minds expressing environmental awareness through vivid colors."
  },
  {
    id: "gal-5",
    title: "Rotary Bhawan Community Hall Assembly & Health Awareness",
    category: "community",
    image: "/images/hero_banner.jpg",
    date: "March 2026",
    description: "Rotarians and local leaders gathered for the annual community impact summit."
  }
];

export const INITIAL_VOLUNTEERS: VolunteerApplication[] = [
  {
    id: "vol-101",
    name: "Gurpreet Singh",
    email: "gurpreet.s@gmail.com",
    phone: "+91 98888 12345",
    interestArea: "Medical Camps & Healthcare",
    message: "I am a medical student at GMC Patiala and want to volunteer for weekend eye & health camps.",
    submittedAt: "2026-07-20 10:30 AM",
    status: "Approved"
  },
  {
    id: "vol-102",
    name: "Simran Kaur",
    email: "simran.kaur.patiala@outlook.com",
    phone: "+91 97799 54321",
    interestArea: "Women Vocational Training",
    message: "I am a certified fashion designer keen to teach basic tailoring to underprivileged girls.",
    submittedAt: "2026-07-22 04:15 PM",
    status: "Pending"
  }
];

export const INITIAL_CONTACTS: ContactSubmission[] = [
  {
    id: "cnt-501",
    name: "Harpreet Brar",
    email: "hbrar@yahoo.com",
    phone: "+91 98140 99887",
    subject: "Sponsoring Medical Camp Equipment",
    message: "Our family wishes to sponsor 100 glucometers and BP monitoring kits for your upcoming camp.",
    submittedAt: "2026-07-23 11:00 AM"
  }
];
