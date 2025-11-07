"use client"

import type React from "react"

import { useState, useRef } from "react"
import { createClient } from "@/lib/supabase/client"

interface FormData {
  name: string
  description: string
  is_pinned: boolean
  image_url: string
}

export default function AdminDashboard() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    description: "",
    is_pinned: false,
    image_url: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [preview, setPreview] = useState<string>("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setFormData((prev) => ({
          ...prev,
          image_url: base64,
        }))
        setPreview(base64)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setSuccess(false)

    try {
      const supabase = createClient()
      const { error } = await supabase.from("profiles").insert([
        {
          name: formData.name,
          description: formData.description,
          image_url: formData.image_url || null,
          is_pinned: formData.is_pinned,
        },
      ])

      if (error) throw error

      setSuccess(true)
      setFormData({
        name: "",
        description: "",
        is_pinned: false,
        image_url: "",
      })
      setPreview("")
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }

      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error("Error adding profile:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-[rgb(var(--card))] border border-[rgb(var(--border))] rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-[rgb(var(--foreground))] mb-8">Add New Person</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-[rgb(var(--foreground))] text-sm font-medium mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 bg-[rgb(var(--background))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/50 focus:border-[rgb(var(--primary))] transition-all duration-300"
            placeholder="Enter name"
            disabled={isLoading}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-[rgb(var(--foreground))] text-sm font-medium mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={4}
            className="w-full px-4 py-2 bg-[rgb(var(--background))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/50 focus:border-[rgb(var(--primary))] transition-all duration-300 resize-none"
            placeholder="Enter description"
            disabled={isLoading}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-[rgb(var(--foreground))] text-sm font-medium mb-2">Mugshot Image</label>
          <div className="flex flex-col gap-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full px-4 py-2 bg-[rgb(var(--background))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--foreground))] text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(var(--primary))]/50 focus:border-[rgb(var(--primary))] transition-all duration-300"
              disabled={isLoading}
            />
            {preview && (
              <div className="rounded-lg overflow-hidden border border-[rgb(var(--border))] aspect-square">
                <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>

        {/* Pin Checkbox */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="is_pinned"
            name="is_pinned"
            checked={formData.is_pinned}
            onChange={handleInputChange}
            className="w-4 h-4 rounded accent-[rgb(var(--primary))] cursor-pointer"
            disabled={isLoading}
          />
          <label htmlFor="is_pinned" className="text-[rgb(var(--foreground))] cursor-pointer">
            Pin this person (appears first with sparkles ✨)
          </label>
        </div>

        {/* Success Message */}
        {success && (
          <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
            Profile added successfully!
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-3 bg-gradient-to-r from-[rgb(var(--primary))] to-[rgb(var(--accent))] text-[rgb(var(--background))] rounded-lg font-medium hover:shadow-lg hover:shadow-[rgb(var(--primary))]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Adding..." : "Add to Hall of Autism"}
        </button>
      </form>
    </div>
  )
}
