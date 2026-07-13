export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-100 bg-zinc-50 py-8 text-center text-sm text-zinc-500">
      <div className="mx-auto max-w-4xl px-4">
        <p className="mb-1">
          Powered by{' '}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-red-500 hover:text-red-400"
          >
            Next.js
          </a>{' '}
          &amp;{' '}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-red-500 hover:text-red-400"
          >
            Vercel
          </a>
        </p>
        <p>© {new Date().getFullYear()} CloudEtopya. All rights reserved.</p>
      </div>
    </footer>
  )
}
