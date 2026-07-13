const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  Python: '#3572a5',
  Go: '#00add8',
  Rust: '#dea584',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  Dockerfile: '#384d54',
  Makefile: '#427819',
  Ruby: '#701516',
  PHP: '#4f5d95',
  Swift: '#f05138',
  Kotlin: '#a97bff',
  Vue: '#41b883',
  Dart: '#00b4ab',
}

interface LanguageItem {
  language: string
  percentage: number
}

export default function GitHubLanguageBar({ languages }: { languages: LanguageItem[] }) {
  if (!languages.length) return null

  return (
    <div className="space-y-1.5">
      <div className="flex h-2 overflow-hidden rounded-full bg-zinc-100">
        {languages.map((lang) => (
          <div
            key={lang.language}
            style={{
              width: `${lang.percentage}%`,
              backgroundColor: LANGUAGE_COLORS[lang.language] || '#6b7280',
            }}
            title={`${lang.language}: ${lang.percentage}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {languages.map((lang) => (
          <span key={lang.language} className="flex items-center gap-1 text-xs text-zinc-500">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: LANGUAGE_COLORS[lang.language] || '#6b7280' }}
            />
            {lang.language}
            <span className="tabular-nums">{lang.percentage}%</span>
          </span>
        ))}
      </div>
    </div>
  )
}
