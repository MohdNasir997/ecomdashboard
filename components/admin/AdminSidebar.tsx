"use client"
import { motion } from "motion/react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  ShieldCheck 
} from "lucide-react"
import { cn } from "@/lib/utils"

const adminRoutes = [
  { icon: BarChart3, label: "Analytics", href: "/admin" },
  { icon: Package, label: "Products", href: "/admin/products" },
  { icon: ShoppingCart, label: "Orders", href: "/admin/orders" },
  { icon: Users, label: "Customers", href: "/admin/customers" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden w-64 flex-col border-r bg-muted/30 backdrop-blur-xl lg:flex h-screen sticky top-0"
    >
      <div className="flex h-16 items-center border-b px-6 gap-2">
        <ShieldCheck className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold tracking-tight">AdminPanel</span>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {adminRoutes.map((route) => {
          const isActive = pathname === route.href
          return (
            <Link key={route.href} href={route.href}>
              <div
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-all",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <route.icon className={cn("size-4", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                {route.label}
              </div>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t bg-muted/20">
        <div className="rounded-lg border bg-background p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <div className="space-y-1">
              <p className="text-xs font-medium leading-none">System Status</p>
              <p className="text-xs text-muted-foreground">All systems operational</p>
            </div>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}