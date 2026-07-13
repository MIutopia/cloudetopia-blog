import { getAllPosts } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "归档",
};

export default function ArchivesPage() {
  const posts = getAllPosts();

  // 按年份分组
  const grouped = posts.reduce<Record<string, typeof posts>>((acc, post) => {
    const year = post.date.slice(0, 4);
    if (!acc[year]) acc[year] = [];
    acc[year].push(post);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">归档</h1>
      <div className="asuka-divider w-16 mb-8" />
      <p className="text-[var(--text-muted)] mb-8">共 {posts.length} 篇文章</p>

      <div className="space-y-10">
        {Object.entries(grouped)
          .sort(([a], [b]) => Number(b) - Number(a))
          .map(([year, yearPosts]) => (
            <section key={year}>
              <h2 className="text-2xl font-bold text-[var(--asuka-red)] mb-4">{year}</h2>
              <div className="space-y-3">
                {yearPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-4 group"
                  >
                    <time className="text-sm text-[var(--text-muted)] w-20 shrink-0">
                      {post.date.slice(5)}
                    </time>
                    <span className="text-[var(--text-primary)] group-hover:text-[var(--asuka-red)] transition-colors">
                      {post.title}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}
