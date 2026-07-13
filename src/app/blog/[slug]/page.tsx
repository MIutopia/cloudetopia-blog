import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };

  return {
    title: post.meta.title,
    description: post.meta.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-16">
      {/* 面包屑 */}
      <nav className="text-sm text-[var(--text-muted)] mb-6">
        <Link href="/blog" className="hover:text-[var(--asuka-red)]">
          博客
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--text-secondary)]">{post.meta.title}</span>
      </nav>

      {/* 文章头部 */}
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
          {post.meta.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
          <time>{post.meta.date}</time>
          <span>·</span>
          <span>{post.meta.author}</span>
        </div>
        {post.meta.tags.length > 0 && (
          <div className="flex gap-2 mt-4 flex-wrap">
            {post.meta.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-[var(--tag-bg)] text-[var(--tag-text)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 文章内容 - Phase 2 将实现 Markdown 渲染 */}
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <pre className="bg-[var(--bg-tertiary)] p-4 rounded-lg overflow-x-auto text-sm">
          <code>{post.content.slice(0, 500)}...</code>
        </pre>
      </div>

      <div className="asuka-divider my-12" />

      {/* 评论区占位 - Phase 6 集成 Giscus */}
      <div className="text-center py-8 text-[var(--text-muted)]">
        <p>评论区将在 Phase 6 中集成</p>
      </div>
    </article>
  );
}
