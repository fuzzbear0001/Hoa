"use client"

import { useEffect, useState } from "react"

interface Profile {
  id: string
  name: string
  description: string
  image_url: string
  is_pinned: boolean
  created_at: string
}

interface ProfileCardProps {
  profile: Profile
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([])

  useEffect(() => {
    if (!profile.is_pinned) return

    const interval = setInterval(() => {
      const newParticle = {
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setParticles((prev) => [...prev, newParticle])

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id))
      }, 1500)
    }, 200)

    return () => clearInterval(interval)
  }, [profile.is_pinned])

  return (
    <div
      className={`group relative overflow-hidden rounded-xl bg-[rgb(var(--card))] border border-[rgb(var(--border))] hover:border-[rgb(var(--primary))] transition-all duration-300 hover:shadow-lg hover:shadow-[rgb(var(--primary))]/20 ${
        profile.is_pinned ? "card-sparkle-container" : ""
      }`}
    >
      {profile.is_pinned && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--accent))]/20 via-transparent to-[rgb(var(--accent))]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="card-sparkle-particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
              }}
            />
          ))}
        </>
      )}

      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--primary))]/0 to-[rgb(var(--primary))]/0 group-hover:from-[rgb(var(--primary))]/10 group-hover:to-[rgb(var(--primary))]/5 transition-all duration-300" />

      {/* Content */}
      <div className="relative p-6 flex flex-col h-full">
        {/* Image */}
        <div
          className={`mb-4 aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-[rgb(var(--primary))]/20 to-[rgb(var(--border))] group-hover:shadow-lg transition-all duration-300 ${
            profile.is_pinned ? "image-glow" : ""
          }`}
        >
          {profile.image_url ? (
            <img
              src={profile.image_url || "/placeholder.svg"}
              alt={profile.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-[rgb(var(--foreground))]/30 text-4xl">📸</div>
            </div>
          )}
        </div>

        {/* Name with sparkles if pinned */}
        <div className="flex items-center gap-2 mb-2">
          <h3
            className={`text-xl font-bold flex-1 ${
              profile.is_pinned ? "name-sparkle" : "text-[rgb(var(--foreground))]"
            }`}
          >
            {profile.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[rgb(var(--foreground))]/70 text-sm line-clamp-2 flex-grow">{profile.description}</p>

        {/* Hover indicator */}
        <div className="mt-4 flex items-center text-[rgb(var(--primary))] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span>View profile</span>
          <span className="ml-2">→</span>
        </div>
      </div>
    </div>
  )
}
