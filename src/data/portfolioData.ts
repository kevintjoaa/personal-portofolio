export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  bio: string[];
  avatar: string;
  availability: string;
  cvUrl: string;
  email: string;
  phone: string;
  location: string;
  languages: string[];
  yearsExperience: number;
  completedProjects: number;
  satisfiedClients: number;
  awardsCount: number;
  socials: {
    name: string;
    url: string;
    icon: string;
  }[];
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  technologies: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  company: string;
  location: string;
  description: string;
  technologies: string[];
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  grade: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: number; // percentage 0-100
    icon?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string; // 'Web App' | 'UI/UX Design' | 'Mobile App' | 'Open Source'
  image: string;
  tags: string[];
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  results: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface WorkProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string[];
  author: string;
  tags: string[];
}

export const portfolioData = {
  personal: {
    name: "Alex Pratama",
    role: "Senior Frontend Developer & UI/UX Specialist",
    tagline: "Membangun Aplikasi Web Modern Berkinerja Tinggi & Desain Antarmuka yang Intuitif",
    availability: "Tersedia untuk Pekerjaan Full-time / Remote",
    cvUrl: "#contact",
    email: "alex.pratama.dev@example.com",
    phone: "+62 812-3456-7890",
    location: "Jakarta, Indonesia (Open to Relocation / Remote)",
    languages: ["Bahasa Indonesia (Native)", "English (Professional Working)"],
    yearsExperience: 5,
    completedProjects: 48,
    satisfiedClients: 36,
    awardsCount: 6,
    bio: [
      "Saya adalah seorang Software Engineer yang berfokus pada Frontend Development dan UI/UX Engineering dengan pengalaman lebih dari 5 tahun dalam membangun aplikasi web modern, terukur, dan berpusat pada pengguna.",
      "Spesialisasi saya meliputi ekosistem React, TypeScript, Next.js, arsitektur micro-frontend, serta optimasi performa web (Core Web Vitals). Saya memiliki dedikasi tinggi terhadap kode yang bersih, terdokumentasi rapi, dan mudah dirawat.",
      "Saya siap memberikan kontribusi maksimal bagi tim engineering perusahaan Anda, membawa inovasi produk ke tingkat berikutnya dan menciptakan nilai nyata bagi para pengguna."
    ],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    socials: [
      { name: "GitHub", url: "https://github.com", icon: "Github" },
      { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
      { name: "Twitter", url: "https://twitter.com", icon: "Twitter" },
      { name: "Dribbble", url: "https://dribbble.com", icon: "Dribbble" }
    ]
  } as PersonalInfo,

  services: [
    {
      id: "srv-1",
      icon: "Code2",
      category: "Frontend Engineering",
      title: "Web Application Development",
      shortDesc: "Pengembangan aplikasi web Single Page Application (SPA) & Server Side Rendering (SSR) dengan React, TypeScript, dan Next.js berkinerja tinggi.",
      fullDesc: "Membangun web app yang tangguh, responsive, dan modular menggunakan best practice modern web development. Dilengkapi state management terstruktur, lazy loading, dan arsitektur komponen reusable.",
      features: [
        "Arsitektur Komponen Reusable & Clean Code",
        "Optimasi Core Web Vitals & Loading Speed",
        "Integrasi RESTful API & GraphQL",
        "Responsive Pixel-Perfect di Semua Layar"
      ],
      technologies: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux/Zustand"]
    },
    {
      id: "srv-2",
      icon: "Palette",
      category: "User Experience",
      title: "UI/UX & Product Design",
      shortDesc: "Perancangan wireframing, interactive prototyping, dan design system komprehensif menggunakan Figma yang berfokus pada user engagement.",
      fullDesc: "Mulai dari user research, persona creation, wireframe, hingga high-fidelity mockup interaktif. Memastikan konsistensi visual di seluruh lini produk dengan Design Tokens.",
      features: [
        "Figma Interactive Prototyping",
        "Design System & Style Guide Terstandar",
        "User Journey Mapping & Usability Testing",
        "Prinsip Aksesibilitas Web (WCAG 2.1 AA)"
      ],
      technologies: ["Figma", "Design Tokens", "Wireframing", "User Testing"]
    },
    {
      id: "srv-3",
      icon: "Cpu",
      category: "Architecture",
      title: "Performance & SEO Tuning",
      shortDesc: "Audit mendalam performa aplikasi, SEO teknis, tree-shaking, caching strategy, dan peningkatan skor Google Lighthouse hingga 95+.",
      fullDesc: "Mengoptimalkan asset loading, bundle size analysis, semantic HTML5, server-side caching, dan dynamic metadata untuk memaksimalkan konversi serta visibilitas mesin pencari.",
      features: [
        "Lighthouse Score 95+ Optimization",
        "Bundle Size Splitting & Tree Shaking",
        "SEO Meta Tags & Structured Data (JSON-LD)",
        "Image WebP/AVIF Compression & CDN Strategy"
      ],
      technologies: ["Lighthouse", "Vite", "Webpack", "Schema.org", "Web Vitals"]
    },
    {
      id: "srv-4",
      icon: "Smartphone",
      category: "Mobile First",
      title: "Responsive & Progressive Web App",
      shortDesc: "Penerapan standar Progressive Web App (PWA) dengan kapabilitas offline, push notifications, dan pengalaman seluler sekelas native.",
      fullDesc: "Memberikan pengalaman seluler terbaik tanpa jeda. Dilengkapi service workers untuk offline capability, instalasi layar utama (A2HS), dan fluid layout responsif.",
      features: [
        "Offline-First Capability dengan Service Worker",
        "Mobile App-like Touch Gestures & Navigation",
        "Instalasi Home Screen (A2HS)",
        "Adaptive Viewport Sizing (Mobile, Tablet, Desktop)"
      ],
      technologies: ["PWA", "Service Worker", "Mobile UX", "Touch Gestures"]
    },
    {
      id: "srv-5",
      icon: "Layers",
      category: "Design System",
      title: "Design System & Component Library",
      shortDesc: "Pembangunan perpustakaan komponen UI internal perusahaan berbasis Tailwind CSS & Storybook untuk mempercepat delivery tim engineering.",
      fullDesc: "Menghilangkan friksi antara desainer dan programmer dengan komponen terdokumentasi rapi, headless UI accessibility, dan automasi visual regression test.",
      features: [
        "Dokumentasi Interaktif Storybook",
        "Headless Accessible Components (Radix/Aria)",
        "Atomic Design Pattern Implementation",
        "NPM Package Ready & Versioned"
      ],
      technologies: ["Storybook", "Tailwind CSS", "Radix UI", "Jest/RTL"]
    },
    {
      id: "srv-6",
      icon: "Database",
      category: "Integration",
      title: "API & Backend Integration",
      shortDesc: "Integrasi menyeluruh dengan database headless, autentikasi OAuth/JWT, microservices, dan payment gateway yang aman.",
      fullDesc: "Menghubungkan frontend dengan RESTful/GraphQL backend secara aman menggunakan Axios, TanStack Query, websocket real-time, dan manajemen token yang aman.",
      features: [
        "TanStack Query (React Query) Caching",
        "OAuth2, JWT & Session Authentication",
        "Realtime WebSocket Integration",
        "Error Boundary & Network Resilience"
      ],
      technologies: ["TanStack Query", "REST API", "GraphQL", "Supabase", "Node.js"]
    }
  ] as ServiceItem[],

  experiences: [
    {
      id: "exp-1",
      period: "2023 - Sekarang",
      title: "Senior Frontend Engineer",
      company: "TechNova Solutions Indonesia",
      location: "Jakarta, Indonesia",
      description: "Memimpin tim frontend yang terdiri dari 6 engineer dalam pengembangan core platform SaaS e-commerce. Meningkatkan kecepatan loading aplikasi sebesar 42% dan menurunkan bounce rate sebesar 18% melalui implementasi Next.js SSR dan caching pintar.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Docker"]
    },
    {
      id: "exp-2",
      period: "2021 - 2023",
      title: "Frontend Developer",
      company: "Digital Nusantara Labs",
      location: "Bandung, Indonesia (Hybrid)",
      description: "Mengembangkan lebih dari 15 modul web application untuk klien korporat finansial dan logistik. Bertanggung jawab atas migrasi legacy jQuery codebase ke modern React SPA dengan zero-downtime.",
      technologies: ["React", "Redux Toolkit", "REST API", "SCSS", "Figma", "Jest"]
    },
    {
      id: "exp-3",
      period: "2019 - 2021",
      title: "Junior Web Developer & UI Designer",
      company: "Inovasi Kreasi Media",
      location: "Yogyakarta, Indonesia",
      description: "Merancang wireframe, prototype interaktif, dan slicing kode frontend ke dalam template HTML5/CSS3/JavaScript yang responsif dan standar SEO tinggi.",
      technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "Figma", "WordPress"]
    }
  ] as ExperienceItem[],

  educations: [
    {
      id: "edu-1",
      period: "2015 - 2019",
      degree: "Sarjana Komputer (S.Kom) - Teknik Informatika",
      institution: "Universitas Indonesia",
      location: "Depok, Indonesia",
      grade: "IPK: 3.82 / 4.00 (Cum Laude)",
      description: "Fokus pada Rekayasa Perangkat Lunak, Arsitektur Sistem Web, dan Human-Computer Interaction (HCI). Aktif sebagai asisten laboratorium algoritma pemrograman."
    },
    {
      id: "edu-2",
      period: "2022 - 2023",
      degree: "Sertifikasi Profesional Frontend Developer",
      institution: "Meta / Coursera Professional Certificate",
      location: "Online / Global Credential",
      grade: "Score: 98.5%",
      description: "Sertifikasi komprehensif mencakup Advanced React Patterns, Principles of UX/UI Design, Version Control with Git, and Capstone Project."
    }
  ] as EducationItem[],

  skills: [
    {
      category: "Frontend Development",
      skills: [
        { name: "React / React 19", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Next.js / SSR", level: 88 },
        { name: "Tailwind CSS", level: 96 },
        { name: "HTML5 / Semantic Web", level: 98 },
        { name: "CSS3 / Modern Layouts (Grid/Flex)", level: 95 }
      ]
    },
    {
      category: "State & Data Management",
      skills: [
        { name: "Zustand / Redux Toolkit", level: 90 },
        { name: "TanStack Query (React Query)", level: 92 },
        { name: "REST API Integration", level: 95 },
        { name: "GraphQL Basics", level: 75 }
      ]
    },
    {
      category: "Design & Developer Tools",
      skills: [
        { name: "Figma (UI/UX Prototyping)", level: 88 },
        { name: "Git / GitHub Workflow", level: 92 },
        { name: "Vite / Build Optimization", level: 89 },
        { name: "Jest / React Testing Library", level: 80 }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "proj-1",
      title: "Enterprise SaaS Analytics Dashboard",
      category: "Web Application",
      featured: true,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
      tags: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Zustand"],
      summary: "Dashboard analitik real-time multifungsi untuk memonitor metrik bisnis, pendapatan, retensi pengguna, dan visualisasi grafik interaktif.",
      overview: "Platform analitik SaaS skala korporat yang memproses data analitik secara real-time dengan filter kustom, ekspor laporan PDF/Excel, dan sistem perizinan role-based.",
      problem: "Klien mengalami kendala load data lambat ketika merender puluhan ribu baris data pada browser dan dashboard lama tidak responsif di perangkat tablet.",
      solution: "Mengimplementasikan virtual scrolling dengan TanStack Virtual, state management terisolasi menggunakan Zustand, serta visualisasi grafik responsif berbasis SVG.",
      results: [
        "Waktu rendering grafik turun dari 2.4 detik menjadi 180 ms.",
        "Mendukung 100,000+ data point tanpa freeze UI.",
        "Dipakai oleh 20+ tim korporat secara harian."
      ],
      liveUrl: "https://example.com/demo-analytics",
      githubUrl: "https://github.com/example/analytics-dashboard"
    },
    {
      id: "proj-2",
      title: "OmniCart - E-Commerce Platform & Checkout",
      category: "Web Application",
      featured: true,
      image: "https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=1000&q=80",
      tags: ["Next.js", "React", "TypeScript", "Tailwind", "Stripe API"],
      summary: "Aplikasi e-commerce modern dengan pencarian instan, filter multi-kategori, keranjang belanja interaktif, dan integrasi payment gateway Stripe.",
      overview: "Toko daring berkinerja tinggi yang dibangun untuk pengalaman belanja mulus dengan performa Core Web Vitals mendekati sempurna (skor 98 di Lighthouse).",
      problem: "Tingginya angka cart abandonment pada proses checkout toko konvensional karena alur yang rumit dan loading halaman yang lambat.",
      solution: "Membangun checkout 1-langkah (One-Step Checkout) dengan validasi real-time, lazy loading gambar berformat WebP, dan optimasi font.",
      results: [
        "Peningkatan conversion rate checkout sebesar 24%.",
        "Skor Google Lighthouse Performance 99/100.",
        "Mendapatkan ulasan bintang 4.9 dari user feedback testing."
      ],
      liveUrl: "https://example.com/demo-ecommerce",
      githubUrl: "https://github.com/example/omnicart-storefront"
    },
    {
      id: "proj-3",
      title: "TaskPulse - Collaborative Project Management",
      category: "Web Application",
      featured: true,
      image: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=1000&q=80",
      tags: ["React", "DnD Kit", "Tailwind CSS", "WebSockets", "Firebase"],
      summary: "Aplikasi manajemen tugas ala Trello/Kanban dengan fitur drag-and-drop mulus, collaborative cursor real-time, dan automation webhook.",
      overview: "Alat produktivitas tim untuk mengelola sprint, backlog, dan deadline dengan interaksi drag-and-drop secepat kilat tanpa reload halaman.",
      problem: "Keterlambatan sinkronisasi status tugas antar anggota tim yang bekerja remote di zona waktu berbeda.",
      solution: "Memadukan React dengan @dnd-kit untuk animasi pergerakan kartu tugas yang mulus dan koneksi WebSocket untuk live synchronization.",
      results: [
        "Drag & Drop responsif dengan frame rate konstan 60 FPS.",
        "Sinkronisasi perubahan status tugas dalam waktu kurang dari 50 ms.",
        "Diuji oleh 500+ beta tester dengan 0 lag terdeteksi."
      ],
      liveUrl: "https://example.com/demo-taskpulse",
      githubUrl: "https://github.com/example/taskpulse-kanban"
    },
    {
      id: "proj-4",
      title: "FinWise - Personal Finance & Budgeting App",
      category: "Mobile App",
      featured: false,
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
      tags: ["React Native / PWA", "TypeScript", "Tailwind", "ApexCharts"],
      summary: "Aplikasi pencatat pengeluaran dan anggaran keuangan pribadi berbasis PWA dengan dukungan offline mode dan biometrics security.",
      overview: "Memberdayakan pengguna untuk memantau arus kas bulanan, target tabungan, serta prediksi pengeluaran berbasis pola historis.",
      problem: "Banyak pengguna malas mencatat keuangan karena aplikasi yang ada terlalu rumit dan harus terkoneksi internet.",
      solution: "Dibuat dengan pendekatan Mobile-First PWA yang bisa diinstal langsung ke homescreen Android/iOS dengan dukungan IndexedDB offline storage.",
      results: [
        "Dapat digunakan 100% saat tidak ada koneksi internet (offline-ready).",
        "Waktu input transaksi hanya butuh 3 detik.",
        "4.8 rating dari 1,200 pengguna aktif."
      ],
      liveUrl: "https://example.com/demo-finwise",
      githubUrl: "https://github.com/example/finwise-app"
    },
    {
      id: "proj-5",
      title: "Aura UI - Modern React Component Library",
      category: "Open Source",
      featured: false,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
      tags: ["React", "TypeScript", "Tailwind CSS", "Storybook", "NPM"],
      summary: "Koleksi komponen UI open-source siap pakai dengan dark mode bawaan, aksesibilitas penuh (ARIA), dan dukungan TypeScript ketat.",
      overview: "Paket npm yang menyediakan 40+ komponen UI berkualitas tinggi untuk mempercepat pembuatan antarmuka web modern bagi para developer.",
      problem: "Banyak library UI pihak ketiga yang ukurannya terlalu besar (bloated) dan sulit dikustomisasi dengan Tailwind CSS.",
      solution: "Membangun headless komponen berbasis Radix UI Primitives dengan styling Tailwind tanpa dependensi CSS eksternal yang berat.",
      results: [
        "Lebih dari 3,500+ bintang GitHub dan 20,000 download per bulan.",
        "Zero runtime CSS dependency.",
        "Skor kompatibilitas ARIA 100% pada audit aksibilitas."
      ],
      liveUrl: "https://example.com/demo-auraui",
      githubUrl: "https://github.com/example/auraui-components"
    },
    {
      id: "proj-6",
      title: "Zenith Design System & Brand Identity",
      category: "UI/UX Design",
      featured: false,
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80",
      tags: ["Figma", "UI/UX", "Design System", "Branding", "Tokens"],
      summary: "Desain sistem komprehensif mencakup color palette, typography hierarchy, icon set, dan 150+ varian komponen antarmuka.",
      overview: "Pondasi visual untuk produk teknologi B2B yang menyatukan bahasa desain di platform web, mobile iOS, dan Android.",
      problem: "Inkonsistensi desain antara produk lama dan baru yang membingungkan pengguna serta memperlambat tim engineering.",
      solution: "Menyusun Atomic Design System lengkap dengan auto-layout Figma 5.0, variables, dan token synchronization.",
      results: [
        "Memangkas waktu desain UI layar baru hingga 60%.",
        "Diadopsi secara penuh oleh 3 tim produk cross-functional.",
        "Dokumentasi panduan desain setebal 80+ halaman."
      ],
      liveUrl: "https://example.com/demo-zenith-figma",
      githubUrl: "https://github.com/example/zenith-design-system"
    }
  ] as ProjectItem[],

  processSteps: [
    {
      step: "01",
      title: "Riset & Analisis Kebutuhan",
      description: "Memahami tujuan bisnis, user persona, kebutuhan teknis proyek, serta arsitektur yang paling efektif.",
      icon: "Search"
    },
    {
      step: "02",
      title: "Wireframing & Desain UI",
      description: "Menyusun sketsa alur pengguna, wireframe interaktif di Figma, dan visualisasi prototype yang memikat.",
      icon: "PenTool"
    },
    {
      step: "03",
      title: "Pengembangan Kode Bersih",
      description: "Menulis kode React/TypeScript yang modular, terdokumentasi, scalable, dan mengacu pada standar terbaik.",
      icon: "Code"
    },
    {
      step: "04",
      title: "Pengujian & Deployment",
      description: "Melakukan audit performa, cross-browser testing, accessibility check, dan deployment otomatis ke Vercel.",
      icon: "Rocket"
    }
  ] as WorkProcessStep[],

  testimonials: [
    {
      id: "test-1",
      name: "Budi Santoso",
      role: "VP of Engineering",
      company: "TechNova Solutions",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      quote: "Alex adalah salah satu Frontend Engineer paling berbakat yang pernah bekerja sama dengan saya. Kemampuannya mengubah rancangan desain yang kompleks menjadi kode React yang sangat cepat dan bersih sungguh luar biasa."
    },
    {
      id: "test-2",
      name: "Sarah Wijaya",
      role: "Lead Product Manager",
      company: "Digital Nusantara Labs",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      quote: "Sangat komunikatif, proaktif dalam memberikan solusi alternatif, dan selalu menyelesaikan tugas tepat waktu. Kualitas antarmuka yang dibuatnya meningkatkan kepuasan pengguna kami secara signifikan."
    },
    {
      id: "test-3",
      name: "Michael Chen",
      role: "Chief Technology Officer",
      company: "Global Ventures Asia",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      quote: "Penguasaan mendalam atas TypeScript dan ekosistem modern web membuat proses integrasi API berjalan tanpa hambatan. Sangat direkomendasikan untuk tim yang menginginkan standar kualitas tinggi."
    }
  ] as TestimonialItem[],

  blogPosts: [
    {
      id: "blog-1",
      title: "Optimasi Core Web Vitals pada Aplikasi React & Next.js Modern",
      category: "Frontend Performance",
      date: "28 Oktober 2026",
      readTime: "5 min baca",
      author: "Alex Pratama",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      summary: "Panduan praktis meningkatkan skor Largest Contentful Paint (LCP) dan Cumulative Layout Shift (CLS) untuk performa web terbaik.",
      content: [
        "Dalam lanskap web saat ini, kecepatan bukan lagi sekadar pelengkap, melainkan faktor penentu retensi pengguna dan peringkat SEO.",
        "Metrik Core Web Vitals yang ditetapkan Google berfokus pada tiga aspek utama: Largest Contentful Paint (LCP) untuk kecepatan loading, Interaction to Next Paint (INP) untuk responsivitas interaksi, dan Cumulative Layout Shift (CLS) untuk stabilitas visual.",
        "Untuk mengoptimasi LCP pada React, pastikan elemen hero image dimuat secara eager dan menggunakan format modern seperti WebP atau AVIF dengan dimensi rasio aspek eksplisit.",
        "Hindari layout shift dengan selalu menetapkan reservasi ruang (skeleton loading atau aspect-ratio CSS) pada konten dinamis dan iklan."
      ],
      tags: ["React", "Performance", "SEO", "Next.js"]
    },
    {
      id: "blog-2",
      title: "Strategi State Management: Kapan Menggunakan Zustand vs React Context",
      category: "Architecture",
      date: "15 Oktober 2026",
      readTime: "6 min baca",
      author: "Alex Pratama",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      summary: "Membedah kelebihan dan kekurangan Zustand dibandingkan React Context bawaan untuk menghindari re-render yang tidak diinginkan.",
      content: [
        "React Context bawaan sangat bagus untuk state global statis yang jarang berubah seperti tema (Dark/Light mode) atau bahasa aplikasi.",
        "Namun ketika digunakan untuk state yang frekuensi perubahannya tinggi, Context dapat menyebabkan seluruh subtree komponen re-render secara tidak perlu.",
        "Zustand hadir dengan ukuran bundle hanya ~1KB dan mendukung selector subscription otomatis, sehingga hanya komponen yang mengonsumsi state tertentu yang akan di-render ulang."
      ],
      tags: ["State Management", "Zustand", "React", "Clean Code"]
    },
    {
      id: "blog-3",
      title: "Membangun Design System yang Dapat Diskalakan dari Figma ke Kode",
      category: "UI/UX & Design",
      date: "02 Oktober 2026",
      readTime: "4 min baca",
      author: "Alex Pratama",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
      summary: "Cara menjembatani desainer dan developer menggunakan Design Tokens dan komponen atomic untuk konsistensi produk.",
      content: [
        "Design System bukan hanya sekadar kumpulan tombol dan warna di Figma, melainkan bahasa komunikasi bersama antara tim desain dan tim teknik.",
        "Dengan mendefinisikan Design Tokens (warna, spacing, radius, tipografi) dalam format JSON, kita dapat mengekspornya langsung ke konfigurasi Tailwind CSS secara otomatis.",
        "Hasilnya adalah kecepatan perilisan fitur yang jauh lebih cepat serta zero desync antara tampilan desain dan kode produksi."
      ],
      tags: ["Design System", "Figma", "Tailwind CSS", "UI/UX"]
    }
  ] as BlogPostItem[]
};
