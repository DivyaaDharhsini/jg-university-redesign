import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  Cpu,
  GraduationCap,
  Handshake,
  HeartPulse,
  Lightbulb,
  MapPin,
  Microscope,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wifi,
} from "lucide-react";

export const navItems = [
  { label: "Programmes", href: "/programmes" },
  { label: "Campus", href: "/campus" },
  { label: "Industry Linkage", href: "/industry-linkage" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Discover Us", href: "/discover-us" },
  { label: "Media", href: "/media" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
];

export const discoverLinks = [
  "Vision",
  "Why Us",
  "Our Leaders",
  "Our DNA",
  "Faculty Members",
  "FAQs",
];

export const mediaLinks = [
  "News",
  "Student Activities",
  "Blogs",
  "Initiatives by JGUNI",
  "Awards and Recognition",
];

export const stats = [
  ["1965", "education legacy"],
  ["17+", "colleges managed"],
  ["UGC", "approved university"],
  ["24/7", "campus access"],
];

export const programmes = [
  {
    school: "Management",
    title: "Business, Aviation & Global Trade",
    image: "https://jguni.in/images/ug-programmes.jpg",
    courses: ["BBA / BBA (Hons)", "Integrated BBA + MBA", "MBA", "International Trade & Finance"],
  },
  {
    school: "Engineering",
    title: "AI, Data Science & Computing",
    image: "https://jguni.in/images/pg-programmes.jpg",
    courses: ["B.Tech CSE", "B.Tech AI & ML", "B.Tech Big Data Analytics", "B.Tech IT"],
  },
  {
    school: "Computing",
    title: "Applications, Full Stack & MCA",
    image: "https://jguni.in/images/pg-programmes.jpg",
    courses: ["BCA / BCA (Hons)", "Integrated BCA + MCA", "MCA", "MCA AI / Full Stack"],
  },
  {
    school: "Applied Sciences",
    title: "Forensic, Cyber & Life Sciences",
    image: "https://jguni.in/images/campus/8.jpg",
    courses: ["Forensic Science", "Cyber & Digital Forensics", "Clinical Embryology", "Food & Nutrition"],
  },
  {
    school: "Law & Design",
    title: "Legal, UI/UX & Game Design",
    image: "https://jguni.in/images/campus/5.jpg",
    courses: ["LL.B.", "LL.M.", "B.Design UI/UX", "B.Design Game Design"],
  },
  {
    school: "Emerging Tech",
    title: "Future Skills Certifications",
    image: "https://jguni.in/images/pg-programmes.jpg",
    courses: ["Cyber Security", "Blockchain", "Digital Marketing", "Robotic Process Automation"],
  },
];

export const programmeDirectory = [
  {
    school: "School of Management",
    courses: [
      ["BBA (Hons) - 4 years, 8 semesters", "Bachelor of Business Administration", "/programmes/btech-cse"],
      ["iMBA - 5 years, 10 semesters", "Integrated BBA + MBA", "/programmes"],
      ["iMBA - Global Business - 5 years, 10 semesters", "Integrated BBA + MBA", "/programmes"],
      ["MBA - 2 years, 4 semesters", "Master of Business Administration", "/programmes"],
      ["PGD - Banking & Finance - 1 year, 2 semesters", "Post Graduate Diploma", "/programmes"],
    ],
  },
  {
    school: "School of Investigative and Applied Sciences",
    courses: [
      ["iM.Sc. - Forensic Science - 5 years, 10 semesters", "Integrated B.Sc. + M.Sc. Forensic Science", "/programmes"],
      ["iM.Sc. - Cyber Security & Digital Forensics - 5 years, 10 semesters", "Integrated B.Sc. + M.Sc.", "/programmes"],
      ["M.Sc. - Cyber Security & Digital Forensics - 2 years, 4 semesters", "Master of Science", "/programmes"],
      ["M.Sc. - Clinical Embryology & ART - 2 years, 4 semesters", "Master of Science", "/programmes"],
    ],
  },
  {
    school: "School of Engineering",
    courses: [
      ["B.Tech - CSE - 4 years, 8 semesters", "Bachelor of Technology - Computer Science & Engineering", "/programmes/btech-cse"],
      ["B.Tech - IT - 4 years, 8 semesters", "Bachelor of Technology - Information Technology", "/programmes"],
      ["B.Tech - AI & DS - 4 years, 8 semesters", "Bachelor of Technology - Data Science", "/programmes"],
      ["B.Tech - AI & ML - 4 years, 8 semesters", "Bachelor of Technology - Artificial Intelligence", "/programmes"],
      ["B.Tech - CSE - BDA - 4 years, 8 semesters", "Bachelor of Technology - Big Data Analytics", "/programmes"],
    ],
  },
  {
    school: "School of Commerce",
    courses: [
      ["B.Com (Hons) - 4 years, 8 semesters", "Bachelor of Commerce", "/programmes"],
      ["B.Com (Hons) with ACCA - 4 years, 8 semesters", "Bachelor of Commerce with ACCA", "/programmes"],
      ["M.Com (Hons) - 2 years, 4 semesters", "International Accounting & Taxation", "/programmes"],
    ],
  },
  {
    school: "School of Computing",
    courses: [
      ["BCA (Hons) - 4 years, 8 semesters", "Bachelor of Computer Applications", "/programmes"],
      ["iMCA - 5 years, 10 semesters", "Integrated BCA + MCA", "/programmes"],
      ["MCA - 2 years, 4 semesters", "Master of Computer Applications", "/programmes"],
      ["MCA - AI / Full Stack Development - 2 years, 4 semesters", "Master of Computer Applications", "/programmes"],
    ],
  },
  {
    school: "School of Law",
    courses: [
      ["LL.B. - 3 years, 6 semesters", "Bachelor of Legislative Law", "/programmes"],
      ["LL.M. - 2 years, 4 semesters", "Master of Legislative Law", "/programmes"],
    ],
  },
  {
    school: "School of Design",
    courses: [
      ["B.Design - UI/UX - 3 years, 6 semesters", "Bachelor of Design", "/programmes"],
      ["B.Design (Hons) - UI/UX - 4 years, 8 semesters", "Bachelor of Design", "/programmes"],
      ["B.Design - Game Design - 3 years, 6 semesters", "Bachelor of Design", "/programmes"],
    ],
  },
  {
    school: "School of Emerging Technology",
    courses: [
      ["Metaverse", "Emerging technology certification", "/programmes"],
      ["Data Science, AI-ML", "Future skills certification", "/programmes"],
      ["Blockchain", "Future skills certification", "/programmes"],
      ["Cyber Security", "Future skills certification", "/programmes"],
      ["Full Stack Architect", "Future skills certification", "/programmes"],
    ],
  },
];

export const strengths = [
  {
    icon: Network,
    title: "Interdisciplinary Approach",
    copy: "Students from different backgrounds connect, ideate, and solve problems through multiple lenses.",
  },
  {
    icon: Rocket,
    title: "Experiential Learning",
    copy: "Real-life projects, capstones, internships, and applied classroom work build confident graduates.",
  },
  {
    icon: Lightbulb,
    title: "Whole Brain Pedagogy",
    copy: "Analytical skills, creative thinking, communication, and technology are developed together.",
  },
  {
    icon: UsersRound,
    title: "Faculty + Industry Mentors",
    copy: "Academicians and practitioners bring deep subject clarity with current industry exposure.",
  },
];

export const campusFacilities = [
  { icon: Wifi, title: "IIoT Lab", copy: "Technology-enabled learning and connected lab environments." },
  { icon: Sparkles, title: "R&D + Incubation", copy: "Spaces for research, entrepreneurship, and practical innovation." },
  { icon: BookOpenCheck, title: "Digital Library", copy: "ERP-integrated academic resources, journals, and reading spaces." },
  { icon: HeartPulse, title: "Health Support", copy: "Medical consultation rooms, first-aid, and emergency care support." },
  { icon: Building2, title: "Accessible Campus", copy: "Ramps, lifts, accessible toilets, and inclusive facilities." },
  { icon: Award, title: "Upcoming Campus", copy: "A new campus near Uvarsad, Gandhinagar with modern amenities." },
];

export const industryMentors = [
  ["Vivek Ogra", "Partner at Ernst & Young"],
  ["Nilesh Patel", "Regional Business Head at Shapoorji Pallonji"],
  ["Mahesh Kothurkar", "Founder, Global Footprint Advisory"],
  ["Pankaj Dharkar", "Green building and MEP consultant"],
  ["Bhavin S Bhagat", "Founder, Indiabizforsale"],
];

export const collaborationDomains = [
  "Cyber Security",
  "Artificial Intelligence & Machine Learning",
  "HealthTech",
  "Fintech",
  "Global Entrepreneurship",
  "InfoTech Management",
  "Data Science and Business Analytics",
];

export const leaders = [
  {
    name: "M.P Chandran",
    role: "President, JG University",
    copy: "A senior education leader with more than 30 years of experience across public and private sectors.",
  },
  {
    name: "Dr. CA Achyut Dani",
    role: "Director-General and Provost",
    copy: "An academic and industry expert with extensive work in management, commerce, mentoring, and education.",
  },
];

export const testimonials = [
  {
    quote:
      "JG helped me build confidence through supportive mentors, practical learning, and a strong academic culture.",
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
  },
  {
    quote:
      "The learning environment balanced theory with practical exposure and prepared me for professional work.",
    name: "Parth Rupareliya",
    role: "Art Director",
  },
  {
    quote:
      "Projects, faculty support, and technical exposure made my education useful in real industry situations.",
    name: "Yatendra Sinh Joddha",
    role: "Technical Lead, TCS",
  },
];

export const contact = {
  address: "ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054, Gujarat, India.",
  email: "connect@jguni.in",
  admissionEmail: "admission@jguni.in",
  phone: "+91 7567 7567 58/59",
};

export const pageImages = {
  campus: "https://jguni.in/images/campus/3.jpg",
  campusAlt: "https://jguni.in/images/campus/5.jpg",
  industry: "https://jguni.in/images/campus/3.jpg",
  collaborations: "https://jguni.in/images/campus/5.jpg",
  contact: "https://jguni.in/images/campus/8.jpg",
  home: "https://jguni.in/images/campus/3.jpg",
  students: "https://jguni.in/images/campus/5.jpg",
};

export const featureBullets = [
  "NEP 2020 and UGC compliant programmes",
  "Industry-experienced faculty and academic mentors",
  "Hands-on learning with emerging technology use cases",
  "Course-embedded capstone projects",
  "Cross-cultural and cross-sectoral internships",
  "24/7 accessibility of facilities for students and faculty",
];

export const quickActions = [
  { icon: GraduationCap, title: "Apply for Admission", href: "/admission" },
  { icon: Microscope, title: "Explore Tech Labs", href: "/campus" },
  { icon: Handshake, title: "Meet Industry Linkages", href: "/industry-linkage" },
  { icon: BriefcaseBusiness, title: "Career Opportunities", href: "/career" },
  { icon: ShieldCheck, title: "Contact Admissions", href: "/contact-us" },
  { icon: Cpu, title: "AI & Future Skills", href: "/programmes" },
];
