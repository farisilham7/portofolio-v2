export const PROFILE = {
  name: "Muhammad Faris Ilham",
  initials: "MFI",
  role: "Full-Stack Web Developer & Informatika Educator",
  tagline:
    "Membangun aplikasi web modern yang cepat, aman, dan interaktif—dari arsitektur database PostgreSQL hingga antarmuka responsif.",
  email: "farissome24@gmail.com",
  socials: {
    github: "https://github.com/farisilham7",
    linkedin: "https://www.linkedin.com/in/muhammad-faris-ilham-b74b38451/",
    instagram: "https://www.instagram.com/elvariss___/",
  },
};

export const PROJECTS = [
  {
    id: "keesmu",
    title: "KeesMU v1.0.0",
    badge: "Hero Project",
    description:
      "Aplikasi web Full-Stack manajemen keuangan pribadi yang terinspirasi dari kata Kīs (kantong uang) dan Madinatul 'Ulum. Dirancang menggantikan pencatatan manual dengan antarmuka bersih, bebas iklan, dan isolasi data aman per pengguna.",
    tech: ["React", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Recharts"],
    liveUrl: "https://kees-mu.vercel.app/",
    repoUrl: "https://github.com/farisilham7/keesmu",
    featured: true,
  },
  {
    id: "finance-tracker",
    title: "Finance-Tracker",
    badge: "Web App",
    description:
      "Sistem manajemen keuangan berbasis web yang membantu pengguna memantau anggaran, mengkategorikan transaksi, dan menganalisis laporan pengeluaran secara efisien.",
    tech: ["JavaScript", "HTML/CSS", "Budgeting"],
    liveUrl: "",
    repoUrl: "https://github.com/farisilham7/finance-tracker",
    featured: false,
  },
  {
    id: "todo-list-app",
    title: "To-Do List App",
    badge: "Productivity",
    description:
      "Aplikasi daftar tugas interaktif dengan fitur penambahan tugas, penyaringan status, dan penyimpanan data lokal untuk meningkatkan produktivitas harian.",
    tech: ["JavaScript", "Local Storage", "UI/UX"],
    liveUrl: "",
    repoUrl: "https://github.com/farisilham7/todo-list-app",
    featured: false,
  },
];

export const SKILLS = [
  {
    category: "Frontend",
    items: ["Next.js", "React JS", "Tailwind CSS", "Framer Motion", "HTML5 / CSS3"],
  },
  {
    category: "Backend & Database",
    items: ["PostgreSQL", "Supabase (Auth & RLS)", "Node.js", "REST API"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git & GitHub", "Vercel", "VS Code", "Python (Basics)"],
  },
];