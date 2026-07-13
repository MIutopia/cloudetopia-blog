import { getAllPosts } from "@/lib/posts";
import Link from "next/link";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">博客</h1>
      <div className="asuka-divider w-16 mb-8" />

      {posts.length === 0 ? (
        <div className="text-center py-16 text-[var(--text-muted)]">
          <p>博客文章将在 Phase 2 中迁移</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <article className="p-6 rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] hover:shadow-md hover:border-[var(--asuka-red)]/30 transition-all">
                <time className="text-sm text-[var(--text-muted)]">{post.date}</time>
                <h2 className="text-lg font-semibold text-[var(--text-primary)] mt-1 mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                  {post.description}
                </p>
                {post.tags.length > 0 && (
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-full bg-[var(--tag-bg)] text-[var(--tag-text)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
