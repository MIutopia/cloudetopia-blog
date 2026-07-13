import Link from 'next/link'

export default function TagBadge({ tag, href }: { tag: string; href?: string }) {
  const classes =
    'inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50'

  if (href) {
    return (
      <Link href={href} className={classes}>
        #{tag}
      </Link>
    )
  }
  return <span className={classes}>#{tag}</span>
}
