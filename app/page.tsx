import { Sidebar } from "@/components/sidebar"
import { ServiceCard } from "@/components/service-card"

const services = [
  {
    title: "Accommodations",
    description: "Find PGs, hostels, and rooms.",
    icon: "🏠",
    iconColor: "text-blue-600",
    href: "/accommodations",
  },
  {
    title: "Food & Tiffin",
    description: "Discover restaurants and tiffin services.",
    icon: "🍽️",
    iconColor: "text-orange-600",
    href: "/food",
  },
  {
    title: "Shops & Essentials",
    description: "Locate nearby stores for your needs.",
    icon: "🛍️",
    iconColor: "text-green-600",
    href: "/shops",
  },
  {
    title: "University FAQ",
    description: "Get AI-powered answers about your uni.",
    icon: "❓",
    iconColor: "text-purple-600",
    href: "/faq",
  },
  {
    title: "Transport Info",
    description: "Check bus routes and timings.",
    icon: "🚌",
    iconColor: "text-indigo-600",
    href: "/transport",
  },
  {
    title: "Helpline Directory",
    description: "Access important contact numbers.",
    icon: "📞",
    iconColor: "text-red-600",
    href: "/helpline",
  },
]

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-sm">📊</span>
              </div>
              <h1 className="text-2xl font-bold text-balance">KickstartU Dashboard</h1>
            </div>
          </div>

          {/* Service Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                iconColor={service.iconColor}
                href={service.href}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
