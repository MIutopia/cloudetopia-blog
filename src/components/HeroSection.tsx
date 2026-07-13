'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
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

export default function HeroSection() {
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
          className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-[#A0A0B8]"
        >
          明日香的云端小窝 · 探索云原生技术，展示精彩项目，汇聚社区成员
        </motion.p>

        {/* CTA 按钮组 */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/projects"
            className="btn-glow inline-flex items-center gap-2 rounded-full bg-[#DA291C] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-[#DA291C]/25 transition-all hover:bg-[#FF1744]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            探索项目
          </Link>

          <Link
            href="/blog"
            className="btn-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-8 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#DA291C]/60 hover:bg-[#DA291C]/20"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            浏览博客
          </Link>

          <Link
            href="/members"
            className="btn-glow inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-8 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#DA291C]/60 hover:bg-[#DA291C]/20"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            认识成员
          </Link>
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
