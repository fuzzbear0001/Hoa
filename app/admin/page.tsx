"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import AdminLoginForm from "@/components/admin-login-form"
import AdminDashboard from "@/components/admin-dashboard"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
        <div className="max-w-md mx-auto">
          <AdminLoginForm onLoginSuccess={handleLoginSuccess} />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[rgb(var(--background))] via-[rgb(25,25,40)] to-[rgb(var(--background))] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-[rgb(var(--foreground))]">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[rgb(var(--border))] hover:bg-[rgb(var(--primary))]/20 text-[rgb(var(--foreground))] rounded-lg transition-colors duration-300"
          >
            Logout
          </button>
        </div>
        <AdminDashboard />
      </div>
    </main>
  )
}
