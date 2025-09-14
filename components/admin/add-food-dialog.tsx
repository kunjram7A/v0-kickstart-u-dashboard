"use client"

import type React from "react"

import { useState } from "react"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { db, storage } from "@/lib/firebase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Plus, X } from "lucide-react"
import type { FoodService } from "@/lib/types"

interface AddFoodDialogProps {
  onSuccess: () => void
}

export function AddFoodDialog({ onSuccess }: AddFoodDialogProps) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [images, setImages] = useState<File[]>([])
  const [cuisine, setCuisine] = useState<string[]>([])
  const [newCuisine, setNewCuisine] = useState("")

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    type: "restaurant" as "restaurant" | "tiffin",
    rating: "4.0",
    priceRange: "moderate" as "budget" | "moderate" | "expensive",
    phone: "",
    email: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // Upload images
      const imageUrls: string[] = []
      for (const image of images) {
        const imageRef = ref(storage, `foodServices/${Date.now()}-${image.name}`)
        const snapshot = await uploadBytes(imageRef, image)
        const url = await getDownloadURL(snapshot.ref)
        imageUrls.push(url)
      }

      // Create food service document
      const foodServiceData: Omit<FoodService, "id"> = {
        name: formData.name,
        description: formData.description,
        cuisine,
        images: imageUrls,
        location: formData.location,
        contactInfo: {
          phone: formData.phone,
          email: formData.email || undefined,
        },
        type: formData.type,
        rating: Number.parseFloat(formData.rating),
        priceRange: formData.priceRange,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      await addDoc(collection(db, "foodServices"), {
        ...foodServiceData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })

      // Reset form
      setFormData({
        name: "",
        description: "",
        location: "",
        type: "restaurant",
        rating: "4.0",
        priceRange: "moderate",
        phone: "",
        email: "",
      })
      setImages([])
      setCuisine([])
      setOpen(false)
      onSuccess()
    } catch (error: any) {
      setError(error.message || "Failed to add food service")
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files))
    }
  }

  const addCuisine = () => {
    if (newCuisine.trim() && !cuisine.includes(newCuisine.trim())) {
      setCuisine([...cuisine, newCuisine.trim()])
      setNewCuisine("")
    }
  }

  const removeCuisine = (cuisineItem: string) => {
    setCuisine(cuisine.filter((c) => c !== cuisineItem))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Food Service
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Food Service</DialogTitle>
          <DialogDescription>Create a new restaurant or tiffin service listing</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: "restaurant" | "tiffin") => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="restaurant">Restaurant</SelectItem>
                  <SelectItem value="tiffin">Tiffin Service</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Rating</Label>
              <Input
                id="rating"
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceRange">Price Range</Label>
              <Select
                value={formData.priceRange}
                onValueChange={(value: "budget" | "moderate" | "expensive") =>
                  setFormData({ ...formData, priceRange: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="expensive">Expensive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email (optional)</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Images</Label>
            <Input id="images" type="file" multiple accept="image/*" onChange={handleImageChange} />
            {images.length > 0 && (
              <div className="text-sm text-muted-foreground">{images.length} image(s) selected</div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Cuisine Types</Label>
            <div className="flex gap-2">
              <Input
                value={newCuisine}
                onChange={(e) => setNewCuisine(e.target.value)}
                placeholder="Add cuisine type"
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addCuisine())}
              />
              <Button type="button" onClick={addCuisine}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {cuisine.map((cuisineItem) => (
                <Badge key={cuisineItem} variant="secondary" className="flex items-center gap-1">
                  {cuisineItem}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => removeCuisine(cuisineItem)} />
                </Badge>
              ))}
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Food Service"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
