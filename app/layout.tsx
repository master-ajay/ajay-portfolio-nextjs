import type { Metadata } from "next";
import { Roboto, Poppins, Raleway } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Schema from "@/components/Schema";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const raleway = Raleway({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: {
    default: "Ajay Pal Rawat – Full-Stack & AI Developer Portfolio",
    template: "%s | Ajay Pal Rawat",
  },
  description:
    "Portfolio website of Ajay Pal Rawat: Full-Stack Developer, AI Integration Specialist & MERN Stack Expert based in Jaipur, India.",
  keywords: [
    "Ajay Pal Rawat",
    "Full Stack Developer",
    "AI Developer",
    "MERN Developer",
    "React Developer",
    "Node.js Developer",
    "LangChain Developer",
    "TypeScript Developer",
    "Portfolio",
  ],
  authors: [{ name: "Ajay Pal Rawat" }],
  creator: "Ajay Pal Rawat",
  metadataBase: new URL("https://ajay-pal-rawat.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ajay-pal-rawat.vercel.app",
    siteName: "Ajay Pal Rawat Portfolio",
    title: "Ajay Pal Rawat – Full-Stack & AI Developer",
    description:
      "Portfolio website of Ajay Pal Rawat: Full-Stack Developer, AI Integration Specialist & MERN Stack Expert.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ajay Pal Rawat - Full-Stack & AI Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Pal Rawat – Full-Stack & AI Developer",
    description:
      "Portfolio website of Ajay Pal Rawat: Full-Stack Developer, AI Integration Specialist & MERN Stack Expert.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Schema />
      </head>
      <body
        className={`${roboto.variable} ${poppins.variable} ${raleway.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
