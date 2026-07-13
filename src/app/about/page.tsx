import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '关于',
  description: '关于 CloudEtopya 和博主',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-zinc-900">关于我</h1>
      <div className="prose prose-zinc max-w-none">
        <p>
          这里是 CloudEtopya —— 一个以{' '}
          <strong>明日香（惣流·明日香·兰格雷）</strong>
          为主题的个人技术博客。
        </p>
        <p>
          博主是一名云原生 / DevOps 工程师，热衷于容器化、Kubernetes、自动化运维
          等技术领域。这里记录了学习过程中的笔记与实践经验。
        </p>
        <h2>关于本站</h2>
        <ul>
          <li>基于 Next.js 构建，部署于 Vercel</li>
          <li>使用 Tailwind CSS 打造明日香主题风格</li>
          <li>博客内容采用 Markdown 编写，通过 gray-matter + remark 渲染</li>
          <li>源代码托管于 GitHub</li>
        </ul>
        <h2>联系</h2>
        <p>
          GitHub:{' '}
          <a href="https://github.com/MIutopia" target="_blank" rel="noopener noreferrer">
            @MIutopia
          </a>
        </p>
      </div>
    </div>
  )
}
