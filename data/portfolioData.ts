// Portfolio data — Kevin Setiawan · HR & IT Professional

export interface Project {
  id: number;
  title: string;
  categories: string[];
  image: string;
  tall?: boolean;
  organization?: string;
  duration?: string;
  technologies?: string[];
  description?: string;
  background?: string;
  challenges?: string[];
  solution?: string;
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  reviews: number;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  period: string;
  features: string[];
  highlighted: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  year: string;
  degree: string;
  institution: string;
  description: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category?: string;
  fileUrl?: string; // Path or link to certificate file/document (e.g. '/certificates/mtcna.pdf' or Google Drive URL)
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Organization {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    id: 1,
    title: 'Paperless Inspection – Inspection Order Module',
    categories: ['Full Stack Web Development', 'Laravel', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    tall: false,
    organization: 'PT Industri Kereta Api (Persero)',
    duration: 'July 2025 – September 2025',
    technologies: ['Laravel', 'Livewire', 'JavaScript', 'MySQL'],
    description:
      'A web-based inspection order module developed as part of the Paperless Inspection application to support production inspection processes and manage inspection records. Contributed to developing seven main features of the module.',
    background:
      'PT Industri Kereta Api (Persero) is Southeast Asia’s leading railway rolling stock manufacturer. The production inspection required a digital, paperless solution to record, verify, and monitor manufacturing quality standards seamlessly.',
    challenges: [
      'Implementing backend logic and MySQL database integration to manage hundreds of production inspection records reliably.',
      'Collaborating with the development team to design server-based UI components, debug, and optimize application performance.',
    ],
    solution:
      'Delivered seven core features for the Inspection Order module utilizing Laravel, Livewire, JavaScript, and MySQL, supported by thorough technical documentation adhering to company standards.',
  },
  {
    id: 2,
    title: 'LUXO Management',
    categories: ['Human Resources', 'Talent Management'],
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=550&fit=crop',
    tall: true,
    organization: 'LUXO Management',
    duration: 'January 2024 – Present',
    technologies: ['Talent Acquisition', 'Recruitment & Selection', 'Operations Management'],
    description:
      'A livestreaming agency founded and managed by Kevin Setiawan, focusing on talent recruitment, candidate selection, development, and daily operational management.',
    background:
      'The digital streaming industry requires high-performing, compliant, and motivated creators. LUXO Management was established to discover, nurture, and represent live streaming talents on digital platforms.',
    challenges: [
      'Executing high-volume candidate screening and structured talent selection to identify high-potential live streaming hosts.',
      'Managing daily operations and guiding host talents regarding platform compliance and technical problem-solving.',
    ],
    solution:
      'Executed end-to-end recruitment, screening nearly 100 candidates and successfully selecting 15 qualified host talents, establishing enduring platform partnerships and operational workflows.',
  },
  {
    id: 3,
    title: 'Tjoa Style',
    categories: ['Entrepreneurship', 'Graphic Design'],
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
    tall: false,
    organization: 'Tjoa Style',
    duration: 'June 2021 – Present',
    technologies: ['CorelDRAW', 'Adobe Photoshop', 'Supply Chain Management', 'Digital Marketing'],
    description:
      'An independent clothing business providing custom apparel and design services, serving organizational clients and individual customers.',
    background:
      'Built from the ground up to deliver tailored corporate and organizational apparel with independent branding, customized graphic design, and quality manufacturing.',
    challenges: [
      'Managing supply chains, production quality control, and client design revisions across multiple concurrent custom apparel orders.',
      'Marketing brand collections and collaborating with digital influencers across multiple sales channels.',
    ],
    solution:
      'Successfully served more than 15 organizational clients and 20 individual customers, collaborating on design mockups with production runs averaging 25 pieces per project.',
  },
  {
    id: 4,
    title: 'Graphic Design Works',
    categories: ['Graphic Design', 'Multimedia'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=550&fit=crop',
    tall: true,
    organization: 'AA Victory Digital Printing & Freelance',
    duration: 'January 2021 – Present',
    technologies: ['CorelDRAW', 'Adobe Photoshop', 'Adobe Premiere Pro'],
    description:
      'A curated collection of graphic design work including posters, banners, brochures, business cards, billboards, and multimedia promotional content.',
    background:
      'Developed through professional experience at AA Victory Digital Printing and ongoing creative initiatives, producing high-impact visual communications under tight production deadlines.',
    challenges: [
      'Managing high-volume design requests — up to 150 projects simultaneously with targets exceeding 20 designs daily.',
      'Ensuring final digital assets adhered precisely to large-format commercial printing specifications and color profiles.',
    ],
    solution:
      'Delivered hundreds of commercial-grade design assets with high client satisfaction and technical accuracy, continuously refined through structured customer feedback.',
  },
];

// ─── Services / Expertise ─────────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: 1,
    icon: 'hr',
    title: 'Human Resources & Talent Management',
    description:
      'Recruitment, candidate screening, talent selection and development, talent management, and operational coordination for teams.',
  },
  {
    id: 2,
    icon: 'web-dev',
    title: 'Full Stack Web Development',
    description:
      'Web application development using Laravel, React, PHP, JavaScript, and MySQL — from backend logic and database management to frontend integration.',
  },
  {
    id: 3,
    icon: 'design',
    title: 'Graphic Design & Multimedia',
    description:
      'Visual communication, promotional material design (posters, banners, brochures), digital content production, and multimedia design using CorelDRAW, Photoshop, and Premiere Pro.',
  },
];

