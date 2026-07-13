import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/components/ThemeProvider'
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

const themeScript = `
(function() {
  try {
    var theme = localStorage.getItem('asuka-theme');
    var dark = theme === 'dark';
    if (theme === 'system' || !theme) {
      dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    if (dark) document.documentElement.classList.add('dark');
  } catch(e) {}
})()
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
