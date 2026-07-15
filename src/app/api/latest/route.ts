import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  // Dynamic imports so they only run on the server at request time
  const { getAllPosts } = await import('@/lib/posts')
  const { getAllProjects } = await import('@/lib/projects')
  const { getAllMembers } = await import('@/lib/members')
  const { getAllGalleryItems } = await import('@/lib/gallery')

  const posts = getAllPosts().map((p) => ({
    title: p.title,
    slug: p.slug,
    href: `/blog/${p.slug}`,
    type: 'blog',
    date: p.date,
  }))

  const projects = getAllProjects().map((p) => ({
    title: p.title,
    slug: p.slug,
    href: `/projects/${p.slug}`,
    type: 'project',
    date: '',
  }))

  const members = getAllMembers().map((m) => ({
    title: m.name,
    slug: m.slug,
    href: `/members/${m.slug}`,
    type: 'member',
    date: '',
  }))

  const gallery = getAllGalleryItems().map((g) => ({
    title: g.title,
    slug: g.slug,
    href: `/gallery/${g.slug}`,
    type: 'gallery',
    date: g.date,
  }))

  // Merge & sort by date descending, then take latest 6
  const all = [...posts, ...projects, ...gallery]
    .filter((i) => i.date)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6)

  return NextResponse.json({ items: all })
}
