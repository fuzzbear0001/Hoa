"use client"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--foreground))] disabled:opacity-50 disabled:cursor-not-allowed hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors duration-300"
      >
        ← Previous
      </button>

      <div className="flex gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 rounded-lg border transition-colors duration-300 ${
              currentPage === page
                ? "bg-[rgb(var(--primary))] border-[rgb(var(--primary))] text-[rgb(var(--background))]"
                : "border-[rgb(var(--border))] text-[rgb(var(--foreground))] hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))]"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg border border-[rgb(var(--border))] text-[rgb(var(--foreground))] disabled:opacity-50 disabled:cursor-not-allowed hover:border-[rgb(var(--primary))] hover:text-[rgb(var(--primary))] transition-colors duration-300"
      >
        Next →
      </button>
    </div>
  )
}
