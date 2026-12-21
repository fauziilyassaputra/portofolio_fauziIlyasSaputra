export type TimelineItem = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  type: "education" | "training";
};

export const SITE_CONFIG = {
  name: "Fauzi Ilyas Saputra",
  role: "Fullstack Web Developer",
  tagline: "Membangun dan merawat website bisnis dari database sampai tampilan",
  heroDescription:
    "Mahasiswa Computer Science dengan pengalaman proyek nyata membangun sistem bisnis end-to-end — mulai dari POS, manajemen inventaris, hingga sistem operasional, menggunakan Next.js, Supabase, dan Laravel.",
  cvUrl: "/cv.pdf",
  profileImage: "/images/my-profile.jpg",
  bio: [
    "Saya mahasiswa Computer Science yang fokus membangun sistem bisnis fullstack — dari antarmuka yang nyaman dipakai sampai database yang terstruktur rapi di baliknya.",
    "Dua proyek utama saya adalah sistem point-of-sale untuk coffee shop (Next.js + Supabase) dan sistem manajemen inventaris gudang (Laravel + MySQL), keduanya dibangun dari kebutuhan bisnis nyata: transaksi, kalkulasi otomatis, dan pelaporan.",
    "Selain pengembangan web, saya juga sedang memperdalam dasar keamanan siber (security operations) untuk memahami sistem yang saya bangun dari sisi pertahanan, bukan cuma fungsionalitas.",
  ],
};

export const TECH_STACK = [
  {
    category: "Frontend",
    items: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    category: "Backend & Database",
    items: ["Laravel", "Supabase", "PostgreSQL", "MySQL"],
  },
  {
    category: "Lainnya",
    items: ["Python", "Git", "Vercel"],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    period: "Sep 2025 - Sekarang",
    title: "Bachelor of Computer Science",
    subtitle: "Cakrawala University, Jakarta",
    description:
      "Cumulative GPA 3.62/4.00. Fokus pada pengembangan web dan keamanan sistem web",
    type: "education",
  },
  {
    period: "2026",
    title: "Fullstack Next.js Course",
    subtitle: "WPU (Web Programming UNPAS)",
    description:
      "Membangun sistem POS Coffee Shop end-to-end menggunakan Next.js, Supabase, dan shadcn/ui.",
    type: "training",
  },
  {
    period: "2026",
    title: "Pre-Security Certification",
    subtitle: "TryHackMe",
    description:
      "Mempelajari dasar keamanan siber dan konsep security operations (SOC).",
    type: "training",
  },
];
