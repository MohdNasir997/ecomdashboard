"use client"

import { motion } from "motion/react"
import { Search, Download, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import data from "@/data/dashboard-data.json"

export default function AdminOrdersPage() {
  // Simulating a global order list using the mock user data
  const allOrders = data.user.allOrders;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <div className="flex items-center gap-2">
           <Button variant="outline">
             <Download className="mr-2 h-4 w-4" /> Export
           </Button>
           <Button>Create Order</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
           <div className="flex flex-col md:flex-row justify-between gap-4">
              <div>
                 <CardTitle>Recent Transactions</CardTitle>
                 <CardDescription>Manage and view all customer orders.</CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                 <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search order ID..." className="pl-9 w-full sm:w-[250px]" />
                 </div>
                 <Select defaultValue="all">
                   <SelectTrigger className="w-full sm:w-[130px]">
                     <SelectValue placeholder="Status" />
                   </SelectTrigger>
                   <SelectContent>
                     <SelectItem value="all">All</SelectItem>
                     <SelectItem value="paid">Paid</SelectItem>
                     <SelectItem value="pending">Pending</SelectItem>
                     <SelectItem value="refunded">Refunded</SelectItem>
                   </SelectContent>
                 </Select>
              </div>
           </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allOrders.map((order, i) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                     <div className="flex flex-col">
                        <span className="font-medium">{i % 2 === 0 ? "Alex Johnson" : "Sarah Smith"}</span>
                        <span className="text-xs text-muted-foreground hidden sm:inline">{i % 2 === 0 ? "alex@example.com" : "sarah@test.com"}</span>
                     </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{order.date}</TableCell>
                  <TableCell>
                    <Badge variant={
                       order.status === "Delivered" ? "default" : 
                       order.status === "Refunded" ? "destructive" : "secondary"
                    }>
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                       <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </motion.div>
  )
}