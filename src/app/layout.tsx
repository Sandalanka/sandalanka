import type { Metadata } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";
import { PreloaderProvider } from "@/components/preloader";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Particles from "@/components/particles";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: config.title,
  description: config.description,
  keywords: config.keywords,
  authors: [{ name: config.name }],
  openGraph: { title: config.title, description: config.description, url: config.site, type: "website" },
  twitter: { card: "summary_large_image", title: config.title, description: config.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} dark font-sans`} suppressHydrationWarning>
      <body>
        <PreloaderProvider>
          <Particles />
          <Header />
          {children}
          <Footer />
        </PreloaderProvider>
      </body>
    </html>
  );
}
