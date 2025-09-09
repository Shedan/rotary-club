import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/index.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rotary Club Kyiv International Business",
  description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need.",
  keywords: "Rotary Club, Kyiv, International Business, Charity, Community Service, Business Networking",
  authors: [{ name: "Rotary Club Kyiv International Business" }],
  openGraph: {
    title: "Rotary Club Kyiv International Business",
    description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotary Club Kyiv International Business",
    description: "Where business leaders connect and serve on a voluntary basis to improve lives of those in need.",
  },
  icons: {
    icon: "/images/logo/logo.avif",
    shortcut: "/images/logo/logo.avif",
    apple: "/images/logo/logo.avif",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

