'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useTheme } from './ThemeProvider'

const NAV_LINKS = [
  { href: '/blog', label: '博客' },
  { href: '/projects', label: '项目' },
  { href: '/gallery', label: '作品' },
  { href: '/members', label: '成员' },
  { href: '/archives', label: '归档' },
  { href: '/about', label: '关于' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { resolved, toggleTheme } = useTheme()

  return (
    <header className="header-underline sticky top-0 z-50 w-full bg-[#0A0A14]/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-none items-center justify-between px-6 lg:px-12 xl:px-20">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white/90 transition-colors hover:text-[#DA291C]"
        >
          <span className="inline-block h-6 w-1.5 animate-eva-glow-pulse rounded-full bg-[#DA291C]" />
          <span>CloudEtopya</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-1">
          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="relative rounded-lg px-3 py-2 text-sm font-medium text-white/60 transition-colors hover:bg-white/5 hover:text-white/90"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/5 hover:text-white/90"
            aria-label={resolved === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}
          >
            {resolved === 'dark' ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-white/50 transition-colors hover:bg-white/5 hover:text-white/90 md:hidden"
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="border-t border-[#DA291C]/10 bg-[#0A0A14]/90 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 transition-colors hover:bg-white/5 hover:text-white/90"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
