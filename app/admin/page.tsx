"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Sidebar } from "@/components/sidebar"

interface AccommodationItem {
  id: number
  title: string
  type: string
  gender: string
  price: string
  rating: number
  image: string
  location: string
  phone: string
  amenities: string[]
  description: string
}

interface FoodItem {
  id: number
  title: string
  type: string
  cuisine: string
  price: string
  rating: number
  image: string
  location: string
  phone: string
  hours: string
  description: string
}

interface ShopItem {
  id: number
  title: string
  type: string
  category: string
  location: string
  phone: string
  rating: number
  image: string
  hours: string
  description: string
}

interface FAQItem {
  id: number
  question: string
  answer: string
  category: string
}

const initialAccommodations: AccommodationItem[] = [
  {
    id: 1,
    title: "Modern Student PG",
    type: "PG",
    gender: "Boys",
    price: "₹8,000/month",
    rating: 4.5,
    image: "/modern-student-accommodation.jpg",
    location: "Near Main Campus Gate",
    phone: "+91 98765 43210",
    amenities: ["WiFi", "AC", "Mess", "Laundry"],
    description: "Modern PG with all amenities for male students",
  },
  {
    id: 2,
    title: "Sunrise Ladies Hostel",
    type: "Hostel",
    gender: "Girls",
    price: "₹6,500/month",
    rating: 4.2,
    image: "/ladies-hostel-accommodation.jpg",
    location: "University Road",
    phone: "+91 98765 43211",
    amenities: ["WiFi", "Security", "Mess", "Study Room"],
    description: "Safe and secure hostel for female students",
  },
]

const initialFoodItems: FoodItem[] = [
  {
    id: 1,
    title: "Spice Garden Restaurant",
    type: "Restaurant",
    cuisine: "North Indian",
    price: "₹150-300",
    rating: 4.3,
    image: "/spice-garden-restaurant.jpg",
    location: "Campus Main Road",
    phone: "+91 98765 43220",
    hours: "11:00 AM - 11:00 PM",
    description: "Authentic North Indian cuisine with student-friendly prices",
  },
]

const initialShopItems: ShopItem[] = [
  {
    id: 1,
    title: "MedPlus Pharmacy",
    type: "Medical",
    category: "Healthcare",
    location: "University Gate",
    phone: "+91 98765 43230",
    rating: 4.5,
    image: "/medplus-pharmacy-store.jpg",
    hours: "8:00 AM - 10:00 PM",
    description: "24/7 medical store with all essential medicines",
  },
]