// ─── Professional Highlights (repurposed Testimonials) ────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'PT Industri Kereta Api (Persero)',
    role: 'Full Stack Web Developer Intern',
    quote:
      'Developed seven main features of the Inspection Order module in the Paperless Inspection application, implementing backend logic, MySQL database integration, and server-based UI components.',
    rating: 7,
    reviews: 0,
  },
  {
    id: 2,
    name: 'LUXO Management',
    role: 'Founder & CEO · Livestreaming Agency',
    quote:
      'Executed end-to-end recruitment, screening nearly 100 candidates and successfully selecting 15 qualified host talents, while managing daily operations and platform partnerships.',
    rating: 100,
    reviews: 0,
  },
  {
    id: 3,
    name: 'AA Victory Digital Printing',
    role: 'Graphic Designer',
    quote:
      'Managed up to 150 design projects simultaneously, with a production target of more than 20 designs per day, producing commercial-grade print and promotional materials.',
    rating: 150,
    reviews: 0,
  },
  {
    id: 4,
    name: 'Tjoa Style',
    role: 'Founder & CEO · Custom Clothing Business',
    quote:
      'Built and managed an independent clothing venture, serving more than 15 organizational clients and 20 individual customers with custom mockup design and end-to-end production.',
    rating: 15,
    reviews: 0,
  },
];

// ─── Career Highlights (repurposed Pricing Plans) ────────────────────────────

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: 'PT Industri Kereta Api (Persero)',
    price: 7,
    period: 'Main Features Developed',
    features: [
      'Inspection Order Module',
      'Laravel, Livewire & JavaScript',
      'MySQL Database Integration',
      'Paperless Inspection Application',
      'Technical Documentation Standards',
      'Cross-functional Team Collaboration',
      'Server-based UI Component Architecture',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'LUXO Management — Candidate Screening',
    price: 100,
    period: 'Candidates Screened',
    features: [
      'End-to-end Recruitment & Selection',
      'Candidate Qualification Screening',
      'Structured Interviewing Process',
      'Strategic Platform Partnerships',
      'Daily Operations & Team Leadership',
      'Talent Compliance & Policy Guidance',
      'Performance Monitoring & Growth',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'LUXO Management — Host Talents',
    price: 15,
    period: 'Host Talents Recruited',
    features: [
      'Livestreaming Agency Operations',
      'Host Onboarding & Training',
      'Broadcast Quality Optimization',
      'Platform Compliance Management',
      'Content Planning & Mentorship',
      'Operational Problem Resolution',
      'Talent Retention & Development',
    ],
    highlighted: false,
  },
  {
    id: 4,
    name: 'AA Victory Digital Printing',
    price: 150,
    period: 'Design Projects Managed',
    features: [
      'Posters, Banners & Billboards',
      '20+ Designs Daily Production Target',
      'Large-format Commercial Printing',
      'Quality Control & Color Calibration',
      'Client Revisions & Fast Turnaround',
      'Pre-press Technical Verification',
      'Cross-team Production Collaboration',
    ],
    highlighted: false,
  },
];

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const faqs: FAQ[] = [
  {
    id: 1,
    question: 'What is your professional background?',
    answer:
      'I am an Informatics Engineering graduate from Universitas PGRI Madiun with a GPA of 3.84/4.00 (SKL). My background bridges Information Technology — including Full Stack Web Development — with Human Resources, specifically talent acquisition, recruitment, operational management, and entrepreneurship.',
  },
  {
    id: 2,
    question: 'What is your experience in Human Resources?',
    answer:
      'I founded and managed LUXO Management, a livestreaming agency, where I conducted end-to-end recruitment and candidate selection for nearly 100 applicants and successfully recruited 15 qualified host talents. I also managed day-to-day operations and platform compliance.',
  },
  {
    id: 3,
    question: 'What technologies have you used in web development?',
    answer:
      'I actively develop with PHP, Laravel, Livewire, JavaScript, React, HTML, CSS, and MySQL. During my internship at PT Industri Kereta Api (Persero), I developed seven main features of the Paperless Inspection application using Laravel, Livewire, JavaScript, and MySQL.',
  },
  {
    id: 4,
    question: 'What did you develop during your internship at PT INKA?',
    answer:
      'I developed seven main features of the Inspection Order module in the Paperless Inspection application. This encompassed backend logic implementation, MySQL database integration, server-based UI component development, debugging, performance optimization, and technical documentation.',
  },
  {
    id: 5,
    question: 'What are your main professional competencies?',
    answer:
      'My three main competency areas are: (1) Human Resources & Talent Management (recruitment, screening, selection, operations, leadership), (2) Full Stack Web Development (Laravel, PHP, JavaScript, React, MySQL), and (3) Graphic Design & Multimedia (CorelDRAW, Adobe Photoshop, Adobe Premiere Pro).',
  },
  {
    id: 6,
    question: 'How can people contact you?',
    answer:
      'You can reach me via email at kevinsetiawan124@gmail.com, by phone at +6281234300812, or connect with me on LinkedIn at linkedin.com/in/kevin-tjoa-setiawan. I am located in Madiun, East Java, Indonesia.',
  },
];

