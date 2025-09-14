"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { type User, onAuthStateChanged } from "firebase/auth"

interface FirebaseContextType {
  user: User | null
  loading: boolean
}

const FirebaseContext = createContext<FirebaseContextType>({
  user: null,
  loading: true,
})

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { auth } = await import("@/lib/firebase")
        if (auth) {
          const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
          })
          return unsubscribe
        }
      } catch (error) {
        console.warn("Firebase auth initialization failed:", error)
        setLoading(false)
      }
    }

    let unsubscribe: (() => void) | undefined

    initAuth().then((unsub) => {
      unsubscribe = unsub
    })

    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [])

  return <FirebaseContext.Provider value={{ user, loading }}>{children}</FirebaseContext.Provider>
}

export const useAuth = () => {
  const context = useContext(FirebaseContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within a FirebaseProvider")
  }
  return context
}
