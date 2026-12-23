import type { Metadata } from "next";
import { Prompt, Kanit, Sarabun } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  weight: ["300", "400", "500", "700"],
  subsets: ["thai", "latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: "VectraCore Pro | ข้อมูลผลิตภัณฑ์และหลักฐานทางวิทยาศาสตร์",
  description: "ข้อมูลสูตร 16 องค์ประกอบ แนวคิด Tri-Synergy หลักฐานอ้างอิง และข้อควรระวังของผลิตภัณฑ์เสริมอาหาร VectraCore Pro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${prompt.variable} ${kanit.variable} ${sarabun.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
