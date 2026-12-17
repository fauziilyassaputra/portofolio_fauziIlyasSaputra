export type ProjectLink = {
  label: string;
  url: string;
  type: "github" | "demo" | "video";
};

export type Project = {
  slug: string;
  title: string;
  category: "Course Project" | "University Project" | "Personal Project";
  description: string;
  features: string[];
  stack: string[];
  image: string;
  links: ProjectLink[];
};

export const PROJECT: Project[] = [
  {
    slug: "pos-coffee-shop",
    title: "POS Coffee Shop System",
    category: "Course Project",
    description:
      "Sistem point-of-sale untuk kedai kopi dengan manajemen menu, meja, dan transaksi order dine-in maupun takeaway, lengkap dengan kalkulasi pajak dan biaya layanan otomatis.",
    features: [
      "Manajemen menu dengan kategori dan diskon per item",
      "Order dine-in & takeaway dengan status granular (Pending → Ready → Served)",
      "Kalkulasi otomatis subtotal, pajak 12%, dan service charge 5%",
      "Mode guest demo dengan reset data otomatis untuk showcase publik",
    ],
    stack: ["Next.js", "Supabase", "shadcn/ui"],
    image: "/images/projects/pos-coffee-shop.png",
    links: [
      {
        label: "Live Demo",
        url: "https://wpucafepos.vercel.app/",
        type: "demo",
      },
      {
        label: "Video Demo",
        url: "https://www.loom.com/share/43068289a0a547ad8c5eb25df2abe386",
        type: "video",
      },
      {
        label: "GitHub",
        url: "https://github.com/fauziilyassaputra/realtime_point_of_sales",
        type: "github",
      },
    ],
  },
  {
    slug: "warehouse-system",
    title: "Warehouse Inventory System",
    category: "University Project",
    description:
      "Sistem manajemen inventaris untuk mencatat stok masuk dan keluar, dengan dashboard real-time dan notifikasi otomatis saat stok produk mendekati batas minimum.",
    features: [
      "Dashboard dengan ringkasan stok, pergerakan 30 hari terakhir, dan alert stok menipis",
      "Pencatatan transaksi masuk/keluar dengan nomor referensi otomatis",
      "Manajemen produk dan kategori",
      "Struktur database relasional untuk pelaporan inventaris yang akurat",
    ],
    stack: ["Laravel", "MySQL"],
    image: "/images/projects/warehouse-system.png",
    links: [
      {
        label: "Video Demo",
        url: "https://www.loom.com/share/4e448d5be4f24282a4ee9e415a435d46",
        type: "video",
      },
      {
        label: "GitHub",
        url: "https://github.com/fauziilyassaputra/uas-wad",
        type: "github",
      },
    ],
  },
];
