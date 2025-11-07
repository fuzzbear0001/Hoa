"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import ProfileGrid from "@/components/profile-grid"
import SearchBar from "@/components/search-bar"
import Pagination from "@/components/pagination"

interface Profile {
  id: string
  name: string
  description: string
  image_url: string
  is_pinned: boolean
  created_at: string
}

const ITEMS_PER_PAGE = 6

export default function HomePage() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfiles = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .order("is_pinned", { ascending: false })
          .order("created_at", { ascending: false })

        if (error) throw error
        setProfiles(data || [])
      } catch (err) {
        console.error("Error loading profiles:", err)
      } finally {
        setLoading(false)
      }
    }

    loadProfiles()

    // Subscribe to real-time changes
    const supabase = createClient()
    const subscription = supabase
      .channel("profiles")
      .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, () => {
        loadProfiles()
      })
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const filteredProfiles = profiles.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredProfiles.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const displayedProfiles = filteredProfiles.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl md:text-7xl font-bold mb-4 rainbow-gradient tracking-tight">Hall of Autism</h1>
          <p className="text-[rgb(var(--foreground))]/70 text-lg max-w-2xl mx-auto">
            Celebrating the diverse talents and achievements of autistic individuals
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <SearchBar onSearch={setSearchTerm} value={searchTerm} />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-r-2 border-[rgb(var(--primary))]"></div>
            </div>
            <p className="mt-4 text-[rgb(var(--foreground))]/60">Loading profiles...</p>
          </div>
        )}

        {/* Profiles Grid */}
        {!loading && displayedProfiles.length > 0 && (
          <>
            <ProfileGrid profiles={displayedProfiles} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && profiles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[rgb(var(--foreground))]/60 text-lg">No profiles yet. Check back soon!</p>
          </div>
        )}

        {/* No Results State */}
        {!loading && profiles.length > 0 && filteredProfiles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[rgb(var(--foreground))]/60 text-lg">No profiles match your search</p>
          </div>
        )}
      </div>
    </main>
  )
}
