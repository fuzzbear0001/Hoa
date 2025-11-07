"use client"

import Link from "next/link"
import ProfileCard from "./profile-card"

interface Profile {
  id: string
  name: string
  description: string
  image_url: string
  is_pinned: boolean
  created_at: string
}

interface ProfileGridProps {
  profiles: Profile[]
}

export default function ProfileGrid({ profiles }: ProfileGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {profiles.map((profile) => (
        <Link key={profile.id} href={`/profile/${profile.id}`}>
          <ProfileCard profile={profile} />
        </Link>
      ))}
    </div>
  )
}
