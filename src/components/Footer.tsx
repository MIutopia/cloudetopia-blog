export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-light)] bg-[var(--bg-secondary)]">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col items-center gap-3 text-sm text-[var(--text-muted)]">
        {/* 明日香主题装饰 */}
        <div className="asuka-divider w-32" />

        <p>© {new Date().getFullYear()} CloudSheep&#39;s Blog</p>
        <p className="flex items-center gap-1">
          Built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--asuka-red)] hover:underline"
          >
            Next.js
          </a>
          {" & "}
          <a
            href="https://github.com/MIutopia/cloudetopia-blog"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--asuka-red)] hover:underline"
          >
            ❤️ on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
