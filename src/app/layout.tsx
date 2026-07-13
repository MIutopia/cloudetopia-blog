import Header from '@/components/Header'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'CloudEtopya — 明日香的云端小窝',
    template: '%s — CloudEtopya',
  },
  description:
    '一个以 EVA 明日香为主题的多模块展示平台 · 云原生技术博客 · 项目展示 · 成员画廊',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-zinc-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
