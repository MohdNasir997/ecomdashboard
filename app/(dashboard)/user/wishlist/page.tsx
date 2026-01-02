"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Trash2 } from "lucide-react"
import data from "@/data/dashboard-data.json"

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }

export default function WishlistPage() {
  const { wishlist } = data.user

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold tracking-tight">My Wishlist</h1>
         <p className="text-muted-foreground">{wishlist.length} Items saved</p>
      </div>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((item) => (
          <motion.div variants={itemVariants} key={item.id}>
            <Card className="overflow-hidden group flex flex-col h-full">
               <div className="relative aspect-square bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/20 text-4xl font-bold">
                     IMG
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                     <Button size="icon" variant="secondary" className="rounded-full">
                       <ShoppingCart className="h-4 w-4" />
                     </Button>
                     <Button size="icon" variant="destructive" className="rounded-full">
                       <Trash2 className="h-4 w-4" />
                     </Button>
                  </div>
                  {!item.stock && (
                     <Badge variant="destructive" className="absolute top-2 right-2">Out of Stock</Badge>
                  )}
               </div>
               
               <CardContent className="p-4 flex-1">
                  <h3 className="font-semibold truncate">{item.name}</h3>
                  <div className="flex items-center gap-1 mt-1 mb-2">
                     <Star className="fill-yellow-400 text-yellow-400 h-3 w-3" />
                     <span className="text-xs text-muted-foreground">{item.rating}</span>
                  </div>
                  <div className="text-lg font-bold">${item.price.toFixed(2)}</div>
               </CardContent>

               <CardFooter className="p-4 pt-0">
                  <Button className="w-full" disabled={!item.stock}>
                     {item.stock ? "Add to Cart" : "Notify Me"}
                  </Button>
               </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}