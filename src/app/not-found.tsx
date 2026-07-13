import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 text-6xl">😅</div>
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">404</h1>
      <p className="mb-6 text-zinc-500">页面没有找到…… 使徒入侵了吗？</p>
      <Link
        href="/"
        className="rounded-full bg-red-500 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-red-400"
      >
        返回首页
      </Link>
    </div>
  )
}
