"use client"

import { motion } from "motion/react"
import { Mail, MoreVertical, Ban} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import data from "@/data/dashboard-data.json"

export default function AdminCustomersPage() {
  // Mocking a customer list by repeating the user data
  const customers = [
    { ...data.user.profile, spent: 1250, orders: 12, status: "Active" },
    { id: "u_02", name: "Sarah Connor", email: "sarah@skynet.com", avatar: "", spent: 4500, orders: 45, status: "Active" },
    { id: "u_03", name: "John Doe", email: "john@doe.com", avatar: "", spent: 230, orders: 1, status: "Inactive" },
    { id: "u_04", name: "Emily Blunt", email: "emily@hollywood.com", avatar: "", spent: 890, orders: 8, status: "Active" },
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
         <Button>Add Customer</Button>
      </div>

      <Card>
        <CardHeader>
           <CardTitle>Client Database</CardTitle>
           <CardDescription>View all registered users and their activity.</CardDescription>
           <div className="pt-2">
             <Input placeholder="Search by name or email..." className="max-w-sm" />
           </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total Spent</TableHead>
                <TableHead className="hidden md:table-cell">Last Order</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                     <div className="flex items-center gap-3">
                        <Avatar>
                           <AvatarImage src={customer.avatar} />
                           <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                           <div className="font-medium">{customer.name}</div>
                           <div className="text-xs text-muted-foreground">{customer.email}</div>
                        </div>
                     </div>
                  </TableCell>
                  <TableCell>
                     <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        customer.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                     }`}>
                        {customer.status}
                     </div>
                  </TableCell>
                  <TableCell>${customer.spent.toFixed(2)}</TableCell>
                  <TableCell className="hidden md:table-cell">2 days ago</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem><Mail className="mr-2 h-4 w-4" /> Email User</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive"><Ban className="mr-2 h-4 w-4" /> Ban User</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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