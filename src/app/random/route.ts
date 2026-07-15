import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { getAllPosts } = await import('@/lib/posts')
  const { getAllProjects } = await import('@/lib/projects')
  const { getAllMembers } = await import('@/lib/members')
  const { getAllGalleryItems } = await import('@/lib/gallery')

  const pool: { href: string; label: string }[] = [
    ...getAllPosts().map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
    ...getAllProjects().map((p) => ({ href: `/projects/${p.slug}`, label: p.title })),
    ...getAllMembers().map((m) => ({ href: `/members/${m.slug}`, label: m.name })),
    ...getAllGalleryItems().map((g) => ({ href: `/gallery/${g.slug}`, label: g.title })),
  ]

  if (pool.length === 0) {
    return NextResponse.redirect(new URL('/', new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')))
  }

  const pick = pool[Math.floor(Math.random() * pool.length)]
  return NextResponse.redirect(new URL(pick.href, new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')))
}
