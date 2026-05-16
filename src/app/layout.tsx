import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { brand } from "@/data/site";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${brand.name} | Modern Fine Dining`,
  description: brand.description,
  keywords: [
    "restaurant",
    "fine dining",
    "urban flame kitchen",
    "modern cuisine",
    "reservations",
    "menu",
  ],
  authors: [{ name: brand.name }],
  openGraph: {
    title: brand.name,
    description: brand.tagline,
    type: "website",
    locale: "en_US",
    siteName: brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: brand.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0a09",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${poppins.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="noise-overlay gradient-radial min-h-full bg-stone-950 text-stone-50 antialiased"
        suppressHydrationWarning
      >
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
