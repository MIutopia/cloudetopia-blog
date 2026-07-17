'use client'

import { useEffect, useRef } from 'react'

/**
 * 在文章渲染后，触发 Mermaid.js 渲染所有 <div class="mermaid"> 元素。
 *
 * 注：```mermaid 代码块已在 markdown.ts 的 rehypeMermaid 插件中
 * 构建时转换为 <div class="mermaid">，此处只负责客户端渲染。
 */
export default function MermaidRenderer() {
  const rendered = useRef(false)

  useEffect(() => {
    if (rendered.current) return
    rendered.current = true

    import('mermaid').then((mermaid) => {
      mermaid.default.initialize({
        startOnLoad: false,
        theme: document.documentElement.classList.contains('dark')
          ? 'dark'
          : 'default',
        securityLevel: 'loose',
      })

      mermaid.default.run({
        querySelector: '.mermaid',
      })
    })
  }, [])

  return null
}
