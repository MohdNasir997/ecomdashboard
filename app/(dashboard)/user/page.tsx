"use client"

import React from "react"
import { motion } from "motion/react"
import { CreditCard, Package, Heart, ShoppingBag, ArrowUpRight, Calendar, MoreVertical } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import data from "@/data/dashboard-data.json"

// Animation constants
const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }

export default function UserDashboardPage() {
  const { user } = data

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Hi, {user.profile.name.split(' ')[0]} 👋</h1>
          <p className="text-muted-foreground">Here is an overview of your shopping activity.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Wishlist</Button>
          <Button>Browse Products <ArrowUpRight className="ml-2 size-4" /></Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
            <CreditCard className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${user.stats.totalSpent.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Orders</CardTitle>
            <Package className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.stats.activeOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Wishlist</CardTitle>
            <Heart className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user.stats.wishlistCount}</div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Content Split */}
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-3">
        {/* Recent Orders */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Your last few purchases.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild><a href="/user/orders">View All</a></Button>
            </CardHeader>
            <CardContent className="px-0">
              <div className="flex flex-col">
                {user.recentOrders.map((order, index) => (
                  <React.Fragment key={order.id}>
                    {index > 0 && <Separator />}
                    <div className="flex items-center justify-between px-6 py-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <ShoppingBag className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{order.id}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="size-3" />
                            <span>{order.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <span className="text-sm font-medium hidden sm:block">${order.total.toFixed(2)}</span>
                         <Badge variant={order.status === "Delivered" ? "secondary" : "default"}>{order.status}</Badge>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Profile Card */}
        <motion.div variants={itemVariants}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center space-y-4">
               <Avatar className="size-24 border-4 border-background shadow-xl">
                  <AvatarImage src={user.profile.avatar} />
                  <AvatarFallback>AJ</AvatarFallback>
               </Avatar>
               <div>
                  <h3 className="text-lg font-semibold">{user.profile.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.profile.email}</p>
               </div>
               <Badge variant="outline" className="px-3 py-1 bg-gradient-to-r from-amber-200 to-yellow-400 text-yellow-900 border-none">
                 {user.profile.role}
               </Badge>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}