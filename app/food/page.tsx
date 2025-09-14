"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

const defaultFoodServices: FoodItem[] = [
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
  {
    id: 2,
    title: "Healthy Tiffin Service",
    type: "Tiffin Service",
    cuisine: "Home Style",
    price: "₹80-120",
    rating: 4.8,
    image: "/healthy-tiffin-service.jpg",
    location: "Sector 15, Near College Gate",
    phone: "+91 87654 32109",
    hours: "Delivery: 12:00 PM - 2:00 PM, 7:00 PM - 9:00 PM",
    description: "Home-cooked meals delivered fresh daily with customizable meal plans",
  },
  {
    id: 3,
    title: "Campus Cafe",
    type: "Restaurant",
    cuisine: "Fast Food",
    price: "₹50-150",
    rating: 4.2,
    image: "/campus-cafe-interior.jpg",
    location: "Inside University Campus",
    phone: "+91 76543 21098",
    hours: "8:00 AM - 8:00 PM",
    description: "Quick bites and beverages perfect for students",
  },
  {
    id: 4,
    title: "Royal Biryani House",
    type: "Restaurant",
    cuisine: "Biryani",
    price: "₹200-400",
    rating: 4.6,
    image: "/royal-biryani-house.jpg",
    location: "Commercial Complex, Gate No. 2",
    phone: "+91 65432 10987",
    hours: "11:00 AM - 11:30 PM",
    description: "Specializes in authentic Hyderabadi biryani and Mughlai cuisine",
  },
  {
    id: 5,
    title: "Mom's Kitchen Tiffin",
    type: "Tiffin Service",
    cuisine: "Home Style",
    price: "₹70-100",
    rating: 4.7,
    image: "/moms-kitchen-tiffin.jpg",
    location: "Residential Area, Block C",
    phone: "+91 54321 09876",
    hours: "Delivery: 11:30 AM - 1:30 PM, 6:30 PM - 8:30 PM",
    description: "Homely meals prepared by experienced cooks with monthly packages",
  },
  {
    id: 6,
    title: "Street Food Corner",
    type: "Restaurant",
    cuisine: "Street Food",
    price: "₹30-80",
    rating: 4.3,
    image: "/street-food-corner.jpg",
    location: "University Gate, Food Street",
    phone: "+91 43210 98765",
    hours: "4:00 PM - 12:00 AM",
    description: "Popular street food destination with chaat, golgappa, and regional specialties",
  },
]

export default function FoodPage() {
  const [foodServices, setFoodServices] = useState<FoodItem[]>(defaultFoodServices)
  const [loading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterPriceRange, setFilterPriceRange] = useState<string>("all")

  useEffect(() => {
    const savedFood = localStorage.getItem("kickstartu_food")
    if (savedFood) {
      setFoodServices(JSON.parse(savedFood))
    }
  }, [])

  const filteredFoodServices = foodServices.filter((service) => {
    const matchesSearch =
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || service.type.toLowerCase() === filterType.toLowerCase()
    const matchesPriceRange =
      filterPriceRange === "all" ||
      (filterPriceRange === "budget" && service.price.includes("₹30")) ||
      service.price.includes("₹50") ||
      service.price.includes("₹70") ||
      service.price.includes("₹80") ||
      (filterPriceRange === "moderate" && service.price.includes("₹150")) ||
      service.price.includes("₹120") ||
      (filterPriceRange === "expensive" && service.price.includes("₹200")) ||
      service.price.includes("₹300") ||
      service.price.includes("₹400")
    return matchesSearch && matchesType && matchesPriceRange
  })

  const getPriceRangeColor = (price: string) => {
    if (price.includes("₹30") || price.includes("₹50") || price.includes("₹70") || price.includes("₹80")) {
      return "bg-green-100 text-green-800"
    } else if (price.includes("₹150") || price.includes("₹120")) {
      return "bg-yellow-100 text-yellow-800"
    } else {
      return "bg-red-100 text-red-800"
    }
  }

  const getPriceRangeText = (price: string) => {
    if (price.includes("₹30") || price.includes("₹50") || price.includes("₹70") || price.includes("₹80")) {
      return "Budget"
    } else if (price.includes("₹150") || price.includes("₹120")) {
      return "Moderate"
    } else {
      return "Expensive"
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">Food & Tiffin Services</h1>
            <p className="text-muted-foreground">Discover the best restaurants and tiffin services near you</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">🔍</span>
              <Input
                placeholder="Search by name, location, or cuisine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Service type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="restaurant">Restaurant</SelectItem>
                <SelectItem value="tiffin service">Tiffin Service</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriceRange} onValueChange={setFilterPriceRange}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Price range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="budget">Budget</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="expensive">Expensive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Food Services Grid */}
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
              {filteredFoodServices.map((service) => (
                <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Image */}
                  <div className="h-48 bg-muted relative">
                    <img
                      src={service.image || "/placeholder.svg?height=200&width=300&query=restaurant"}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <Badge className="absolute top-2 right-2 capitalize">{service.type}</Badge>
                    <Badge className={`absolute top-2 left-2 capitalize ${getPriceRangeColor(service.price)}`}>
                      {getPriceRangeText(service.price)}
                    </Badge>
                  </div>

                  <CardHeader>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="flex items-center gap-1">📍 {service.location}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>

                    {/* Rating and Price */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">⭐</span>
                        <span className="font-medium">{service.rating}</span>
                      </div>
                      <span className="font-semibold text-blue-600">{service.price}</span>
                    </div>

                    {/* Cuisine Tag */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="text-xs">
                        {service.cuisine}
                      </Badge>
                    </div>

                    {/* Timings */}
                    <div className="flex items-center gap-2 mb-4 text-sm">
                      <span className="text-muted-foreground">🕒</span>
                      <span className="text-muted-foreground">Hours:</span>
                      <span className="font-medium text-xs">{service.hours}</span>
                    </div>

                    {/* Contact and Actions */}
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" onClick={() => window.open(`tel:${service.phone}`, "_self")}>
                        📞 Call
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          window.open(`https://maps.google.com/?q=${encodeURIComponent(service.location)}`, "_blank")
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
          {!loading && filteredFoodServices.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                {searchTerm || filterType !== "all" || filterPriceRange !== "all"
                  ? "No food services found matching your criteria."
                  : "No food services available at the moment."}
              </div>
              {(searchTerm || filterType !== "all" || filterPriceRange !== "all") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setFilterType("all")
                    setFilterPriceRange("all")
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
