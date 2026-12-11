import type { Metadata } from "next";
import { Lora, National_Park } from "next/font/google";
import { Footer } from "@/components/footer/Footer";
import { Header } from "@/components/header/Header";
import { site } from "@/items/site";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--serif" });
// Round-ended, single-stroke letterforms: the closest web font to drafting-template lettering.
const park = National_Park({ subsets: ["latin"], variable: "--draft" });

const title = "Vinit M | Full-Stack Engineer";
const description = "Vinit is a full-stack engineer in Mumbai, building web apps with Next.js, React and TypeScript.";

// app/opengraph-image.png is picked up automatically for both Open Graph and X.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Vinit M" },
  description,
  openGraph: { title, description, url: site.url, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${park.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-black">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