// ─── Skills (Categorized) ────────────────────────────────────────────────────

export const skillCategories: SkillCategory[] = [
  {
    category: 'Human Resources',
    skills: [
      'Recruitment and Selection',
      'Talent Acquisition',
      'Talent Management',
      'Team Coordination',
      'Operational Management',
      'Leadership and Communication',
      'Problem Solving',
    ],
  },
  {
    category: 'Information Technology',
    skills: [
      'C',
      'C++',
      'PHP',
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Laravel',
      'MySQL',
      'Web Development',
      'Full Stack Development',
      'Database Management',
      'MikroTik',
      'IP Addressing',
      'Switching',
      'IT Hardware & Software Installation and Maintenance',
    ],
  },
  {
    category: 'Graphic Design & Multimedia',
    skills: [
      'CorelDRAW',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'Graphic Design',
      'Multimedia Content Production',
    ],
  },
];

// Backward-compatible skills export
export const skills: Skill[] = [
  { name: 'Human Resources & Talent Management', percentage: 90 },
  { name: 'Full Stack Web Development (Laravel, PHP)', percentage: 88 },
  { name: 'Database Management (MySQL)', percentage: 85 },
  { name: 'Frontend (React, JavaScript, HTML, CSS)', percentage: 84 },
  { name: 'Graphic Design (CorelDRAW, Photoshop)', percentage: 88 },
  { name: 'Multimedia (Premiere Pro, Content)', percentage: 82 },
  { name: 'Computer Networking (MikroTik, Switching)', percentage: 80 },
  { name: 'Leadership, Operations & Communication', percentage: 92 },
];

// ─── Education ────────────────────────────────────────────────────────────────

export const education: Education[] = [
  {
    year: 'Sep 2022 – Sep 2026',
    degree: 'Bachelor of Informatics Engineering (Graduated)',
    institution: 'Universitas PGRI Madiun',
    description:
      'Graduated with GPA: 3.84 / 4.00 (SKL). Relevant coursework: Programming, Web Development, Full Stack Development, Database Management Systems, Software Engineering, Graphic Design, Multimedia, Internet of Things, and Computer Networks.',
  },
];

// ─── Certifications ──────────────────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    id: 1,
    name: 'MikroTik Certified Network Associate (MTCNA)',
    issuer: 'MikroTik – Universitas PGRI Madiun',
    date: 'February 2026',
    // credentialId: 'MTCNA-2026',
    category: 'Computer Networks',
    fileUrl: '/certificates/mtcna.pdf',
  },
  {
    id: 2,
    name: 'IC3 Digital Literacy Global Standard 6',
    issuer: 'Certiport – Universitas PGRI Madiun',
    date: 'October 2025',
    // credentialId: 'IC3-GS6-2025',
    category: 'Digital Literacy',
    fileUrl: '/certificates/ic3-digital-literacy.pdf',
  },
  {
    id: 3,
    name: 'English for Academic Proficiency Test',
    issuer: 'Universitas PGRI Madiun',
    date: 'August 2025',
    // credentialId: 'EAPT-2025',
    category: 'English Proficiency',
    fileUrl: '/certificates/english-proficiency.pdf',
  },
  {
    id: 4,
    name: 'Junior Graphic Design',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    date: 'April 2025',
    // credentialId: 'BNSP-JGD-2025',
    category: 'Graphic Design',
    fileUrl: '/certificates/junior-graphic-design.pdf',
  },
  {
    id: 5,
    name: 'Desain Grafis – Level 3 KKNI Nasional',
    issuer: 'Lembaga Sertifikasi Kompetensi Teknologi Informasi dan Komunikasi',
    date: 'August 2021',
    // credentialId: 'LSK-TIK-2021',
    category: 'Graphic Design',
    fileUrl: '/certificates/graphic-design-level-3.pdf',
  },
  {
    id: 6,
    name: 'General English',
    issuer: 'English One Madiun',
    date: 'November 2019',
    // credentialId: 'EO-ENG-2019',
    category: 'Language',
    fileUrl: '/certificates/general-english.pdf',
  },
  {
    id: 7,
    name: 'Local Area Network Engineering',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    date: 'June 2019',
    // credentialId: 'BNSP-LAN-2019',
    category: 'Computer Networks',
    fileUrl: '/certificates/lan-engineering.pdf',
  },
];

