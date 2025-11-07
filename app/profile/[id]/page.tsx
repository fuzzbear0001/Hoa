"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"

interface Profile {
  id: string
  name: string
  description: string
  image_url: string
  is_pinned: boolean
  created_at: string
}

export default function ProfilePage() {
  const params = useParams()
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.from("profiles").select("*").eq("id", params.id).single()

        if (error) throw error
        setProfile(data)
      } catch (err) {
        console.error("Error loading profile:", err)
        router.push("/")
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      loadProfile()
    }
  }, [params.id, router])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-r-2 border-[rgb(var(--primary))]"></div>
          <p className="mt-4 text-[rgb(var(--foreground))]/60">Loading profile...</p>
        </div>
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[rgb(var(--foreground))]/60 text-lg mb-6">Profile not found</p>
          <Link href="/" className="text-[rgb(var(--primary))] hover:underline">
            ← Back to Hall of Autism
          </Link>
        </div>
      </main>
    )
  }

  const formattedDate = new Date(profile.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-[rgb(var(--primary))] hover:underline mb-8 inline-flex items-center gap-2">
          ← Back to Hall of Autism
        </Link>

        <div className="bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-2xl overflow-hidden p-8">
          {/* Image */}
          <div className="mb-8 aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-[rgb(var(--primary))]/20 to-[rgb(var(--border))]">
            {profile.image_url ? (
              <img
                src={profile.image_url || "/placeholder.svg"}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-[rgb(var(--foreground))]/30 text-6xl">📸</div>
              </div>
            )}
          </div>

          {/* Name */}
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-4xl font-bold text-[rgb(var(--foreground))]">{profile.name}</h1>
            {profile.is_pinned && <span className="text-3xl float-animate">✨</span>}
          </div>

          {/* Description */}
          <p className="text-[rgb(var(--foreground))]/70 text-lg mb-8 leading-relaxed">{profile.description}</p>

          {/* Date Added */}
          <div className="pt-6 border-t border-[rgb(var(--border))]">
            <p className="text-[rgb(var(--foreground))]/50 text-sm">
              Added on <span className="text-[rgb(var(--foreground))]/70 font-medium">{formattedDate}</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
