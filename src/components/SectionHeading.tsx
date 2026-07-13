import Link from 'next/link'

interface SectionHeadingProps {
  title: string
  linkHref?: string
  linkText?: string
}

export default function SectionHeading({ title, linkHref, linkText }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <h2 className="heading-line text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        {title}
      </h2>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="group flex items-center gap-1 text-sm font-medium text-red-500 transition-colors hover:text-red-400"
        >
          {linkText}
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  )
}
