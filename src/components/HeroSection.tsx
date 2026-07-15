'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import ParticleField from './ParticleField'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9, filter: 'blur(6px)' },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ── 类型 ── */
interface LatestItem {
  title: string
  slug: string
  href: string
  type: 'blog' | 'project' | 'gallery'
  date: string
}

const TYPE_META: Record<string, { label: string; color: string }> = {
  blog: { label: '文章', color: '#DA291C' },
  project: { label: '项目', color: '#FF6D00' },
  gallery: { label: '作品', color: '#FFAB00' },
}

/* ── 最新内容浮层 ── */
function LatestPopover({
  items,
  onClose,
}: {
  items: LatestItem[]
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [onClose])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -8, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.95 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="absolute bottom-full left-1/2 z-50 mb-3 w-80 -translate-x-1/2"
    >
      {/* 箭头 */}
      <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white/10 backdrop-blur-xl" />
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60 p-2 backdrop-blur-xl">
        <div className="mb-1 flex items-center justify-between px-2 py-1">
          <span className="text-xs font-semibold tracking-wider text-white/60 uppercase">
            最近更新
          </span>
          <Link
            href="/archives"
            onClick={onClose}
            className="text-xs text-[#DA291C]/70 transition-colors hover:text-[#DA291C]"
          >
            查看全部 →
          </Link>
        </div>
        <div className="space-y-0.5">
          {items.map((item) => {
            const meta = TYPE_META[item.type] || { label: item.type, color: '#A0A0B8' }
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-white/5"
              >
                <span
                  className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold leading-relaxed"
                  style={{ color: meta.color, backgroundColor: `${meta.color}18` }}
                >
                  {meta.label}
                </span>
                <span className="min-w-0 truncate text-sm text-white/70 transition-colors group-hover:text-white/90">
                  {item.title}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════
   HeroSection
   ═══════════════════════════════════════════════ */
export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showLatest, setShowLatest] = useState(false)
  const [latestItems, setLatestItems] = useState<LatestItem[]>([])
  const router = useRouter()
  const searchRef = useRef<HTMLInputElement>(null)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchQuery.trim()
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`)
  }

  /* ── 获取最新内容 ── */
  useEffect(() => {
    if (showLatest && latestItems.length === 0) {
      fetch('/api/latest')
        .then((r) => r.json())
        .then((data) => setLatestItems(data.items || []))
        .catch(() => {})
    }
  }, [showLatest, latestItems.length])

  return (
    <section className="eva-grid relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#0A0A14] via-[#120A18] to-[#1A0A0F]">
      {/* 粒子背景 */}
      <ParticleField density={1.2} />

      {/* 环境光晕 */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DA291C] opacity-[0.06] blur-[100px]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-[#FF6D00] opacity-[0.04] blur-[80px]" />

      {/* EVA 几何装饰 - 动态旋转环 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <svg width="480" height="480" viewBox="0 0 480 480" fill="none" className="opacity-[0.06] dark:opacity-[0.08]">
          <circle cx="240" cy="240" r="238" stroke="currentColor" strokeWidth="0.5" className="text-[#DA291C]" />
          <circle cx="240" cy="240" r="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="8 8" className="text-[#FF6D00]" />
          <circle cx="240" cy="240" r="150" stroke="currentColor" strokeWidth="0.3" className="text-[#DA291C]" />
          <path d="M90 240 L390 240 M240 90 L240 390" stroke="currentColor" strokeWidth="0.3" className="text-[#DA291C]" />
          <path d="M130 130 L350 350 M350 130 L130 350" stroke="currentColor" strokeWidth="0.3" className="text-[#FF6D00]" />
        </svg>
      </motion.div>

      {/* EVA 几何装饰 - 菱形 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="pointer-events-none absolute right-[6%] top-[18%] hidden md:block"
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#DA291C]/30 dark:text-[#DA291C]/50">
          <path d="M50 2 L98 50 L50 98 L2 50 Z" />
          <path d="M50 18 L82 50 L50 82 L18 50 Z" />
          <line x1="50" y1="2" x2="50" y2="98" />
          <line x1="2" y1="50" x2="98" y2="50" />
        </svg>
      </motion.div>

      {/* EVA 几何装饰 - 角标 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="pointer-events-none absolute bottom-[15%] left-[5%] hidden md:block"
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#E91E8C]/25 dark:text-[#E91E8C]/40">
          <path d="M0 0 L60 0 L60 60" />
          <path d="M10 10 L50 10 L50 50" />
          <path d="M20 20 L40 20 L40 40" />
        </svg>
      </motion.div>

      {/* 主要内容 */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-3xl px-4 text-center"
      >
        {/* 图标 */}
        <motion.div
          variants={itemVariants}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center"
        >
          <div className="flex h-24 w-24 animate-eva-float items-center justify-center rounded-3xl border border-[#DA291C]/20 bg-gradient-to-br from-[#DA291C]/10 to-[#FF6D00]/5 text-5xl shadow-lg shadow-[#DA291C]/10 backdrop-blur-sm">
            <span className="drop-shadow-lg">🌸</span>
          </div>
        </motion.div>

        {/* 标题 */}
        <motion.h1
          variants={itemVariants}
          className="mb-4 text-6xl font-black tracking-tight md:text-7xl"
        >
          <span className="text-white/90">Cloud</span>
          <span className="gradient-text">E</span>
          <span className="text-white/90">topya</span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-[#A0A0B8]"
        >
          明日香的云端小窝 · 探索云原生技术，展示精彩项目，汇聚社区成员
        </motion.p>

        {/* ════════ 搜索栏 ════════ */}
        <motion.div variants={itemVariants} className="mx-auto mb-8 max-w-lg">
          <form onSubmit={handleSearch} className="relative">
            <svg
              className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-white/50"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
            >
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索文章、项目、成员..."
              className="w-full rounded-2xl border border-white/25 bg-white/10 py-3.5 pl-12 pr-5 text-sm text-white placeholder-white/50 outline-none shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-300 focus:border-[#DA291C]/60 focus:bg-[#DA291C]/10 focus:shadow-[0_0_30px_rgba(218,41,28,0.25)]"
            />
            {searchQuery && (
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-[#DA291C] px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#FF1744]"
              >
                搜索
              </button>
            )}
          </form>
        </motion.div>

        {/* ════════ 发现按钮组 ════════ */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4"
        >
          {/* 随机探索 */}
          <Link
            href="/random"
            className="btn-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#DA291C]/60 hover:bg-[#DA291C]/20"
          >
            <span className="text-lg leading-none">🎲</span>
            随机探索
          </Link>

          {/* 最新上架 */}
          <div className="relative">
            <button
              onClick={() => setShowLatest((v) => !v)}
              className="btn-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#DA291C]/60 hover:bg-[#DA291C]/20"
            >
              <span className="text-lg leading-none">🔥</span>
              最新上架
              <svg
                className={`h-3.5 w-3.5 text-white/40 transition-transform duration-200 ${
                  showLatest ? 'rotate-180' : ''
                }`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {showLatest && (
                <LatestPopover
                  items={latestItems}
                  onClose={() => setShowLatest(false)}
                />
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>

      {/* 底部滚动提示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-xs tracking-widest text-[#A0A0B8]/50 uppercase">Scroll</span>
          <svg className="h-4 w-4 text-[#DA291C]/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
