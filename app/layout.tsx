
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://kanak-portfolio-lake.vercel.app"),
  title: {
    default: "Kanak Chouhan | Software Developer",
    template: "%s | Kanak Chouhan",
  },

  description:
    "Kanak Chouhan is a software developer building modern websites, web applications, dashboards, and AI-powered solutions for businesses.",

  keywords: [
    "Kanak Chouhan",
    "Software Developer",
    "Freelance Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Web Application Development",
    "AI Integration",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Kanak Chouhan | Software Developer",
    description:
      "Modern websites, web applications, and AI-powered solutions for businesses.",
    type: "website",
    siteName: "Kanak Chouhan Portfolio",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Kanak Chouhan | Software Developer",
    description:
      "Building modern digital experiences for businesses.",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
