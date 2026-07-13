import Link from 'next/link'

interface SectionHeadingProps {
  title: string
  linkHref?: string
  linkText?: string
}

export default function SectionHeading({ title, linkHref, linkText }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <h2 className="text-2xl font-bold text-zinc-900">{title}</h2>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="text-sm font-medium text-red-500 transition-colors hover:text-red-400"
        >
          {linkText} →
        </Link>
      )}
    </div>
  )
}
