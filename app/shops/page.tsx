"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

const defaultShops: ShopItem[] = [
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
  {
    id: 2,
    title: "Campus Stationery Hub",
    type: "Stationery",
    category: "Education",
    location: "Near College Gate, Sector 12",
    phone: "+91 87654 32109",
    rating: 4.4,
    image: "/campus-stationery-hub.jpg",
    hours: "8:00 AM - 9:00 PM",
    description: "Complete stationery supplies for students including notebooks, pens, printing services",
  },
  {
    id: 3,
    title: "University Uniform Store",
    type: "Clothing",
    category: "Fashion",
    location: "Commercial Complex, Block A",
    phone: "+91 76543 21098",
    rating: 4.3,
    image: "/university-uniform-store.jpg",
    hours: "9:00 AM - 7:00 PM",
    description: "Official university uniforms, lab coats, sports wear, and formal clothing",
  },
  {
    id: 4,
    title: "Tech Zone Electronics",
    type: "Electronics",
    category: "Technology",
    location: "Electronics Market, Gate No. 3",
    phone: "+91 65432 10987",
    rating: 4.5,
    image: "/tech-zone-electronics.jpg",
    hours: "10:00 AM - 8:00 PM",
    description: "Laptops, mobile phones, accessories, and electronic gadgets with student discounts",
  },
  {
    id: 5,
    title: "Fresh Mart Grocery",
    type: "Grocery",
    category: "Food & Essentials",
    location: "Residential Area, Block B",
    phone: "+91 54321 09876",
    rating: 4.2,
    image: "/fresh-mart-grocery.jpg",
    hours: "7:00 AM - 10:00 PM",
    description: "Fresh fruits, vegetables, daily essentials, and packaged foods with home delivery",
  },
  {
    id: 6,
    title: "Knowledge Books & More",
    type: "Books",
    category: "Education",
    location: "Book Market, University Square",
    phone: "+91 43210 98765",
    rating: 4.7,
    image: "/knowledge-books-store.jpg",
    hours: "9:00 AM - 8:00 PM",
    description: "Academic books, reference materials, competitive exam books with buy-back facility",
  },
  {
    id: 7,
    title: "Quick Xerox & Printing",
    type: "Stationery",
    category: "Services",
    location: "Inside Campus, Library Building",
    phone: "+91 32109 87654",
    rating: 4.1,
    image: "/quick-xerox-printing.jpg",
    hours: "8:00 AM - 6:00 PM",
    description: "Photocopying, printing, binding, and lamination services with digital printing",
  },
  {
    id: 8,
    title: "Apollo Pharmacy",
    type: "Medical",
    category: "Healthcare",
    location: "Main Road, Near Bus Stand",
    phone: "+91 21098 76543",
    rating: 4.8,
    image: "/apollo-pharmacy-store.jpg",
    hours: "6:00 AM - 12:00 AM",
    description: "Trusted pharmacy chain with genuine medicines and health checkup services",
  },
]

export default function ShopsPage() {
  const [shops, setShops] = useState<ShopItem[]>(defaultShops)
  const [loading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")

  useEffect(() => {
    const savedShops = localStorage.getItem("kickstartu_shops")
    if (savedShops) {
      setShops(JSON.parse(savedShops))
    }
  }, [])

  const filteredShops = shops.filter((shop) => {
    const matchesSearch =
      shop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shop.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shop.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === "all" || shop.type.toLowerCase() === filterCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (type: string) => {
    const colors = {
      grocery: "bg-green-100 text-green-800",
      stationery: "bg-blue-100 text-blue-800",
      electronics: "bg-purple-100 text-purple-800",
      clothing: "bg-pink-100 text-pink-800",
      medical: "bg-red-100 text-red-800",
      books: "bg-yellow-100 text-yellow-800",
    }
    return colors[type.toLowerCase() as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">Shops & Essentials</h1>
            <p className="text-muted-foreground">Find nearby stores for all your daily needs</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">🔍</span>
              <Input
                placeholder="Search by name, location, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="grocery">Grocery</SelectItem>
                <SelectItem value="stationery">Stationery</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
                <SelectItem value="medical">Medical</SelectItem>
                <SelectItem value="books">Books</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Shops Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-muted rounded-t-lg"></div>
                  <CardHeader>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShops.map((shop) => (
                <Card key={shop.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Image */}
                  <div className="h-48 bg-muted relative">
                    <img
                      src={shop.image || "/placeholder.svg?height=200&width=300&query=shop"}
                      alt={shop.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className={`absolute top-2 right-2 capitalize ${getCategoryColor(shop.type)}`}>
                      {shop.type}
                    </Badge>
                    {/* Rating Badge */}
                    <Badge className="absolute top-2 left-2 bg-white text-black">⭐ {shop.rating}</Badge>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg">{shop.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1">📍 {shop.location}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{shop.description}</p>

                    {/* Timings */}
                    <div className="flex items-center gap-2 mb-4 text-sm">
                      <span className="text-muted-foreground">🕒</span>
                      <span className="text-muted-foreground">Hours:</span>
                      <span className="font-medium">{shop.hours}</span>
                    </div>

                    {/* Contact and Actions */}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => window.open(`tel:${shop.phone}`, "_self")}>
                        📞 Call
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          window.open(`https://maps.google.com/?q=${encodeURIComponent(shop.location)}`, "_blank")
                        }
                      >
                        📍 Location
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredShops.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                {searchTerm || filterCategory !== "all"
                  ? "No shops found matching your criteria."
                  : "No shops available at the moment."}
              </div>
              {(searchTerm || filterCategory !== "all") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setFilterCategory("all")
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
