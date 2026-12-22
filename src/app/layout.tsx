import type { Metadata } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";

const heading = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading-src",
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Fauzi Ilyas Saputra | Fullstack Developer",
  description:
    "Portofolio fullstack developer: Next.js, Laravel, Supabase, MySQL.",
  keywords: [
    "Fauzi Ilyas Saputra",
    "Fullstack Developer",
    "Next.js Developer",
    "Portfolio Developer Indonesia",
  ],
  authors: [{ name: "Fauzi Ilyas Saputra" }],
  openGraph: {
    title: "Fauzi Ilyas Saputra | Fullstack Web Developer",
    description:
      "Portofolio proyek fullstack: POS Coffee Shop System dan Warehouse Inventory System.",
    url: "https://portofoliofauziilyassaputra.vercel.app",
    siteName: "Fauzi Ilyas Saputra Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Fauzi Ilyas Saputra - Fullstack Web Developer",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fauzi Ilyas Saputra | Fullstack Web Developer",
    description: "Portofolio proyek fullstack: Next.js, Supabase, Laravel.",
    images: ["/og-image.png"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  print(URL(url));
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${heading.variable} ${body.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
