"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  Building2,
  UtensilsCrossed,
  ShoppingBag,
  HelpCircle,
  Bus,
  Phone,
  Settings,
  AlertCircle,
} from "lucide-react"

const navigationItems = [
  { name: "Dashboard", icon: Home, href: "/" },
  { name: "Accommodations", icon: Building2, href: "/accommodations" },
  { name: "Food & Tiffin", icon: UtensilsCrossed, href: "/food" },
  { name: "Shops", icon: ShoppingBag, href: "/shops" },
  { name: "University FAQ", icon: HelpCircle, href: "/faq" },
  { name: "Transport", icon: Bus, href: "/transport" },
  { name: "Helpline", icon: Phone, href: "/helpline" },
  { name: "Admin", icon: Settings, href: "/admin" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 h-screen bg-sidebar text-sidebar-foreground flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-sm">K</span>
          </div>
          <span className="font-bold text-lg">KickstartU</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                  pathname === item.href
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Issue indicator */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-3 py-2 bg-red-500/10 rounded-lg">
          <AlertCircle className="w-4 h-4 text-red-500" />
          <span className="text-xs text-red-500">1 Issue</span>
        </div>
      </div>
    </div>
  )
}