const initialFAQs: FAQItem[] = [
  {
    id: 1,
    question: "What are the hostel timings?",
    answer:
      "Most hostels have entry timings until 10:30 PM on weekdays and 11:00 PM on weekends. Some hostels may have different timings, so check with your specific hostel administration.",
    category: "Accommodation",
  },
  {
    id: 2,
    question: "How do I apply for a library card?",
    answer:
      "Visit the library with your student ID, fill out the application form, and submit a passport-size photograph. The library card will be issued within 2-3 working days.",
    category: "Academic",
  },
]

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("accommodations")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)

  const [accommodations, setAccommodations] = useState<AccommodationItem[]>(initialAccommodations)
  const [foodItems, setFoodItems] = useState<FoodItem[]>(initialFoodItems)
  const [shopItems, setShopItems] = useState<ShopItem[]>(initialShopItems)
  const [faqItems, setFAQItems] = useState<FAQItem[]>(initialFAQs)

  const [newItem, setNewItem] = useState<any>({
    category: "accommodations",
    title: "",
    type: "",
    price: "",
    rating: 4,
    location: "",
    phone: "",
    description: "",
    hours: "",
    amenities: "",
    cuisine: "",
    gender: "",
    question: "",
    answer: "",
    faqCategory: "",
  })

  useEffect(() => {
    const authStatus = localStorage.getItem("kickstartu_admin_auth")
    if (authStatus === "authenticated") {
      setIsAuthenticated(true)
    }

    const savedAccommodations = localStorage.getItem("kickstartu_accommodations")
    const savedFood = localStorage.getItem("kickstartu_food")
    const savedShops = localStorage.getItem("kickstartu_shops")
    const savedFAQs = localStorage.getItem("kickstartu_faqs")

    if (savedAccommodations) setAccommodations(JSON.parse(savedAccommodations))
    if (savedFood) setFoodItems(JSON.parse(savedFood))
    if (savedShops) setShopItems(JSON.parse(savedShops))
    if (savedFAQs) setFAQItems(JSON.parse(savedFAQs))
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (email === "kunjagnihotri1@gmail.com" && password === "kunjram@7") {
      setIsAuthenticated(true)
      localStorage.setItem("kickstartu_admin_auth", "authenticated")
      setError("")
    } else {
      setError("Invalid credentials. Access denied.")
    }

    setIsLoading(false)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("kickstartu_admin_auth")
    setEmail("")
    setPassword("")
  }

  const handleAddItem = () => {
    const id = Date.now()

    if (newItem.category === "accommodations") {
      const accommodation: AccommodationItem = {
        id,
        title: newItem.title,
        type: newItem.type,
        gender: newItem.gender,
        price: newItem.price,
        rating: newItem.rating,
        image: `/placeholder.svg?height=200&width=300&query=${newItem.title}`,
        location: newItem.location,
        phone: newItem.phone,
        amenities: newItem.amenities.split(",").map((a: string) => a.trim()),
        description: newItem.description,
      }
      const updated = [...accommodations, accommodation]
      setAccommodations(updated)
      localStorage.setItem("kickstartu_accommodations", JSON.stringify(updated))
    } else if (newItem.category === "food") {
      const food: FoodItem = {
        id,
        title: newItem.title,
        type: newItem.type,
        cuisine: newItem.cuisine,
        price: newItem.price,
        rating: newItem.rating,
        image: `/placeholder.svg?height=200&width=300&query=${newItem.title}`,
        location: newItem.location,
        phone: newItem.phone,
        hours: newItem.hours,
        description: newItem.description,
      }
      const updated = [...foodItems, food]
      setFoodItems(updated)
      localStorage.setItem("kickstartu_food", JSON.stringify(updated))
    } else if (newItem.category === "shops") {
      const shop: ShopItem = {
        id,
        title: newItem.title,
        type: newItem.type,
        category: newItem.type,
        location: newItem.location,
        phone: newItem.phone,
        rating: newItem.rating,
        image: `/placeholder.svg?height=200&width=300&query=${newItem.title}`,
        hours: newItem.hours,
        description: newItem.description,
      }
      const updated = [...shopItems, shop]
      setShopItems(updated)
      localStorage.setItem("kickstartu_shops", JSON.stringify(updated))
    } else if (newItem.category === "faq") {
      const faq: FAQItem = {
        id,
        question: newItem.question,
        answer: newItem.answer,
        category: newItem.faqCategory,
      }
      const updated = [...faqItems, faq]
      setFAQItems(updated)
      localStorage.setItem("kickstartu_faqs", JSON.stringify(updated))
    }

    setShowAddDialog(false)
    resetNewItem()
  }

  const handleDeleteItem = (id: number, category: string) => {
    if (category === "accommodations") {
      const updated = accommodations.filter((item) => item.id !== id)
      setAccommodations(updated)
      localStorage.setItem("kickstartu_accommodations", JSON.stringify(updated))
    } else if (category === "food") {
      const updated = foodItems.filter((item) => item.id !== id)
      setFoodItems(updated)
      localStorage.setItem("kickstartu_food", JSON.stringify(updated))
    } else if (category === "shops") {
      const updated = shopItems.filter((item) => item.id !== id)
      setShopItems(updated)
      localStorage.setItem("kickstartu_shops", JSON.stringify(updated))
    } else if (category === "faq") {
      const updated = faqItems.filter((item) => item.id !== id)
      setFAQItems(updated)
      localStorage.setItem("kickstartu_faqs", JSON.stringify(updated))
    }
  }

  const resetNewItem = () => {
    setNewItem({
      category: "accommodations",
      title: "",
      type: "",
      price: "",
      rating: 4,
      location: "",
      phone: "",
      description: "",
      hours: "",
      amenities: "",
      cuisine: "",
      gender: "",
      question: "",
      answer: "",
      faqCategory: "",
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 flex items-center justify-center p-8">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎓</span>
              </div>
              <CardTitle className="text-2xl">Admin Sign In</CardTitle>
              <CardDescription>Access the KickstartU management panel.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="kunjagnihotri1@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "👁️" : "👁️‍🗨️"}
                    </Button>
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "🔑 Sign In"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance mb-2">Admin Panel</h1>
              <p className="text-muted-foreground">Manage your KickstartU platform</p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              🚪 Sign Out
            </Button>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-semibold">Manage Content</h2>
                <p className="text-muted-foreground">Add, edit, or delete content for your app.</p>
              </div>
              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-blue-600 hover:bg-blue-700">➕ Add New</Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Content</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select
                        value={newItem.category}
                        onValueChange={(value) => setNewItem({ ...newItem, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="accommodations">Accommodations</SelectItem>
                          <SelectItem value="food">Food & Tiffin</SelectItem>
                          <SelectItem value="shops">Shops</SelectItem>
                          <SelectItem value="faq">FAQ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {newItem.category === "faq" ? (
                      <>
                        <div className="space-y-2">
                          <Label>Question</Label>
                          <Input
                            placeholder="e.g., What are the hostel timings?"
                            value={newItem.question}
                            onChange={(e) => setNewItem({ ...newItem, question: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Answer</Label>
                          <Textarea
                            placeholder="Provide a detailed answer..."
                            value={newItem.answer}
                            onChange={(e) => setNewItem({ ...newItem, answer: e.target.value })}
                            rows={4}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Category</Label>
                          <Select
                            value={newItem.faqCategory}
                            onValueChange={(value) => setNewItem({ ...newItem, faqCategory: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select FAQ category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Academic">Academic</SelectItem>
                              <SelectItem value="Accommodation">Accommodation</SelectItem>
                              <SelectItem value="Food">Food</SelectItem>
                              <SelectItem value="Transport">Transport</SelectItem>
                              <SelectItem value="General">General</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input
                            placeholder="e.g., Modern Student PG"
                            value={newItem.title}
                            onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Type</Label>
                          <Input
                            placeholder={
                              newItem.category === "accommodations"
                                ? "e.g., PG, Hostel"
                                : newItem.category === "food"
                                  ? "e.g., Restaurant, Tiffin Service"
                                  : "e.g., Medical, Stationery"
                            }
                            value={newItem.type}
                            onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Location</Label>
                            <Input
                              placeholder="e.g., Near Campus Gate"
                              value={newItem.location}
                              onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Phone</Label>
                            <Input
                              placeholder="e.g., +91 98765 43210"
                              value={newItem.phone}
                              onChange={(e) => setNewItem({ ...newItem, phone: e.target.value })}
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Rating</Label>
                            <Input
                              type="number"
                              min="1"
                              max="5"
                              step="0.1"
                              value={newItem.rating}
                              onChange={(e) => setNewItem({ ...newItem, rating: Number.parseFloat(e.target.value) })}
                            />
                          </div>
                          {newItem.category !== "shops" && (
                            <div className="space-y-2">
                              <Label>Price</Label>
                              <Input
                                placeholder="e.g., ₹8,000/month"
                                value={newItem.price}
                                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                              />
                            </div>
                          )}
                        </div>

                        {newItem.category === "accommodations" && (
                          <>
                            <div className="space-y-2">
                              <Label>For</Label>
                              <Select
                                value={newItem.gender}
                                onValueChange={(value) => setNewItem({ ...newItem, gender: value })}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Boys">Boys</SelectItem>
                                  <SelectItem value="Girls">Girls</SelectItem>
                                  <SelectItem value="Co-ed">Co-ed</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label>Amenities</Label>
                              <Input
                                placeholder="e.g., WiFi, AC, Mess, Laundry (comma separated)"
                                value={newItem.amenities}
                                onChange={(e) => setNewItem({ ...newItem, amenities: e.target.value })}
                              />
                            </div>
                          </>
                        )}

                        {newItem.category === "food" && (
                          <>
                            <div className="space-y-2">
                              <Label>Cuisine</Label>
                              <Input
                                placeholder="e.g., North Indian, South Indian, Chinese"
                                value={newItem.cuisine}
                                onChange={(e) => setNewItem({ ...newItem, cuisine: e.target.value })}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Hours</Label>
                              <Input
                                placeholder="e.g., 11:00 AM - 11:00 PM"
                                value={newItem.hours}
                                onChange={(e) => setNewItem({ ...newItem, hours: e.target.value })}
                              />
                            </div>
                          </>
                        )}

                        {newItem.category === "shops" && (
                          <div className="space-y-2">
                            <Label>Hours</Label>
                            <Input
                              placeholder="e.g., 8:00 AM - 10:00 PM"
                              value={newItem.hours}
                              onChange={(e) => setNewItem({ ...newItem, hours: e.target.value })}
                            />
                          </div>
                        )}

                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea
                            placeholder="Brief description..."
                            value={newItem.description}
                            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                            rows={3}
                          />
                        </div>
                      </>
                    )}

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" onClick={() => setShowAddDialog(false)} className="flex-1">
                        Cancel
                      </Button>
                      <Button onClick={handleAddItem} className="flex-1 bg-blue-600 hover:bg-blue-700">
                        Create
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="accommodations">Accommodations ({accommodations.length})</TabsTrigger>
                <TabsTrigger value="food">Food & Tiffin ({foodItems.length})</TabsTrigger>
                <TabsTrigger value="shops">Shops ({shopItems.length})</TabsTrigger>
                <TabsTrigger value="faq">FAQ ({faqItems.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="accommodations" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {accommodations.map((accommodation) => (
                    <Card key={accommodation.id} className="overflow-hidden">
                      <div className="aspect-video bg-gray-100">
                        <img
                          src={accommodation.image || "/placeholder.svg"}
                          alt={accommodation.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-lg">{accommodation.title}</h3>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteItem(accommodation.id, "accommodations")}
                          >
                            🗑️
                          </Button>
                        </div>
                        <div className="flex gap-2 mb-3">
                          <Badge variant="secondary">{accommodation.type}</Badge>
                          <Badge variant="outline">{accommodation.gender}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{accommodation.location}</p>
                        <p className="text-sm mb-3">{accommodation.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-blue-600">{accommodation.price}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">⭐</span>
                            <span className="text-sm">{accommodation.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="food" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {foodItems.map((food) => (
                    <Card key={food.id} className="overflow-hidden">
                      <div className="aspect-video bg-gray-100">
                        <img
                          src={food.image || "/placeholder.svg"}
                          alt={food.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-lg">{food.title}</h3>
                          <Button variant="destructive" size="sm" onClick={() => handleDeleteItem(food.id, "food")}>
                            🗑️
                          </Button>
                        </div>
                        <div className="flex gap-2 mb-3">
                          <Badge variant="secondary">{food.type}</Badge>
                          <Badge variant="outline">{food.cuisine}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{food.location}</p>
                        <p className="text-sm mb-3">{food.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-blue-600">{food.price}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">⭐</span>
                            <span className="text-sm">{food.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="shops" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {shopItems.map((shop) => (
                    <Card key={shop.id} className="overflow-hidden">
                      <div className="aspect-video bg-gray-100">
                        <img
                          src={shop.image || "/placeholder.svg"}
                          alt={shop.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-lg">{shop.title}</h3>
                          <Button variant="destructive" size="sm" onClick={() => handleDeleteItem(shop.id, "shops")}>
                            🗑️
                          </Button>
                        </div>
                        <div className="flex gap-2 mb-3">
                          <Badge variant="secondary">{shop.type}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{shop.location}</p>
                        <p className="text-sm mb-3">{shop.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{shop.hours}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-500">⭐</span>
                            <span className="text-sm">{shop.rating}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="faq" className="space-y-4">
                <div className="grid gap-4">
                  {faqItems.map((faq) => (
                    <Card key={faq.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">{faq.category}</Badge>
                            </div>
                            <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </div>
                          <Button variant="destructive" size="sm" onClick={() => handleDeleteItem(faq.id, "faq")}>
                            🗑️
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  )
}
