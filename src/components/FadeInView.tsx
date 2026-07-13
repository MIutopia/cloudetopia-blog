'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  delay?: number
  className?: string
  /** 0=无位移 1=小 2=中 3=大 */
  intensity?: number
}

export default function FadeInView({ children, delay = 0, className, intensity = 2 }: Props) {
  const dist = intensity * 16

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: dist, scale: 0.95, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
