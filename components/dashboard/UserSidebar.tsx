"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "motion/react"
import { LayoutDashboard, ShoppingBag, Settings, Heart, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/user" },
  { icon: ShoppingBag, label: "My Orders", href: "/user/orders" },
  { icon: Heart, label: "Wishlist", href: "/user/wishlist" },
  { icon: Settings, label: "Settings", href: "/user/settings" },
]

export function UserSidebar() {
  const pathname = usePathname()

  return (
    <motion.aside 
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden w-64 flex-col border-r bg-card/50 backdrop-blur-xl lg:flex h-screen sticky top-0"
    >
      <div className="flex h-16 items-center border-b px-6">
        <span className="text-xl font-bold tracking-tight text-primary">BrandUI</span>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary/10",
                  isActive ? "bg-primary text-primary-foreground shadow-md hover:bg-primary" : "text-muted-foreground hover:text-primary"
                )}
              >
                <item.icon className={cn("size-4", isActive ? "text-primary-foreground" : "group-hover:text-primary")} />
                {item.label}
              </div>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
          <LogOut className="size-4" />
          Sign Out
        </button>
      </div>
    </motion.aside>
  )
}