export const partners: string[] = [];

// ─── Work Experiences ─────────────────────────────────────────────────────────

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Full Stack Web Developer Intern',
    company: 'PT Industri Kereta Api (Persero)',
    location: 'Madiun, East Java, Indonesia',
    period: 'July 2025 – September 2025',
    description: [
      // 'Developed seven main features of the Inspection Order module in the Paperless Inspection application using Laravel, Livewire, and JavaScript.',
      // 'Implemented backend logic and MySQL database integration to manage hundreds of production inspection records.',
      // 'Collaborated with the development team in designing server-based UI components, debugging, and optimizing application performance.',
      // 'Created technical documentation according to company standards.',
    ],
  },
  {
    id: 2,
    role: 'Founder & CEO',
    company: 'LUXO Management',
    location: 'Madiun, East Java, Indonesia',
    period: 'January 2024 – Present',
    description: [
      // 'Founded and managed a livestreaming agency, establishing strategic partnerships with various digital platforms.',
      // 'Executed end-to-end recruitment, screening nearly 100 candidates and successfully recruiting 15 qualified host talents.',
      // 'Managed daily operations and provided guidance to hosts regarding platform compliance.',
      // 'Served as the main point of contact for technical and operational problem-solving.',
    ],
  },
  {
    id: 3,
    role: 'Game Streamer',
    company: 'PT Media Putra Nusantara (IDN LIVE)',
    location: 'South Jakarta, Indonesia',
    period: 'January 2022 – December 2024',
    description: [
      // 'Conducted consistent live streaming sessions for three hours per day, approximately 20 days per month.',
      // 'Prepared content plans and managed streaming hardware and software.',
      // 'Analyzed performance metrics to improve broadcast quality.',
      // 'Applied integrated monetization strategies through social media, memberships, donations, and sponsorships.',
    ],
  },
  {
    id: 4,
    role: 'Founder & CEO',
    company: 'Tjoa Style',
    location: 'Madiun, East Java, Indonesia',
    period: 'June 2021 – Present',
    description: [
      // 'Built and managed an end-to-end clothing business, including independent branding and custom production.',
      // 'Served more than 15 organizational clients and 20 individual customers.',
      // 'Collaborated with clients on design mockups and managed production with an average volume of 25 pieces per project.',
      // 'Managed the supply chain, production, quality control, and digital marketing across three platforms.',
      // 'Collaborated with two influencers to increase brand awareness.',
    ],
  },
  {
    id: 5,
    role: 'Graphic Designer',
    company: 'AA Victory Digital Printing',
    location: 'Madiun, East Java, Indonesia',
    period: 'January 2021 – January 2022',
    description: [
      // 'Managed up to 150 design projects simultaneously, with a production target of more than 20 designs per day.',
      // 'Created printed promotional materials, including posters, banners, and billboards.',
      // 'Collaborated with the production team to ensure the final designs met technical printing specifications and quality standards.',
      // 'Improved design quality through customer feedback and revisions.',
    ],
  },
];

// ─── Organizations & Volunteering ─────────────────────────────────────────────

export const organizations: Organization[] = [
  {
    id: 1,
    role: 'Chairman',
    organization: 'UKM Imanuel — Universitas PGRI Madiun',
    period: '2022 – 2025',
    description:
      'Led organizational activities, coordinated committee meetings, spearheaded community service projects, and represented the organization in campus events.',
  },
  {
    id: 2,
    role: 'Chairman',
    organization: 'Adventist Youth — Gereja Masehi Advent Hari Ketujuh Kalasan',
    period: '2016 – 2021',
    description:
      'Directed youth programs, organized leadership retreats, coordinated community outreach, and managed youth volunteer teams.',
  },
];
