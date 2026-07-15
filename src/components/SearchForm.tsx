'use client'

import { useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchForm({ initialQuery = '' }: { initialQuery?: string }) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const q = inputRef.current?.value.trim()
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <svg
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--eva-text-muted)]"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      >
        <circle cx="11" cy="11" r="8" />
        <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
      </svg>
      <input
        ref={inputRef}
        name="q"
        type="text"
        defaultValue={initialQuery}
        placeholder="搜索博客、项目、成员..."
        className="w-full rounded-xl border border-[var(--eva-border)] bg-[var(--eva-surface)] py-3 pl-12 pr-4 text-sm text-[var(--eva-text)] placeholder-[var(--eva-text-muted)] outline-none transition-all focus:border-[var(--eva-crimson)]/50 focus:shadow-[var(--eva-glow-red)]"
      />
      {initialQuery && (
        <button
          type="button"
          onClick={() => {
            if (inputRef.current) {
              inputRef.current.value = ''
              inputRef.current.focus()
            }
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--eva-text-muted)] transition-colors hover:text-[var(--eva-text)]"
          aria-label="清空"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </form>
  )
}
