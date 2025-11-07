"use client"

interface SearchBarProps {
  onSearch: (term: string) => void
  value: string
}

export default function SearchBar({ onSearch, value }: SearchBarProps) {
  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-[rgb(var(--primary))] to-[rgb(var(--accent))] rounded-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur" />

        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Search by name or description..."
            value={value}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full px-6 py-3 bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--foreground))] placeholder-[rgb(var(--foreground))]/50 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/50 focus:border-[rgb(var(--primary))] transition-all duration-300"
          />
          <svg
            className="absolute right-4 w-5 h-5 text-[rgb(var(--foreground))]/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
