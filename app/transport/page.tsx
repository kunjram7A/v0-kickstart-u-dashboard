"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Bus, Clock, MapPin, IndianRupee } from "lucide-react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/lib/firebase"
import type { Transport } from "@/lib/types"

export default function TransportPage() {
  const [transports, setTransports] = useState<Transport[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchTransports = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "transports"))
        const transportsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate(),
          updatedAt: doc.data().updatedAt?.toDate(),
        })) as Transport[]
        setTransports(transportsData)
      } catch (error) {
        console.error("Error fetching transports:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTransports()
  }, [])

  const filteredTransports = transports.filter((transport) => {
    const matchesSearch =
      transport.routeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transport.routeNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transport.stops.some((stop) => stop.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesSearch
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-balance mb-2">Transport Information</h1>
            <p className="text-muted-foreground">Check bus routes, timings, and fare information</p>
          </div>

          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search by route name, number, or stops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Transport Routes */}
          {loading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="h-3 bg-muted rounded w-1/4"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-20 bg-muted rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTransports.map((transport) => (
                <Card key={transport.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          <Bus className="w-5 h-5 text-primary" />
                          {transport.routeName}
                        </CardTitle>
                        <CardDescription>Route {transport.routeNumber}</CardDescription>
                      </div>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <IndianRupee className="w-3 h-3" />
                        {transport.fare}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Stops */}
                    <div className="mb-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Stops
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {transport.stops.map((stop, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {stop}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Timings */}
                    <div>
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Timings
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {transport.timings.map((timing, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {timing}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredTransports.length === 0 && (
            <div className="text-center py-12">
              <Bus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-muted-foreground mb-4">
                {searchTerm
                  ? "No transport routes found matching your search."
                  : "No transport information available at the moment."}
              </div>
              {searchTerm && (
                <Button variant="outline" onClick={() => setSearchTerm("")}>
                  Clear Search
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
