import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import StickyHeader from "./StickyHeader";
import SmoothReveal from "./SmoothReveal";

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
  title: "Brand – AI Website Builder for Modern Businesses",
  description:
    "Generate, launch, and iterate your website in minutes. SEO-ready, responsive, and blazing fast.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <StickyHeader />
        <main className="min-h-dvh">
          <SmoothReveal />
          {children}
        </main>
        <footer className="border-t border-white/10 py-10 mt-20">
          <div className="container mx-auto px-4 text-sm text-foreground/70 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div>© {new Date().getFullYear()} SiteForge. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
