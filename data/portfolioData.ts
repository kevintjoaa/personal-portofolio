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

export interface Skill {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  category: string;
  subtitle?: string;
  skills: string[];
}

export interface Education {
  year: string;
  degree: string;
  institution: string;
  description: string;
  fileUrl?: string;
  transcriptUrl?: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category?: string;
  fileUrl?: string;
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

// ─── Localized Projects ───────────────────────────────────────────────────────

export function getLocalizedProjects(lang: 'en' | 'id' = 'en'): Project[] {
  if (lang === 'id') {
    return [
      {
        id: 1,
        title: 'Paperless Inspection – Modul Inspection Order',
        categories: ['Pengembangan Web Full Stack', 'Laravel', 'MySQL'],
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
        tall: false,
        organization: 'PT Industri Kereta Api (Persero)',
        duration: 'Juli 2025 – September 2025',
        technologies: ['Laravel', 'Livewire', 'JavaScript', 'MySQL'],
        description:
          'Modul order inspeksi berbasis web yang dikembangkan sebagai bagian dari aplikasi Paperless Inspection guna mendukung proses inspeksi produksi dan mengelola catatan inspeksi. Berkontribusi dalam mengembangkan tujuh fitur utama pada modul tersebut.',
        background:
          'PT Industri Kereta Api (Persero) merupakan manufaktur sarana perkeretaapian terkemuka di Asia Tenggara. Proses inspeksi produksi memerlukan solusi digital tanpa kertas untuk mencatat, memverifikasi, dan memantau standar kualitas manufaktur secara terintegrasi.',
        challenges: [
          'Mengimplementasikan logika backend dan integrasi database MySQL untuk mengelola ratusan catatan inspeksi produksi secara andal.',
          'Berkolaborasi dengan tim pengembang dalam merancang komponen UI berbasis server, melakukan debugging, serta mengoptimalkan performa aplikasi.',
        ],
        solution:
          'Menyelesaikan tujuh fitur inti untuk modul Inspection Order menggunakan Laravel, Livewire, JavaScript, dan MySQL, didukung oleh dokumentasi teknis menyeluruh sesuai standar perusahaan.',
      },
      {
        id: 2,
        title: 'LUXO Management',
        categories: ['Human Resources', 'Manajemen Talenta'],
        image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=550&fit=crop',
        tall: true,
        organization: 'LUXO Management',
        duration: 'September 2025 – November 2026',
        technologies: ['Akuisisi Talenta', 'Rekrutmen & Seleksi', 'Manajemen Operasional'],
        description:
          'Agensi siaran langsung (livestreaming) yang didirikan dan dikelola oleh Kevin Setiawan, berfokus pada rekrutmen talenta, penapisan kandidat, pengembangan, serta manajemen operasional harian.',
        background:
          'Industri penyiaran digital memerlukan kreator yang berkinerja tinggi, patuh pada kebijakan platform, dan bermotivasi tinggi. LUXO Management didirikan untuk menemukan, membina, dan mewakili talenta host siaran langsung di berbagai platform digital.',
        challenges: [
          'Menjalankan penapisan kandidat bervolume tinggi dan seleksi terstruktur untuk mengidentifikasi host siaran langsung berpotensi besar.',
          'Mengelola operasional harian serta memberikan pembinaan kepada talenta host mengenai kepatuhan platform dan penyelesaian kendala teknis.',
        ],
        solution:
          'Menjalankan rekrutmen menyeluruh (end-to-end), menyeleksi hampir 100 kandidat dan berhasil merekrut 15 talenta host yang berkualifikasi, serta membangun kemitraan platform dan alur kerja operasional yang berkelanjutan.',
      },
      // {
      //   id: 3,
      //   title: 'Tjoa Style',
      //   categories: ['Kewirausahaan', 'Desain Grafis'],
      //   image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
      //   tall: false,
      //   organization: 'Tjoa Style',
      //   duration: 'Juni 2021 – Sekarang',
      //   technologies: ['CorelDRAW', 'Adobe Photoshop', 'Manajemen Rantai Pasok', 'Pemasaran Digital'],
      //   description:
      //     'Bisnis pakaian independen yang menyediakan busana kustom dan layanan desain grafis, melayani klien organisasi maupun pelanggan perorangan.',
      //   background:
      //     'Dibangun dari awal untuk menghadirkan pakaian korporat dan organisasi yang disesuaikan dengan branding independen, desain grafis kustom, dan kualitas manufaktur terbaik.',
      //   challenges: [
      //     'Mengelola rantai pasok, kontrol kualitas produksi, dan revisi desain klien pada banyak pesanan busana kustom secara bersamaan.',
      //     'Memasarkan koleksi merek dan berkolaborasi dengan pemengaruh digital (influencer) di berbagai saluran penjualan.',
      //   ],
      //   solution:
      //     'Berhasil melayani lebih dari 15 klien organisasi dan 20 pelanggan individu, berkolaborasi pada rancangan mockup desain dengan rata-rata produksi 25 potong per proyek.',
      // },
      {
        id: 4,
        title: 'Karya Desain Grafis',
        categories: ['Desain Grafis', 'Multimedia'],
        image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&h=550&fit=crop',
        tall: true,
        organization: 'AA Victory Digital Printing & Lepas',
        duration: 'Januari 2021 – Sekarang',
        technologies: ['CorelDRAW', 'Adobe Photoshop', 'Adobe Premiere Pro'],
        description:
          'Koleksi kurasi karya desain grafis meliputi poster, spanduk, brosur, kartu nama, baliho, dan konten promosi multimedia.',
        background:
          'Dikembangkan melalui pengalaman profesional di AA Victory Digital Printing serta inisiatif kreatif berkelanjutan, memproduksi komunikasi visual berdampak tinggi di bawah tenggat waktu yang ketat.',
        challenges: [
          'Mengelola permintaan desain dalam volume tinggi — hingga 150 proyek secara bersamaan dengan target produksi lebih dari 20 desain per hari.',
          'Memastikan aset digital akhir mematuhi spesifikasi teknis percetakan komersial format besar dan profil warna secara presisi.',
        ],
        solution:
          'Menyelesaikan ratusan aset desain berkualitas komersial dengan kepuasan klien yang tinggi serta akurasi teknis yang terus disempurnakan melalui umpan balik terstruktur.',
      },
    ];
  }

  return [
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
      duration: 'September 2025 – November 2026',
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
    // {
    //   id: 3,
    //   title: 'Tjoa Style',
    //   categories: ['Entrepreneurship', 'Graphic Design'],
    //   image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop',
    //   tall: false,
    //   organization: 'Tjoa Style',
    //   duration: 'June 2021 – Present',
    //   technologies: ['CorelDRAW', 'Adobe Photoshop', 'Supply Chain Management', 'Digital Marketing'],
    //   description:
    //     'An independent clothing business providing custom apparel and design services, serving organizational clients and individual customers.',
    //   background:
    //     'Built from the ground up to deliver tailored corporate and organizational apparel with independent branding, customized graphic design, and quality manufacturing.',
    //   challenges: [
    //     'Managing supply chains, production quality control, and client design revisions across multiple concurrent custom apparel orders.',
    //     'Marketing brand collections and collaborating with digital influencers across multiple sales channels.',
    //   ],
    //   solution:
    //     'Successfully served more than 15 organizational clients and 20 individual customers, collaborating on design mockups with production runs averaging 25 pieces per project.',
    // },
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
}

// ─── Localized Services / Expertise ──────────────────────────────────────────

export function getLocalizedServices(lang: 'en' | 'id' = 'en'): Service[] {
  if (lang === 'id') {
    return [
      {
        id: 1,
        icon: 'hr',
        title: 'Human Resources & Manajemen Talenta',
        description:
          'Rekrutmen, penapisan kandidat, seleksi dan pengembangan talenta, manajemen sumber daya manusia, serta koordinasi operasional tim.',
      },
      {
        id: 2,
        icon: 'web-dev',
        title: 'Pengembangan Web Full Stack',
        description:
          'Pengembangan aplikasi web menggunakan Laravel, React, PHP, JavaScript, dan MySQL — mulai dari logika backend dan manajemen basis data hingga integrasi frontend.',
      },
      {
        id: 3,
        icon: 'design',
        title: 'Desain Grafis & Multimedia',
        description:
          'Komunikasi visual, desain materi promosi (poster, banner, brosur), produksi konten digital, dan desain multimedia menggunakan CorelDRAW, Photoshop, dan Premiere Pro.',
      },
    ];
  }

  return [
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
}

// ─── Localized Work Experiences ──────────────────────────────────────────────

export function getLocalizedExperiences(lang: 'en' | 'id' = 'en'): Experience[] {
  if (lang === 'id') {
    return [
      {
        id: 2,
        role: 'HR Generalist (Talent & Operations)',
        company: 'LUXO Management',
        location: 'Madiun, Jawa Timur, Indonesia',
        period: 'September 2025 – November 2026',
        description: [
          'Mengelola proses rekrutmen end-to-end, mulai dari pencarian, screening, seleksi, hingga perekrutan talenta host.',
          'Melakukan screening terhadap hampir 100 kandidat dan berhasil merekrut 15 talenta host sesuai kebutuhan agensi.',
          'Mengelola administrasi dan data host, termasuk pengelolaan akun serta koordinasi dengan admin platform digital.',
          'Menghitung dan mengelola pembayaran gaji host berdasarkan performa dan ketentuan platform.',
          'Melakukan pembinaan dan pemantauan host terkait standar operasional serta kepatuhan terhadap kebijakan platform digital.',
        ],
      },
      {
        id: 1,
        role: 'Full Stack Web Developer Intern',
        company: 'PT Industri Kereta Api (Persero)',
        location: 'Madiun, Jawa Timur, Indonesia',
        period: 'Juli 2025 – September 2025',
        description: [
          'Mengembangkan tujuh fitur utama pada modul Inspection Order di dalam aplikasi Paperless Inspection menggunakan Laravel, Livewire, dan JavaScript.',
          'Mengimplementasikan logika backend dan integrasi basis data MySQL untuk mengelola ratusan catatan inspeksi produksi.',
          'Berkolaborasi dengan tim pengembang dalam merancang komponen UI berbasis server, debugging, dan mengoptimalkan performa aplikasi.',
          'Menyusun dokumentasi teknis yang sesuai dengan standar perusahaan.',
        ],
      },
      // {
      //   id: 3,
      //   role: 'Game Streamer',
      //   company: 'PT Media Putra Nusantara (IDN LIVE)',
      //   location: 'Jakarta Selatan, Indonesia',
      //   period: 'Januari 2022 – Desember 2024',
      //   description: [
      //     'Menjalankan sesi live streaming secara konsisten selama tiga jam per hari, sekitar 20 hari per bulan.',
      //     'Menyiapkan rencana konten serta mengelola perangkat keras dan perangkat lunak streaming.',
      //     'Menganalisis metrik performa siaran untuk meningkatkan kualitas siaran.',
      //     'Menerapkan strategi monetisasi terintegrasi melalui media sosial, keanggotaan, donasi, dan sponsor.',
      //   ],
      // },
      // {
      //   id: 4,
      //   role: 'Owner',
      //   company: 'Tjoa Style',
      //   location: 'Madiun, Jawa Timur, Indonesia',
      //   period: 'Juni 2021 – Sekarang',
      //   description: [
      //     'Membangun dan mengelola bisnis pakaian end-to-end, mencakup branding mandiri dan produksi kustom.',
      //     'Melayani lebih dari 15 klien organisasi dan 20 pelanggan individu.',
      //     'Berkolaborasi dengan klien dalam pembuatan mockup desain dan mengelola produksi rata-rata 25 potong per proyek.',
      //     'Mengelola rantai pasok, produksi, kontrol kualitas (QC), dan pemasaran digital di tiga platform.',
      //     'Bekerja sama dengan dua influencer untuk meningkatkan visibilitas dan brand awareness.',
      //   ],
      // },
      {
        id: 5,
        role: 'Graphic Designer',
        company: 'AA Victory Digital Printing',
        location: 'Madiun, Jawa Timur, Indonesia',
        period: 'Januari 2021 – Januari 2022',
        description: [
          'Mengelola hingga 150 proyek desain secara simultan dengan target produksi lebih dari 20 desain per hari.',
          'Membuat materi promosi percetakan komersial, termasuk poster, spanduk, banner, dan baliho.',
          'Berkolaborasi dengan tim produksi untuk memastikan hasil desain akhir memenuhi spesifikasi teknis cetak dan standar kualitas.',
          'Meningkatkan kualitas desain secara berkelanjutan melalui masukan dan revisi dari pelanggan.',
        ],
      },
    ];
  }

  return [
    {
      id: 2,
      role: 'HR Generalist (Talent & Operations)',
      company: 'LUXO Management',
      location: 'Madiun, East Java, Indonesia',
      period: 'September 2025 – November 2026',
      description: [
        'Managed end-to-end recruitment processes, from sourcing, candidate screening, and selection to hiring host talents.',
        'Screened nearly 100 candidates and successfully recruited 15 host talents aligned with agency requirements.',
        'Managed host administration and records, including account management and coordination with digital platform administrators.',
        'Calculated and managed host payroll disbursements based on performance metrics and platform policies.',
        'Coached and monitored hosts regarding operational standards and compliance with digital platform policies.',
      ],
    },
    {
      id: 1,
      role: 'Full Stack Web Developer Intern',
      company: 'PT Industri Kereta Api (Persero)',
      location: 'Madiun, East Java, Indonesia',
      period: 'July 2025 – September 2025',
      description: [
        'Developed seven main features of the Inspection Order module in the Paperless Inspection application using Laravel, Livewire, and JavaScript.',
        'Implemented backend logic and MySQL database integration to manage hundreds of production inspection records.',
        'Collaborated with the development team in designing server-based UI components, debugging, and optimizing application performance.',
        'Created technical documentation according to company standards.',
      ],
    },
    // {
    //   id: 3,
    //   role: 'Game Streamer',
    //   company: 'PT Media Putra Nusantara (IDN LIVE)',
    //   location: 'South Jakarta, Indonesia',
    //   period: 'January 2022 – December 2024',
    //   description: [
    //     'Conducted consistent live streaming sessions for three hours per day, approximately 20 days per month.',
    //     'Prepared content plans and managed streaming hardware and software.',
    //     'Analyzed performance metrics to improve broadcast quality.',
    //     'Applied integrated monetization strategies through social media, memberships, donations, and sponsorships.',
    //   ],
    // },
    // {
    //   id: 4,
    //   role: 'Owner',
    //   company: 'Tjoa Style',
    //   location: 'Madiun, East Java, Indonesia',
    //   period: 'June 2021 – Present',
    //   description: [
    //     'Built and managed an end-to-end clothing business, including independent branding and custom production.',
    //     'Served more than 15 organizational clients and 20 individual customers.',
    //     'Collaborated with clients on design mockups and managed production with an average volume of 25 pieces per project.',
    //     'Managed the supply chain, production, quality control, and digital marketing across three platforms.',
    //     'Collaborated with two influencers to increase brand awareness.',
    //   ],
    // },
    {
      id: 5,
      role: 'Graphic Designer',
      company: 'AA Victory Digital Printing',
      location: 'Madiun, East Java, Indonesia',
      period: 'January 2021 – January 2022',
      description: [
        'Managed up to 150 design projects simultaneously, with a production target of more than 20 designs per day.',
        'Created printed promotional materials, including posters, banners, and billboards.',
        'Collaborated with the production team to ensure the final designs met technical printing specifications and quality standards.',
        'Improved design quality through customer feedback and revisions.',
      ],
    },
  ];
}

// ─── Localized Education ──────────────────────────────────────────────────────

export function getLocalizedEducation(lang: 'en' | 'id' = 'en'): Education[] {
  if (lang === 'id') {
    return [
      {
        year: 'Sep 2022 – Sep 2026',
        degree: 'Sarjana Teknik Informatika',
        institution: 'Universitas PGRI Madiun',
        description:
          'Lulus dengan predikat IPK: 3.84 / 4.00. Mata kuliah relevan: Pemrograman, Pengembangan Web, Full Stack Development, Sistem Manajemen Basis Data, Rekayasa Perangkat Lunak, Desain Grafis, Multimedia, Internet of Things, dan Jaringan Komputer.',
        fileUrl: '/certificates/ijazah.pdf',
        transcriptUrl: '/certificates/transkrip.pdf',
      },
    ];
  }

  return [
    {
      year: 'Sep 2022 – Sep 2026',
      degree: 'Bachelor of Informatics Engineering (Graduated)',
      institution: 'Universitas PGRI Madiun',
      description:
        'Graduated with GPA: 3.84 / 4.00. Relevant coursework: Programming, Web Development, Full Stack Development, Database Management Systems, Software Engineering, Graphic Design, Multimedia, Internet of Things, and Computer Networks.',
      fileUrl: '/certificates/ijazah.pdf',
      transcriptUrl: '/certificates/transkrip.pdf',
    },
  ];
}

// ─── Localized Organizations ──────────────────────────────────────────────────

export function getLocalizedOrganizations(lang: 'en' | 'id' = 'en'): Organization[] {
  if (lang === 'id') {
    return [
      {
        id: 1,
        role: 'Ketua',
        organization: 'UKM Imanuel — Universitas PGRI Madiun',
        period: '2022 – 2025',
        description:
          'Memimpin kegiatan organisasi, mengoordinasikan rapat kepanitiaan, memprakarsai proyek pengabdian masyarakat, serta mewakili organisasi dalam berbagai acara kampus.',
      },
      {
        id: 2,
        role: 'Ketua',
        organization: 'Adventist Youth — Gereja Masehi Advent Hari Ketujuh Kalasan',
        period: '2016 – 2021',
        description:
          'Mengarahkan program pemuda, menyelenggarakan retret kepemimpinan, mengoordinasikan kegiatan sosial kemasyarakatan, dan mengelola tim relawan pemuda.',
      },
    ];
  }

  return [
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
}

// ─── Localized Certifications ─────────────────────────────────────────────────

export function getLocalizedCertifications(lang: 'en' | 'id' = 'en'): Certification[] {
  const categoryMap: Record<string, string> = {
    'Computer Networks': lang === 'id' ? 'Jaringan Komputer' : 'Computer Networks',
    'Digital Literacy': lang === 'id' ? 'Literasi Digital' : 'Digital Literacy',
    'English Proficiency': lang === 'id' ? 'Kemahiran Bahasa Inggris' : 'English Proficiency',
    'Graphic Design': lang === 'id' ? 'Desain Grafis' : 'Graphic Design',
    'Language': lang === 'id' ? 'Kemahiran Bahasa' : 'Language',
  };

  const baseCertifications: Certification[] = [
    {
      id: 1,
      name: 'MikroTik Certified Network Associate (MTCNA)',
      issuer: 'MikroTik – Universitas PGRI Madiun',
      date: lang === 'id' ? 'Februari 2026' : 'February 2026',
      category: categoryMap['Computer Networks'],
      fileUrl: '/certificates/mtcna.pdf',
    },
    {
      id: 2,
      name: 'IC3 Digital Literacy Global Standard 6',
      issuer: 'Certiport – Universitas PGRI Madiun',
      date: lang === 'id' ? 'Oktober 2025' : 'October 2025',
      category: categoryMap['Digital Literacy'],
      fileUrl: '/certificates/ic3-digital-literacy.pdf',
    },
    {
      id: 3,
      name: 'English for Academic Proficiency Test',
      issuer: 'Universitas PGRI Madiun',
      date: lang === 'id' ? 'Agustus 2025' : 'August 2025',
      category: categoryMap['English Proficiency'],
      fileUrl: '/certificates/english-proficiency.pdf',
    },
    {
      id: 4,
      name: 'Junior Graphic Design',
      issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      date: lang === 'id' ? 'April 2025' : 'April 2025',
      category: categoryMap['Graphic Design'],
      fileUrl: '/certificates/junior-graphic-design.pdf',
    },
    {
      id: 5,
      name: 'Desain Grafis – Level 3 KKNI Nasional',
      issuer: 'Lembaga Sertifikasi Kompetensi Teknologi Informasi dan Komunikasi',
      date: lang === 'id' ? 'Agustus 2021' : 'August 2021',
      category: categoryMap['Graphic Design'],
      fileUrl: '/certificates/graphic-design-level-3.pdf',
    },
    {
      id: 6,
      name: 'General English',
      issuer: 'English One Madiun',
      date: lang === 'id' ? 'November 2019' : 'November 2019',
      category: categoryMap['Language'],
      fileUrl: '/certificates/general-english.pdf',
    },
    {
      id: 7,
      name: 'Local Area Network Engineering',
      issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
      date: lang === 'id' ? 'Juni 2019' : 'June 2019',
      category: categoryMap['Computer Networks'],
      fileUrl: '/certificates/lan-engineering.pdf',
    },
  ];

  return baseCertifications;
}

// ─── Localized Skill Categories ──────────────────────────────────────────────

export function getLocalizedSkillCategories(lang: 'en' | 'id' = 'en'): SkillCategory[] {
  if (lang === 'id') {
    return [
      {
        category: 'Human Resources & Manajemen Talenta',
        subtitle:
          'Rekrutmen talenta, penapisan kandidat, orientasi personel, dan manajemen operasional tim harian.',
        skills: [
          'Rekrutmen dan Seleksi',
          'Akuisisi Talenta',
          'Manajemen Talenta',
          'Koordinasi Tim',
          'Manajemen Operasional',
          'Kepemimpinan dan Komunikasi',
          'Penyelesaian Masalah',
        ],
      },
      {
        category: 'Teknologi Informasi',
        subtitle:
          'Pengembangan aplikasi web full stack, logika backend, rekayasa basis data relasional, dan jaringan komputer.',
        skills: [
          'C',
          'C++',
          'PHP',
          'HTML',
          'CSS',
          'JavaScript',
          'React',
          'Laravel',
          'Next.js',
          'MySQL',
          'Pengembangan Web',
          'Pengembangan Full Stack',
          'Manajemen Basis Data',
          'MikroTik',
          'Pengalamatan IP (IP Addressing)',
          'Switching Jaringan',
          'Instalasi & Pemeliharaan Hardware/Software IT',
        ],
      },
      {
        category: 'Desain Grafis & Multimedia',
        subtitle:
          'Branding visual, percetakan komersial format besar, desain busana kustom, dan produksi multimedia digital.',
        skills: [
          'CorelDRAW',
          'Adobe Photoshop',
          'Adobe Premiere Pro',
          'Desain Grafis',
          'Produksi Konten Multimedia',
          'OBS Studio',
        ],
      },
    ];
  }

  return [
    {
      category: 'Human Resources & Talent Management',
      subtitle:
        'Talent recruitment, candidate screening, personnel onboarding, and day-to-day team operational management.',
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
      subtitle:
        'Full stack web application development, backend logic, relational database engineering, and computer networking.',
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
      subtitle:
        'Visual branding, commercial large-format printing, custom apparel design, and digital multimedia production.',
      skills: [
        'CorelDRAW',
        'Adobe Photoshop',
        'Adobe Premiere Pro',
        'Graphic Design',
        'Multimedia Content Production',
      ],
    },
  ];
}

// ─── Localized Testimonials (Highlights) ──────────────────────────────────────

export function getLocalizedTestimonials(lang: 'en' | 'id' = 'en'): Testimonial[] {
  if (lang === 'id') {
    return [
      {
        id: 1,
        name: 'PT Industri Kereta Api (Persero)',
        role: 'Full Stack Web Developer Intern',
        quote:
          'Mengembangkan tujuh fitur utama pada modul Inspection Order di aplikasi Paperless Inspection, mengimplementasikan logika backend, integrasi database MySQL, dan arsitektur UI berbasis server.',
        rating: 7,
        reviews: 0,
      },
      {
        id: 2,
        name: 'LUXO Management',
        role: 'HR Generalist (Talent & Operations) · Agensi Livestreaming',
        quote:
          'Mengeksekusi rekrutmen menyeluruh, menyeleksi hampir 100 kandidat dan sukses memilih 15 talenta host berkualifikasi, sekaligus memimpin operasional harian dan kemitraan platform.',
        rating: 100,
        reviews: 0,
      },
      {
        id: 3,
        name: 'AA Victory Digital Printing',
        role: 'Graphic Designer',
        quote:
          'Mengelola hingga 150 proyek desain secara simultan, dengan target produksi harian lebih dari 20 desain, memproduksi materi promosi dan percetakan skala komersial.',
        rating: 150,
        reviews: 0,
      },
      {
        id: 4,
        name: 'Tjoa Style',
        role: 'Owner · Bisnis Pakaian Kustom',
        quote:
          'Membangun dan mengelola usaha pakaian mandiri, melayani lebih dari 15 klien organisasi dan 20 pelanggan individu dengan desain mockup kustom dan produksi end-to-end.',
        rating: 15,
        reviews: 0,
      },
    ];
  }

  return [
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
      role: 'HR Generalist (Talent & Operations) · Livestreaming Agency',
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
      role: 'Owner · Custom Clothing Business',
      quote:
        'Built and managed an independent clothing venture, serving more than 15 organizational clients and 20 individual customers with custom mockup design and end-to-end production.',
      rating: 15,
      reviews: 0,
    },
  ];
}

// ─── Default Static Exports (Backward Compatible) ───────────────────────────

export const projects = getLocalizedProjects('en');
export const services = getLocalizedServices('en');
export const experiences = getLocalizedExperiences('en');
export const education = getLocalizedEducation('en');
export const organizations = getLocalizedOrganizations('en');
export const certifications = getLocalizedCertifications('en');
export const skillCategories = getLocalizedSkillCategories('en');
export const testimonials = getLocalizedTestimonials('en');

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
];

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

export const partners: string[] = [];
