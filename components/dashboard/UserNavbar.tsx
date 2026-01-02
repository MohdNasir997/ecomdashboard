"use client"

import { Menu, Search, Bell, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"
import data from "@/data/dashboard-data.json"

export function UserNavbar() {
  const { user } = data

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-6 gap-4">
        
        {/* Mobile Trigger */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden shrink-0">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <SheetHeader>
               <SheetTitle className="text-left text-lg font-bold">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6">
              <Link href="/user" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors">
                 Overview
              </Link>
              <Link href="/user/orders" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors">
                 My Orders
              </Link>
              <Link href="/user/wishlist" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors">
                 Wishlist
              </Link>
              <Link href="/user/settings" className="flex items-center gap-2 text-lg font-medium hover:text-primary transition-colors">
                 Settings
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Search Bar */}
        <div className="flex-1 md:flex-none">
          <div className="relative md:w-[320px] lg:w-[400px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products, orders..."
              className="w-full rounded-full bg-muted/50 pl-9 focus-visible:ring-primary/20 focus-visible:bg-background transition-all"
            />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          {/* Cart Icon */}
          <Button variant="ghost" size="icon" className="relative hidden sm:flex">
             <ShoppingCart className="h-5 w-5 text-muted-foreground" />
             <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]">2</Badge>
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background" />
          </Button>
          
          <div className="hidden md:block h-6 w-px bg-border/60 mx-1" />

          {/* User Profile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full ring-2 ring-transparent hover:ring-primary/20 transition-all">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user.profile.avatar} alt={user.profile.name} />
                  <AvatarFallback>AJ</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user.profile.name}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user.profile.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/user">Dashboard</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/user/settings">Settings</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600 focus:text-red-600">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}