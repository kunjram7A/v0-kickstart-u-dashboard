export interface Accommodation {
  id: string
  title: string
  description: string
  price: number
  location: string
  images: string[]
  amenities: string[]
  contactInfo: {
    phone: string
    email?: string
  }
  type: "pg" | "hostel" | "room"
  createdAt: Date
  updatedAt: Date
}

export interface FoodService {
  id: string
  name: string
  description: string
  cuisine: string[]
  images: string[]
  location: string
  contactInfo: {
    phone: string
    email?: string
  }
  type: "restaurant" | "tiffin"
  rating: number
  priceRange: "budget" | "moderate" | "expensive"
  createdAt: Date
  updatedAt: Date
}

export interface Shop {
  id: string
  name: string
  description: string
  category: string
  images: string[]
  location: string
  contactInfo: {
    phone: string
    email?: string
  }
  timings: string
  createdAt: Date
  updatedAt: Date
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
  createdAt: Date
  updatedAt: Date
}

export interface Transport {
  id: string
  routeName: string
  routeNumber: string
  stops: string[]
  timings: string[]
  fare: number
  createdAt: Date
  updatedAt: Date
}

export interface Contact {
  id: string
  name: string
  department: string
  phone: string
  email?: string
  category: "emergency" | "academic" | "administrative" | "medical"
  createdAt: Date
  updatedAt: Date
}
