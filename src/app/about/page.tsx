import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">关于我</h1>
      <div className="asuka-divider w-16 mb-8" />

      <div className="prose prose-gray dark:prose-invert max-w-none">
        <p className="text-lg text-[var(--text-secondary)]">
          CloudSheep，一个热爱 DevOps 与云原生的开发者。
        </p>
        <p className="text-[var(--text-secondary)]">
          这个博客使用 Next.js 构建，以明日香（惣流・アスカ・ラングレー）为主题，
          记录我在 Docker、Kubernetes、OpenStack 等领域的学习与实践心得。
        </p>
      </div>
    </div>
  );
}
