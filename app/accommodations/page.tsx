"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

const defaultAccommodations = [
  {
    id: 1,
    title: "Modern Student PG",
    type: "PG",
    gender: "Boys",
    price: "₹8,000/month",
    rating: 4.5,
    location: "Sector 15, Near University Gate",
    image: "/modern-student-accommodation.jpg",
    description:
      "Fully furnished PG with modern amenities, 24/7 security, and home-cooked meals. Located just 5 minutes from the university campus.",
    amenities: ["WiFi", "AC", "Meals", "Laundry", "Security", "Parking"],
    phone: "+91 98765 43210",
  },
  {
    id: 2,
    title: "Sunrise Ladies Hostel",
    type: "Hostel",
    gender: "Girls",
    price: "₹6,500/month",
    rating: 4.2,
    location: "Model Town, 10 min walk to campus",
    image: "/ladies-hostel-accommodation.jpg",
    description:
      "Safe and secure ladies hostel with homely environment. Experienced staff and nutritious meals provided.",
    amenities: ["WiFi", "Meals", "Security", "Common Room", "Garden", "Medical Aid"],
    phone: "+91 87654 32109",
  },
  {
    id: 3,
    title: "University Co-living",
    type: "PG",
    gender: "Co-ed",
    price: "₹9,000/month",
    rating: 4.8,
    location: "University Campus, Block A",
    image: "/university-co-living-space.jpg",
    description:
      "Premium co-living space within university campus. Modern facilities with separate floors for boys and girls.",
    amenities: ["WiFi", "AC", "Gym", "Cafeteria", "Study Hall", "Sports", "Parking"],
    phone: "+91 76543 21098",
  },
  {
    id: 4,
    title: "Green Valley PG",
    type: "PG",
    gender: "Boys",
    price: "₹7,500/month",
    rating: 4.3,
    location: "Sector 22, Near Metro Station",
    image: "/green-valley-pg-accommodation.jpg",
    description:
      "Eco-friendly PG with solar power, organic meals, and green surroundings. Well-connected to public transport.",
    amenities: ["WiFi", "Solar Power", "Organic Meals", "Garden", "Bicycle Parking", "Study Room"],
    phone: "+91 65432 10987",
  },
  {
    id: 5,
    title: "Elite Girls Hostel",
    type: "Hostel",
    gender: "Girls",
    price: "₹8,500/month",
    rating: 4.6,
    location: "Sector 35, Premium Location",
    image: "/elite-girls-hostel-modern-building.jpg",
    description: "Premium hostel for girls with luxury amenities, 24/7 security, and professional management.",
    amenities: ["WiFi", "AC", "Gym", "Spa", "Meals", "Security", "Housekeeping", "Parking"],
    phone: "+91 54321 09876",
  },
  {
    id: 6,
    title: "Budget Student Rooms",
    type: "Room",
    gender: "Co-ed",
    price: "₹4,500/month",
    rating: 3.8,
    location: "Sector 45, Budget Friendly",
    image: "/budget-student-rooms-simple-accommodation.jpg",
    description:
      "Affordable accommodation for students on a tight budget. Basic amenities with clean and safe environment.",
    amenities: ["WiFi", "Security", "Common Kitchen", "Laundry", "Study Area"],
    phone: "+91 43210 98765",
  },
]

export default function AccommodationsPage() {
  const [accommodations, setAccommodations] = useState<AccommodationItem[]>(defaultAccommodations)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterGender, setFilterGender] = useState<string>("all")
  const [filterRating, setFilterRating] = useState<string>("all")

  useEffect(() => {
    const savedAccommodations = localStorage.getItem("kickstartu_accommodations")
    if (savedAccommodations) {
      setAccommodations(JSON.parse(savedAccommodations))
    }
  }, [])

  const filteredAccommodations = accommodations.filter((accommodation) => {
    const matchesSearch =
      accommodation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      accommodation.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || accommodation.type.toLowerCase() === filterType
    const matchesGender = filterGender === "all" || accommodation.gender.toLowerCase() === filterGender
    const matchesRating = filterRating === "all" || accommodation.rating >= Number.parseFloat(filterRating)
    return matchesSearch && matchesType && matchesGender && matchesRating
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">Find Your Stay</h1>
            <p className="text-muted-foreground">Discover the perfect accommodation for your university life</p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Input
                placeholder="Search accommodations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="pg">PG</SelectItem>
                <SelectItem value="hostel">Hostel</SelectItem>
                <SelectItem value="room">Room</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterGender} onValueChange={setFilterGender}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="For" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="boys">Boys</SelectItem>
                <SelectItem value="girls">Girls</SelectItem>
                <SelectItem value="co-ed">Co-ed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterRating} onValueChange={setFilterRating}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="4">4+ Stars</SelectItem>
                <SelectItem value="3">3+ Stars</SelectItem>
                <SelectItem value="2">2+ Stars</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Accommodations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAccommodations.map((accommodation) => (
              <Card key={accommodation.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                {/* Image */}
                <div className="h-48 bg-muted relative">
                  <img
                    src={accommodation.image || "/placeholder.svg"}
                    alt={accommodation.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 flex gap-2">
                    <Badge className="bg-blue-600 text-white">{accommodation.type}</Badge>
                    <Badge variant="secondary">{accommodation.gender}</Badge>
                  </div>
                  <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    ⭐ {accommodation.rating}
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{accommodation.title}</CardTitle>
                  <CardDescription className="text-sm">{accommodation.location}</CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="text-2xl font-bold text-blue-600 mb-3">{accommodation.price}</div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{accommodation.description}</p>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {accommodation.amenities.slice(0, 3).map((amenity) => (
                      <Badge key={amenity} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {accommodation.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{accommodation.amenities.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => window.open(`tel:${accommodation.phone}`, "_self")}
                    >
                      📞 Call
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        window.open(
                          `https://maps.google.com/?q=${encodeURIComponent(accommodation.location)}`,
                          "_blank",
                        )
                      }
                    >
                      📍 Location
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredAccommodations.length === 0 && (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No accommodations found matching your criteria.</div>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setFilterType("all")
                  setFilterGender("all")
                  setFilterRating("all")
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
