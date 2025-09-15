import StickyHeader from "../StickyHeader";
import SmoothReveal from "../SmoothReveal";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "../globals.css";
import NavAr from "./NavAr";

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Brand – مواقع حديثة للأعمال",
  description:
    "نبني مواقع عصرية وسريعة الاستجابة مع تحسين SEO واستضافة سريعة.",
};

const StickyHeaderAr = () => (
  <header className="sticky top-2 z-50">
    <div className="container mx-auto px-4">
      <div className="transition-all duration-300 ease-out mx-auto max-w-5xl rounded-2xl bg-white/5 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.15)] supports-[backdrop-filter]:bg-white/5 backdrop-blur py-2 px-4">
        <NavAr />
      </div>
    </div>
  </header>
);

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <StickyHeaderAr />
        <main className="min-h-dvh">
          <SmoothReveal />
          {children}
        </main>
      </body>
    </html>
  );
}



