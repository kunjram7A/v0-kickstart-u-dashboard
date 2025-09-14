import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

interface ServiceCardProps {
  title: string
  description: string
  icon: string
  iconColor?: string
  href?: string
}

export function ServiceCard({ title, description, icon, iconColor = "text-accent", href }: ServiceCardProps) {
  const cardContent = (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className={cn("p-2 rounded-lg bg-accent/10 text-2xl", iconColor)}>{icon}</div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (href) {
    return <Link href={href}>{cardContent}</Link>
  }

  return cardContent
}
