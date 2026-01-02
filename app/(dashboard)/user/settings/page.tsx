"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import data from "@/data/dashboard-data.json"

export default function SettingsPage() {
  const { profile } = data.user

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full max-w-[400px] grid-cols-2">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        {/* Profile Tab */}
        <TabsContent value="profile" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center gap-6">
                  <Avatar className="h-20 w-20">
                     <AvatarImage src={profile.avatar} />
                     <AvatarFallback>AJ</AvatarFallback>
                  </Avatar>
                  <Button variant="outline">Change Avatar</Button>
               </div>
               
               <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <Label htmlFor="name">Full Name</Label>
                     <Input id="name" defaultValue={profile.name} />
                  </div>
                  <div className="space-y-2">
                     <Label htmlFor="email">Email</Label>
                     <Input id="email" defaultValue={profile.email} />
                  </div>
                  <div className="space-y-2">
                     <Label htmlFor="phone">Phone Number</Label>
                     <Input id="phone" defaultValue="+1 (555) 123-4567" />
                  </div>
               </div>
            </CardContent>
            <CardFooter>
               <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-6">
          <Card>
             <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Manage how we communicate with you.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                   <div className="space-y-0.5">
                      <Label className="text-base">Order Updates</Label>
                      <p className="text-sm text-muted-foreground">Receive emails about your order status.</p>
                   </div>
                   <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                   <div className="space-y-0.5">
                      <Label className="text-base">Promotional Emails</Label>
                      <p className="text-sm text-muted-foreground">Receive emails about new products and sales.</p>
                   </div>
                   <Switch />
                </div>
                <div className="flex items-center justify-between rounded-lg border p-4">
                   <div className="space-y-0.5">
                      <Label className="text-base">Security Alerts</Label>
                      <p className="text-sm text-muted-foreground">Receive alerts about suspicious activity.</p>
                   </div>
                   <Switch defaultChecked />
                </div>
             </CardContent>
             <CardFooter>
               <Button variant="outline">Reset to Default</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}