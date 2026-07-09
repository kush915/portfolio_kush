import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kush Prajapati | Professional Web Developer Portfolio",
  description:
    "Explore the portfolio of Kush, a professional Web Developer, Programmer, and IT Student specializing in Next.js, React, cybersecurity auditing, and database integrations.",
  keywords: [
    "Kush Prajapati",
    "Web Developer Portfolio",
    "IT Student Portfolio",
    "React Developer",
    "Next.js Developer",
    "Cybersecurity Student",
  ],
  authors: [{ name: "Kush Prajapati" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA] text-[#111111] selection:bg-[#F4B400]/20 selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
