import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CloudSheep's Blog",
    template: "%s | CloudSheep's Blog",
  },
  description: "云原生 & DevOps 技术笔记 — 明日香主题个人博客",
  keywords: ["DevOps", "Cloud Computing", "Docker", "Kubernetes", "OpenStack"],
  authors: [{ name: "CloudSheep" }],
  openGraph: {
    title: "CloudSheep's Blog",
    description: "云原生 & DevOps 技术笔记",
    siteName: "CloudSheep's Blog",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
