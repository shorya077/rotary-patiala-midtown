export interface OfficeBearer {
  title: string;
  name: string;
  phone?: string;
  badge?: string;
}

export interface CommitteeLeader {
  committee: string;
  chairman: string;
  viceChairman: string;
}

export const DIRECTORY_THEME = {
  year: "2026-2027",
  motto: "CREATE LASTING IMPACT",
  club: "ROTARY CLUB PATIALA MIDTOWN",
  rid: "RID 3090"
};

export const OFFICE_BEARERS_2026_2027: OfficeBearer[] = [
  { title: "President", name: "Dr. Ajay Gupta", phone: "98728-78803", badge: "President" },
  { title: "Immediate Past President", name: "Vishal Sharma" },
  { title: "President Elect", name: "Hanish Goyal" },
  { title: "Secretary", name: "Hanish Goyal", phone: "79736-62070", badge: "Secretary" },
  { title: "Joint Secretary", name: "Amit Jindal" },
  { title: "Finance Secretary", name: "Gitesh Singla" },
  { title: "Senior Vice President", name: "Luxmi Chand Gupta" },
  { title: "Sergeant at Arms", name: "Navdeep Gupta" },
  { title: "Chief Patron", name: "PDG S.R. Passey" },
  { title: "Chief Club Coordinator", name: "Sanjiv Garg" },
  { title: "Chief Club Trainer", name: "PP Rakesh Singla" },
  { title: "Chief Editor", name: "PP Akash Bansal" },
  { title: "Editor", name: "Adish Bajaj" },
  { title: "District Affairs Coordinator", name: "Manik Raj Singla" },
  { title: "Chief Media Advisor", name: "PP Bhagwan Dass Gupta" },
  { title: "Director Public Relations", name: "Dr. Sham Jindal" }
];

export const PATRONS_2026_2027 = [
  "Harbans Bansal",
  "CA Rajiv Goyal",
  "Tarsem Bansal"
];

export const BOARD_OF_DIRECTORS_2026_2027 = [
  "Devi Dayal Goyal",
  "Dr. Satwant Sachdeva",
  "Col. J.S. Thind",
  "Adv. K.S. Aulakh",
  "Shashi Kant Aggarwal",
  "Ramanjit Dhillon",
  "Kaushal Rao Singla",
  "Manik Raj Singla",
  "Ashok Rauni",
  "Jiwan Garg",
  "B.K. Dhundia"
];

export const VICE_PRESIDENTS_2026_2027 = [
  "Sanjiv Bansal",
  "V.K. Garg",
  "Mrs. Suman Sagar",
  "Aarti Garg",
  "G.S. Bhullar",
  "Sakandvir Jindal",
  "H.S. Kular",
  "Nikhil Saronwala",
  "Adv. Deepak Jindal"
];

export const CLUB_CHIEF_ADVISORS_2026_2027 = [
  "Rajiv Bansal",
  "Saurabh Jain",
  "Loveleen Saini",
  "Dr. K.C. Garg",
  "Prem Bansal",
  "Mohinder Gupta",
  "Inderjeet Singh Gill",
  "R.S. Aulakh",
  "Dr. Hitesh Malhotra"
];

export const COMMITTEES_2026_2027: CommitteeLeader[] = [
  { committee: "Tree Plantation", chairman: "Luxmi Chand Gupta", viceChairman: "Nirwant Singh" },
  { committee: "Food Safety", chairman: "Kaushal Rao Singla", viceChairman: "Anil Mittal" },
  { committee: "Women Empowerment", chairman: "Suman Sagar", viceChairman: "Aarti Garg" },
  { committee: "Free Stitching Centre", chairman: "B.K. Dhundia", viceChairman: "Adv. Deepak Jindal" },
  { committee: "Health Activity", chairman: "Dr. K.C. Garg", viceChairman: "Dr. Harbans Bansal" },
  { committee: "Finance Activities", chairman: "Amit Jindal", viceChairman: "Adish Bajaj" },
  { committee: "Entertainment", chairman: "Prem Bansal", viceChairman: "G.S. Chahal" },
  { committee: "Rotary Public Image", chairman: "Ashok Rauni", viceChairman: "Loveleen Saini" },
  { committee: "Medical Camps", chairman: "Dr. Satwant Sachdeva", viceChairman: "Rupinder Singh" },
  { committee: "Lifestyle Modification & Yoga", chairman: "Dr. Hitesh Malhotra", viceChairman: "Luxmi Chand Gupta" },
  { committee: "Rotary Foundation", chairman: "Dr. Akash Bansal", viceChairman: "Anil Handa" },
  { committee: "Senior Citizen Welfare", chairman: "Inderjit Singh Gill", viceChairman: "Sanjiv Bansal Mahi Arts" },
  { committee: "Community Service", chairman: "Kaushal Rao Singla", viceChairman: "Gurtej Singh Bhullar" },
  { committee: "Rotaract / Interact Clubs", chairman: "Manik Raj Singla", viceChairman: "Vishal Sharma" },
  { committee: "Sports Activities", chairman: "V.K. Garg", viceChairman: "Robit Malik" },
  { committee: "Adult Education", chairman: "R.S. Aulakh", viceChairman: "Rajinder Dudeja" },
  { committee: "Skill Development", chairman: "Ramanjit Dhillon", viceChairman: "Jaspreet Singh" },
  { committee: "Vocational Service", chairman: "Devi Dayal Goel", viceChairman: "Amarjit Chahal" },
  { committee: "Maintenance", chairman: "Rajinder Mehan", viceChairman: "Lokesh Gupta" },
  { committee: "Environment Protection", chairman: "Shashi Kant Aggarwal", viceChairman: "Sunil Aggarwal" },
  { committee: "Legal Service Awareness", chairman: "Adv. Navdeep Gupta", viceChairman: "Adv. Shrishti Sachdeva" },
  { committee: "Club Fellowship", chairman: "Col. J.S. Thind", viceChairman: "Tarsem Thukral" },
  { committee: "Rotary Greetings", chairman: "Tarsem Bansal", viceChairman: "Rakesh Singla Jr." },
  { committee: "Blood Donation Camp", chairman: "Rajiv Goel", viceChairman: "Ashish Aggarwal" },
  { committee: "Special Days Celebration", chairman: "K.S. Aulakh", viceChairman: "Narinder Mittal" },
  { committee: "Eye Care Awareness", chairman: "Nikhil Saronwala", viceChairman: "Sakandvir Jindal" },
  { committee: "Safe Water Movement", chairman: "Sanjiv Bansal", viceChairman: "Rajiv Bansal" },
  { committee: "Dental Care", chairman: "Jiwan Garg", viceChairman: "Dinesh Syal" },
  { committee: "Cultural Activities", chairman: "Bhagwan Das Gupta", viceChairman: "Mohinder Gupta" },
  { committee: "Publications", chairman: "Sham Jindal", viceChairman: "Saurabh Jain" },
  { committee: "Pulse Polio", chairman: "PP Rakesh Singla", viceChairman: "H.S. Kular" }
];
