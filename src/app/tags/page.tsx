import { getAllTags } from "@/lib/posts";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "标签",
};

export default function TagsPage() {
  const tags = getAllTags();

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">标签</h1>
      <div className="asuka-divider w-16 mb-8" />

      {tags.length === 0 ? (
        <p className="text-[var(--text-muted)] text-center py-16">
          标签将在 Phase 2 中生成
        </p>
      ) : (
        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <Link
              key={tag.name}
              href={`/blog?tag=${encodeURIComponent(tag.name)}`}
              className="px-4 py-2 rounded-full bg-[var(--tag-bg)] text-[var(--tag-text)] hover:bg-[var(--asuka-red)] hover:text-white transition-colors text-sm"
            >
              {tag.name}
              <span className="ml-1 opacity-60">({tag.count})</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
